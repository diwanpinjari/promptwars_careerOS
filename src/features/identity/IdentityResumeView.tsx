import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  FileSearch,
  MessageSquare,
  Plus,
  Sparkles,
  Target,
} from "lucide-react";
import {
  AiSource,
  BulletCoachResult,
  EligibilityAnalysis,
  InterviewTurn,
  KanbanColumn,
  PersonaProfile,
} from "../../types/career";
import {
  analyzeJobEligibility,
  coachSingleBullet,
  runMockInterviewTurn,
  scanResumeWithAI,
} from "../../services/aiService";
import { moveKanbanApplication } from "../../state/careerLogic";
import { AiStatusBanner } from "../../components/ui/AiStatusBanner";
import { Tabs } from "../../components/ui/Tabs";

interface IdentityResumeViewProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNotify: (message: string) => void;
}

const KANBAN_COLUMNS: KanbanColumn[] = [
  "Saved",
  "Applied",
  "Interviewing",
  "Offers",
];

export function IdentityResumeView({
  persona,
  onUpdatePersona,
  onNotify,
}: IdentityResumeViewProps) {
  const [subTab, setSubTab] = useState<"resume" | "interview" | "tracker">(
    "resume"
  );

  // Resume Scanner State
  const [resumeDraft, setResumeDraft] = useState(persona.resumeText);
  const [isScanning, setIsScanning] = useState(false);
  const [scanErrorReason, setScanErrorReason] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  // Single-Bullet XYZ Coach State
  const [singleBullet, setSingleBullet] = useState(
    "Built a Python script and web dashboard for student attendance tracking."
  );
  const [bulletResult, setBulletResult] = useState<BulletCoachResult | null>(
    null
  );
  const [isCoachingBullet, setIsCoachingBullet] = useState(false);
  const [bulletErrorReason, setBulletErrorReason] = useState<string | null>(
    null
  );
  const [copiedSingle, setCopiedSingle] = useState(false);

  // Mock Interviewer State
  const activeCareer =
    persona.recommendations.find((r) => r.id === persona.selectedCareerId) ??
    persona.recommendations[0];
  const [interviewTurns, setInterviewTurns] = useState<InterviewTurn[]>([
    {
      role: "interviewer",
      text: `Turn 1/3 (Project Deep Dive): Walk me through a recent project or technical challenge you built for ${activeCareer?.title ?? "your target role"}. What choice mattered most?`,
    },
  ]);
  const [interviewTurnNum, setInterviewTurnNum] = useState(1);
  const [interviewAnswer, setInterviewAnswer] = useState("");
  const [isInterviewLoading, setIsInterviewLoading] = useState(false);
  const [interviewSummary, setInterviewSummary] = useState("");
  const [interviewSource, setInterviewSource] = useState<AiSource | null>(null);
  const [interviewErrorReason, setInterviewErrorReason] = useState<
    string | null
  >(null);
  const [lastInterviewRetry, setLastInterviewRetry] = useState<{
    priorTurns: InterviewTurn[];
    answer: string;
    turnNum: number;
  } | null>(null);

  // Tracker & Eligibility State
  const [newCompany, setNewCompany] = useState("");
  const [newRole, setNewRole] = useState("");
  const [jdText, setJdText] = useState(
    `Looking for a ${activeCareer?.title ?? "Software Engineer"} comfortable with TypeScript, React, Node.js, REST APIs, PostgreSQL, and automated testing. Bonus: deployed AI project or hackathon demo.`
  );
  const [eligibilityResult, setEligibilityResult] =
    useState<EligibilityAnalysis | null>(null);
  const [isAnalyzingJd, setIsAnalyzingJd] = useState(false);
  const [eligibilityErrorReason, setEligibilityErrorReason] = useState<
    string | null
  >(null);

  async function handleScanResume() {
    if (resumeDraft.trim().length < 25) {
      onNotify("Paste at least a few resume bullet points to analyze.");
      return;
    }
    setIsScanning(true);
    setScanErrorReason(null);
    const res = await scanResumeWithAI(
      resumeDraft,
      activeCareer?.title ?? "Software Engineer"
    );
    setScanErrorReason(
      res.source === "fallback"
        ? res.errorReason || "AI service unavailable."
        : null
    );
    onUpdatePersona((prev) => ({
      ...prev,
      resumeText: resumeDraft,
      resumeScan: res.data,
    }));
    setIsScanning(false);
    onNotify(
      res.source === "gemini"
        ? `Live Gemini ATS Scan: ${res.data.atsScore}/100`
        : res.notice || `ATS Score: ${res.data.atsScore}/100`
    );
  }

  async function runCoachBullet() {
    if (singleBullet.trim().length < 8) {
      onNotify("Enter a resume bullet point first.");
      return;
    }
    setIsCoachingBullet(true);
    setBulletErrorReason(null);
    const res = await coachSingleBullet(
      singleBullet,
      activeCareer?.title ?? "Software Engineer"
    );
    setBulletResult(res.data);
    setBulletErrorReason(
      res.source === "fallback"
        ? res.errorReason || "AI service unavailable."
        : null
    );
    setIsCoachingBullet(false);
    onNotify(`Bullet scored ${res.data.score}/100 and rewritten with XYZ.`);
  }

  async function handleCoachSingleBullet(e: React.FormEvent) {
    e.preventDefault();
    await runCoachBullet();
  }

  async function handleCopyRewrite(text: string, idx: number) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1600);
      onNotify("Copied XYZ rewrite.");
    } catch {
      onNotify("Unable to copy automatically.");
    }
  }

  async function handleCopySingleBullet(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSingle(true);
      setTimeout(() => setCopiedSingle(false), 1600);
      onNotify("Copied XYZ bullet rewrite.");
    } catch {
      onNotify("Unable to copy automatically.");
    }
  }

  async function executeInterviewTurn(
    priorTurns: InterviewTurn[],
    answer: string,
    turnNum: number
  ) {
    setLastInterviewRetry({ priorTurns, answer, turnNum });
    setIsInterviewLoading(true);
    setInterviewErrorReason(null);

    const res = await runMockInterviewTurn(
      activeCareer?.title ?? "Software Engineer",
      persona.stage,
      priorTurns,
      answer,
      turnNum
    );

    setInterviewSource(res.source);
    setInterviewErrorReason(
      res.source === "fallback"
        ? res.errorReason || "AI service unavailable."
        : null
    );

    const updatedTurns: InterviewTurn[] = [
      ...priorTurns,
      {
        role: "candidate",
        text: answer,
        score: res.data.score,
        rubric: res.data.rubric,
        feedback: res.data.feedback,
        nextTip: res.data.nextTip,
        source: res.source,
      },
    ];

    if (res.data.nextQuestion && turnNum < 3) {
      updatedTurns.push({
        role: "interviewer",
        text: res.data.nextQuestion,
      });
      setInterviewTurnNum(turnNum + 1);
      setInterviewSummary("");
    } else {
      setInterviewSummary(res.data.finalSummary);
    }

    setInterviewTurns(updatedTurns);
    setIsInterviewLoading(false);
  }

  async function handleSubmitInterviewTurn(e: React.FormEvent) {
    e.preventDefault();
    if (!interviewAnswer.trim() || interviewSummary) return;

    const currentAnswer = interviewAnswer.trim();
    setInterviewAnswer("");
    await executeInterviewTurn(interviewTurns, currentAnswer, interviewTurnNum);
  }

  function handleResetInterview() {
    setInterviewTurns([
      {
        role: "interviewer",
        text: `Turn 1/3 (Project Deep Dive): Walk me through a recent project or technical challenge you built for ${activeCareer?.title ?? "your target role"}. What choice mattered most?`,
      },
    ]);
    setInterviewTurnNum(1);
    setInterviewSummary("");
    setInterviewAnswer("");
    setInterviewSource(null);
    setInterviewErrorReason(null);
    setLastInterviewRetry(null);
  }

  function handleMoveCard(id: string, target: KanbanColumn) {
    onUpdatePersona((prev) => ({
      ...prev,
      applications: moveKanbanApplication(prev.applications, id, target),
    }));
  }

  function handleAddApplication(e: React.FormEvent) {
    e.preventDefault();
    if (!newCompany.trim() || !newRole.trim()) {
      onNotify("Enter both company and role name.");
      return;
    }
    onUpdatePersona((prev) => ({
      ...prev,
      applications: [
        {
          id: `app-${Date.now()}`,
          company: newCompany.trim(),
          role: newRole.trim(),
          location: "Remote / India",
          compensation: "TBD",
          column: "Saved",
          appliedDate: "Added today",
          matchScore: 84,
        },
        ...prev.applications,
      ],
    }));
    setNewCompany("");
    setNewRole("");
    onNotify("Application added to Saved column.");
  }

  async function handleAnalyzeEligibility() {
    if (jdText.trim().length < 20) {
      onNotify("Paste a job description first.");
      return;
    }
    setIsAnalyzingJd(true);
    setEligibilityErrorReason(null);
    const res = await analyzeJobEligibility(
      jdText,
      persona.skills.map((s) => s.name),
      persona.stage,
      activeCareer?.title ?? "Software Engineer"
    );
    setEligibilityResult(res.data);
    setEligibilityErrorReason(
      res.source === "fallback"
        ? res.errorReason || "AI service unavailable."
        : null
    );
    setIsAnalyzingJd(false);
    onNotify(
      `Eligibility Match: ${res.data.matchScore}% (${res.data.verdict})`
    );
  }

  return (
    <div className="space-y-8">
      {/* Header & Sub-Tabs */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs text-zinc-400">
            Professional Identity &amp; Placement Readiness
          </div>
          <h1 className="text-2xl font-bold text-zinc-50 mt-0.5">
            Resume, Interviews &amp; Application Tracker
          </h1>
        </div>

        <Tabs
          ariaLabel="Identity and resume tools"
          activeId={subTab}
          onChange={setSubTab}
          items={[
            { id: "resume", label: "Resume & XYZ Coach" },
            { id: "interview", label: "Mock Interviewer" },
            { id: "tracker", label: "Kanban & Eligibility" },
          ]}
        />
      </section>

      {/* Sub-Tab 1: Single-Bullet XYZ Coach + Full Resume Scanner */}
      {subTab === "resume" && (
        <div className="space-y-6">
          {/* Quick Single-Bullet Google XYZ Coach */}
          <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-800">
              <div>
                <h2 className="text-base font-semibold text-zinc-100">
                  Single-Bullet Google XYZ Impact Coach
                </h2>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Paste 1 rough sentence from your resume or project to get an
                  instant score and Google XYZ upgrade.
                </p>
              </div>
              {bulletResult?.source && (
                <span className="text-xs font-mono text-zinc-400 shrink-0">
                  Source:{" "}
                  {bulletResult.source === "gemini"
                    ? "Live Gemini"
                    : "Built-in Fallback"}
                </span>
              )}
            </div>

            <form
              onSubmit={handleCoachSingleBullet}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <label htmlFor="single-bullet-input" className="sr-only">
                Rough resume bullet
              </label>
              <input
                id="single-bullet-input"
                type="text"
                value={singleBullet}
                onChange={(e) => setSingleBullet(e.target.value)}
                placeholder="e.g., Worked on backend APIs for student portal"
                className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                disabled={isCoachingBullet}
                className="min-h-[44px] px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isCoachingBullet ? "Scoring..." : "Score & Rewrite Bullet"}
                </span>
              </button>
            </form>

            <AiStatusBanner
              loading={isCoachingBullet}
              source={bulletResult?.source ?? null}
              errorReason={bulletErrorReason}
              onRetry={runCoachBullet}
            />

            <div aria-busy={isCoachingBullet}>
              {bulletResult && (
                <div className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono tabular-nums text-emerald-400 font-semibold">
                      Bullet Impact Score: {bulletResult.score}/100
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopySingleBullet(bulletResult.improved)
                      }
                      className="min-h-[36px] px-2.5 py-1 rounded border border-zinc-800 hover:border-zinc-600 text-xs text-zinc-300 inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedSingle ? (
                        <>
                          <Check
                            className="w-3.5 h-3.5 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Rewrite</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-sm text-emerald-200 leading-relaxed">
                    {bulletResult.improved}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Why this works: {bulletResult.explanation}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Full Resume Draft & ATS Scanner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 cv-auto">
            <section className="lg:col-span-5 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <FileSearch
                    className="w-4 h-4 text-indigo-400 shrink-0"
                    aria-hidden="true"
                  />
                  <h2 className="text-lg font-semibold text-zinc-100 whitespace-nowrap">
                    Full Resume / LinkedIn Draft
                  </h2>
                </div>
                <div className="text-xs text-zinc-400 truncate">
                  Target: {activeCareer?.title}
                </div>
              </div>

              <label htmlFor="resume-editor" className="sr-only">
                Paste resume or LinkedIn bullets
              </label>
              <textarea
                id="resume-editor"
                rows={10}
                value={resumeDraft}
                onChange={(e) => setResumeDraft(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 text-sm font-mono text-zinc-200 focus:outline-none focus:border-indigo-500 leading-relaxed"
              />

              <button
                type="button"
                disabled={isScanning}
                onClick={handleScanResume}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isScanning
                    ? "Scanning ATS & XYZ Impact..."
                    : "Scan Full Resume & Rewrite"}
                </span>
              </button>
            </section>

            <section
              aria-busy={isScanning}
              className="lg:col-span-7 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-6"
            >
              <AiStatusBanner
                loading={isScanning}
                source={persona.resumeScan?.source ?? null}
                errorReason={scanErrorReason}
                onRetry={handleScanResume}
              />
              {!persona.resumeScan ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <FileSearch
                    className="w-8 h-8 text-zinc-400"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-medium text-zinc-200">
                    Ready to Audit Your Full Resume
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-md">
                    Click &quot;Scan Full Resume &amp; Rewrite&quot; to get your
                    score, missing role keywords, and quantified Google XYZ
                    rewrites.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span>
                          ATS Readiness Score (Recruiter Resume Filter)
                        </span>
                        {persona.resumeScan.source && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-zinc-300">
                              {persona.resumeScan.source === "gemini"
                                ? "Live Gemini"
                                : "Built-in Fallback"}
                            </span>
                          </>
                        )}
                      </div>
                      <div className="text-3xl font-bold font-mono tabular-nums text-emerald-400 mt-0.5">
                        {persona.resumeScan.atsScore}/100
                      </div>
                    </div>
                    <p className="text-sm text-zinc-300 max-w-md leading-relaxed">
                      {persona.resumeScan.summary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-medium text-zinc-400">
                      Missing Role Keywords to Weave In
                    </div>
                    <div className="text-sm font-mono text-amber-300">
                      {persona.resumeScan.missingKeywords.join("  ·  ")}
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="text-xs font-medium text-zinc-400">
                      Google XYZ Resume Bullet Rewrites (Action + Metric +
                      Method)
                    </div>
                    <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-lg bg-zinc-950/60">
                      {persona.resumeScan.xyzRewrites.map((item, idx) => (
                        <div key={idx} className="p-4 space-y-2.5">
                          <div className="text-xs text-zinc-400 line-through">
                            Before: {item.original}
                          </div>
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm text-emerald-200 leading-relaxed">
                              {item.improved}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyRewrite(item.improved, idx)
                              }
                              className="min-h-[34px] px-2.5 py-1 rounded border border-zinc-800 hover:border-zinc-600 text-xs text-zinc-300 shrink-0 inline-flex items-center gap-1 cursor-pointer"
                            >
                              {copiedIdx === idx ? (
                                <>
                                  <Check
                                    className="w-3.5 h-3.5 text-emerald-400"
                                    aria-hidden="true"
                                  />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </section>
          </div>
        </div>
      )}

      {/* Sub-Tab 2: Interactive 3-Turn Mock Interviewer with Rubric */}
      {subTab === "interview" && (
        <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <MessageSquare
                className="w-5 h-5 text-indigo-400"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-lg font-semibold text-zinc-100">
                  3-Turn Technical &amp; Behavioral Mock Interview
                </h2>
                <p className="text-xs text-zinc-400">
                  Calibrated for {persona.stage} · {activeCareer?.title}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleResetInterview}
              className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-xs text-zinc-200 self-start sm:self-center cursor-pointer"
            >
              Restart Session
            </button>
          </div>

          <AiStatusBanner
            loading={isInterviewLoading}
            source={interviewSource}
            errorReason={interviewErrorReason}
            onRetry={
              lastInterviewRetry
                ? () =>
                    executeInterviewTurn(
                      lastInterviewRetry.priorTurns,
                      lastInterviewRetry.answer,
                      lastInterviewRetry.turnNum
                    )
                : undefined
            }
          />

          <div aria-busy={isInterviewLoading} className="space-y-4">
            {interviewTurns.map((turn, idx) => (
              <div
                key={idx}
                className={`rounded-lg border p-4 space-y-2.5 ${
                  turn.role === "interviewer"
                    ? "border-zinc-800 bg-zinc-950/70"
                    : "border-indigo-500/30 bg-indigo-950/20"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                  <span className="font-medium text-zinc-200">
                    {turn.role === "interviewer"
                      ? "Interviewer"
                      : `${persona.name} (Your Answer)`}
                  </span>
                  <div className="flex items-center gap-3">
                    {turn.source && (
                      <span className="font-mono text-zinc-400">
                        {turn.source === "gemini"
                          ? "Live Gemini"
                          : "Built-in Fallback"}
                      </span>
                    )}
                    {typeof turn.score === "number" && (
                      <span className="font-mono tabular-nums text-emerald-400 font-semibold">
                        Overall: {turn.score}/100
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-sm text-zinc-100 leading-relaxed">
                  {turn.text}
                </p>

                {turn.rubric && (
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-800/80 text-xs font-mono tabular-nums">
                    <div>
                      <span className="text-zinc-400">Clarity: </span>
                      <span className="text-zinc-100 font-semibold">
                        {turn.rubric.clarity}/100
                      </span>
                    </div>
                    <div>
                      <span className="text-zinc-400">Depth: </span>
                      <span className="text-zinc-100 font-semibold">
                        {turn.rubric.depth}/100
                      </span>
                    </div>
                    <div>
                      <span className="text-zinc-400">Practicality: </span>
                      <span className="text-zinc-100 font-semibold">
                        {turn.rubric.practicality}/100
                      </span>
                    </div>
                  </div>
                )}

                {turn.feedback && (
                  <p className="text-xs text-zinc-300 pt-1">
                    <span className="font-semibold text-indigo-300">
                      Feedback:{" "}
                    </span>
                    {turn.feedback}
                  </p>
                )}

                {turn.nextTip && (
                  <p className="text-xs text-amber-200/90">
                    <span className="font-semibold text-amber-300">
                      Next-Time Tip:{" "}
                    </span>
                    {turn.nextTip}
                  </p>
                )}
              </div>
            ))}
          </div>

          {interviewSummary ? (
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 space-y-1.5">
              <div className="text-xs font-semibold text-emerald-300">
                Final Interview Debrief
              </div>
              <p className="text-sm text-zinc-100 leading-relaxed">
                {interviewSummary}
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmitInterviewTurn}
              className="space-y-3 pt-2"
            >
              <label htmlFor="interview-answer" className="sr-only">
                Your interview answer
              </label>
              <textarea
                id="interview-answer"
                rows={3}
                value={interviewAnswer}
                onChange={(e) => setInterviewAnswer(e.target.value)}
                placeholder="Type your answer (include what you built, one number/result, and why you chose that approach)..."
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 text-sm text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isInterviewLoading || !interviewAnswer.trim()}
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {isInterviewLoading
                    ? "Scoring Clarity, Depth & Practicality..."
                    : `Submit Turn ${interviewTurnNum}/3`}
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      {/* Sub-Tab 3: Kanban Placement Tracker & Role Eligibility Analyzer */}
      {subTab === "tracker" && (
        <div className="space-y-8">
          <form
            onSubmit={handleAddApplication}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <input
              type="text"
              value={newCompany}
              onChange={(e) => setNewCompany(e.target.value)}
              placeholder="Company or Hackathon name..."
              aria-label="Company name"
              className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
            />
            <input
              type="text"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              placeholder="Role (e.g., Backend Intern)"
              aria-label="Role title"
              className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              className="min-h-[40px] px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add to Saved</span>
            </button>
          </form>

          {/* 4-Column Kanban Board */}
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 cv-auto">
            {KANBAN_COLUMNS.map((col, colIndex) => {
              const cards = persona.applications.filter(
                (a) => a.column === col
              );
              return (
                <div
                  key={col}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                    <h2 className="text-sm font-semibold text-zinc-100">
                      {col}
                    </h2>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {cards.length}
                    </span>
                  </div>

                  {cards.length === 0 ? (
                    <p className="text-xs text-zinc-400 py-6 text-center">
                      No roles in {col}.
                    </p>
                  ) : (
                    <div className="divide-y divide-zinc-800/80">
                      {cards.map((card) => (
                        <div
                          key={card.id}
                          className="py-3 first:pt-1 last:pb-1 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="text-sm font-medium text-zinc-100">
                              {card.company}
                            </div>
                            <span className="text-xs font-mono text-emerald-400 tabular-nums shrink-0">
                              {card.matchScore}%
                            </span>
                          </div>
                          <div className="text-xs text-zinc-300">
                            {card.role}
                          </div>
                          <div className="text-xs text-zinc-400">
                            {card.location} · {card.compensation}
                          </div>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-xs text-zinc-400">
                              {card.appliedDate}
                            </span>
                            <div className="flex items-center gap-1">
                              {colIndex > 0 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleMoveCard(
                                      card.id,
                                      KANBAN_COLUMNS[colIndex - 1]
                                    )
                                  }
                                  aria-label={`Move ${card.company} back to ${KANBAN_COLUMNS[colIndex - 1]}`}
                                  className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-100 cursor-pointer"
                                >
                                  <ArrowLeft
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                              )}
                              {colIndex < KANBAN_COLUMNS.length - 1 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleMoveCard(
                                      card.id,
                                      KANBAN_COLUMNS[colIndex + 1]
                                    )
                                  }
                                  aria-label={`Move ${card.company} forward to ${KANBAN_COLUMNS[colIndex + 1]}`}
                                  className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-100 cursor-pointer"
                                >
                                  <ArrowRight
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          {/* Role Eligibility Analyzer */}
          <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 cv-auto">
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center gap-2">
                <Target
                  className="w-4 h-4 text-indigo-400"
                  aria-hidden="true"
                />
                <h2 className="text-lg font-semibold text-zinc-100">
                  Role Eligibility Analyzer
                </h2>
              </div>
              <p className="text-xs text-zinc-400">
                Paste any internship or job description to benchmark your skills
                and bridge remaining gaps before applying.
              </p>
              <label htmlFor="jd-analyzer" className="sr-only">
                Job description text
              </label>
              <textarea
                id="jd-analyzer"
                rows={5}
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                disabled={isAnalyzingJd}
                onClick={handleAnalyzeEligibility}
                className="min-h-[44px] px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isAnalyzingJd
                    ? "Checking Eligibility..."
                    : "Analyze Eligibility & Gaps"}
                </span>
              </button>
            </div>

            <div aria-busy={isAnalyzingJd} className="lg:col-span-6 space-y-3">
              <AiStatusBanner
                loading={isAnalyzingJd}
                source={eligibilityResult?.source ?? null}
                errorReason={eligibilityErrorReason}
                onRetry={handleAnalyzeEligibility}
              />
              {!eligibilityResult ? (
                <div className="h-full rounded-lg border border-zinc-800/80 bg-zinc-950/50 p-6 flex items-center justify-center text-center text-sm text-zinc-400">
                  Run the analyzer on any job description to see matched skills,
                  gap topics, and pre-apply action tips.
                </div>
              ) : (
                <div className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span>Profile Fit Verdict</span>
                        {eligibilityResult.source && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-zinc-300">
                              {eligibilityResult.source === "gemini"
                                ? "Live Gemini"
                                : "Built-in Fallback"}
                            </span>
                          </>
                        )}
                      </div>
                      <div className="text-base font-semibold text-zinc-100">
                        {eligibilityResult.verdict}
                      </div>
                    </div>
                    <div className="text-2xl font-bold font-mono tabular-nums text-emerald-400">
                      {eligibilityResult.matchScore}%
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-zinc-400">Matched Skills</div>
                    <div className="text-xs font-mono text-emerald-300">
                      {eligibilityResult.matchedSkills.join(" · ")}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-zinc-400">
                      Remaining Gaps to Bridge
                    </div>
                    <div className="text-xs font-mono text-amber-300">
                      {eligibilityResult.missingGaps.join(" · ")}
                    </div>
                  </div>
                  <div className="space-y-1.5 pt-1">
                    <div className="text-xs text-zinc-400">
                      Action Tips Before Applying
                    </div>
                    <ul className="space-y-1 text-xs text-zinc-200 list-disc pl-4">
                      {eligibilityResult.actionTips.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
