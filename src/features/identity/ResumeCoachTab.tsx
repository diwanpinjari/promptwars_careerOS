import { useState } from "react";
import { Check, Copy, FileSearch, Sparkles } from "lucide-react";
import { BulletCoachResult, PersonaProfile } from "../../types/career";
import { coachSingleBullet, scanResumeWithAI } from "../../services/aiService";
import { AiStatusBanner } from "../../components/ui/AiStatusBanner";

interface ResumeCoachTabProps {
  persona: PersonaProfile;
  targetCareerTitle: string;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNotify: (message: string) => void;
}

export function ResumeCoachTab({
  persona,
  targetCareerTitle,
  onUpdatePersona,
  onNotify,
}: ResumeCoachTabProps) {
  const [resumeDraft, setResumeDraft] = useState(persona.resumeText);
  const [isScanning, setIsScanning] = useState(false);
  const [scanErrorReason, setScanErrorReason] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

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

  async function handleScanResume() {
    if (resumeDraft.trim().length < 25) {
      onNotify("Paste at least a few resume bullet points to analyze.");
      return;
    }
    setIsScanning(true);
    setScanErrorReason(null);
    const res = await scanResumeWithAI(resumeDraft, targetCareerTitle);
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
    const res = await coachSingleBullet(singleBullet, targetCareerTitle);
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

  return (
    <div className="space-y-6">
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
                  onClick={() => handleCopySingleBullet(bulletResult.improved)}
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
              Target: {targetCareerTitle}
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
                    <span>ATS Readiness Score (Recruiter Resume Filter)</span>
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
                  Google XYZ Resume Bullet Rewrites (Action + Metric + Method)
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
                          onClick={() => handleCopyRewrite(item.improved, idx)}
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
  );
}
