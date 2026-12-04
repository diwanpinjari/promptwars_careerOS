import { useState } from "react";
import { ArrowLeft, ArrowRight, Plus, Sparkles, Target } from "lucide-react";
import {
  EligibilityAnalysis,
  KanbanColumn,
  PersonaProfile,
} from "../../types/career";
import { analyzeJobEligibility } from "../../services/aiService";
import { moveKanbanApplication } from "../../state/careerLogic";
import { AiStatusBanner } from "../../components/ui/AiStatusBanner";

interface ApplicationsEligibilityTabProps {
  persona: PersonaProfile;
  targetCareerTitle: string;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNotify: (message: string) => void;
}

const KANBAN_COLUMNS: KanbanColumn[] = [
  "Saved",
  "Applied",
  "Interviewing",
  "Offers",
];

export function ApplicationsEligibilityTab({
  persona,
  targetCareerTitle,
  onUpdatePersona,
  onNotify,
}: ApplicationsEligibilityTabProps) {
  const [newCompany, setNewCompany] = useState("");
  const [newRole, setNewRole] = useState("");
  const [jdText, setJdText] = useState(
    `Looking for a ${targetCareerTitle} comfortable with TypeScript, React, Node.js, REST APIs, PostgreSQL, and automated testing. Bonus: deployed AI project or hackathon demo.`
  );
  const [eligibilityResult, setEligibilityResult] =
    useState<EligibilityAnalysis | null>(null);
  const [isAnalyzingJd, setIsAnalyzingJd] = useState(false);
  const [eligibilityErrorReason, setEligibilityErrorReason] = useState<
    string | null
  >(null);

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
      targetCareerTitle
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

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 cv-auto">
        {KANBAN_COLUMNS.map((col, colIndex) => {
          const cards = persona.applications.filter((a) => a.column === col);
          return (
            <div
              key={col}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                <h2 className="text-sm font-semibold text-zinc-100">{col}</h2>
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
                      <div className="text-xs text-zinc-300">{card.role}</div>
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

      <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 cv-auto">
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-indigo-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-zinc-100">
              Role Eligibility Analyzer
            </h2>
          </div>
          <p className="text-xs text-zinc-400">
            Paste any internship or job description to benchmark your skills and
            bridge remaining gaps before applying.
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
              Run the analyzer on any job description to see matched skills, gap
              topics, and pre-apply action tips.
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
  );
}
