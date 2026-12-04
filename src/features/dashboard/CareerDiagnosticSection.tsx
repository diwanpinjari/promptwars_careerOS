import {
  CheckCircle2,
  Columns3,
  Compass,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { AiSource, CareerRecommendation } from "../../types/career";
import { DIAGNOSTIC_QUESTIONS } from "../../state/careerLogic";
import { AiStatusBanner } from "../../components/ui/AiStatusBanner";

interface CareerDiagnosticSectionProps {
  stage: string;
  showQuiz: boolean;
  onToggleQuiz: () => void;
  compareMode: boolean;
  onToggleCompareMode: () => void;
  answers: Record<string, string>;
  onSelectAnswer: (questionId: string, option: string) => void;
  answeredCount: number;
  isDiagnosing: boolean;
  diagSource: AiSource | null;
  diagErrorReason: string | null;
  onRunDiagnostic: (useCurrentSliders: boolean) => void;
  onRetryDiagnostic: () => void;
  enrichedRecommendations: CareerRecommendation[];
  activeCareerId?: string;
  onSelectCareer: (rec: CareerRecommendation) => void;
}

export function CareerDiagnosticSection({
  stage,
  showQuiz,
  onToggleQuiz,
  compareMode,
  onToggleCompareMode,
  answers,
  onSelectAnswer,
  answeredCount,
  isDiagnosing,
  diagSource,
  diagErrorReason,
  onRunDiagnostic,
  onRetryDiagnostic,
  enrichedRecommendations,
  activeCareerId,
  onSelectCareer,
}: CareerDiagnosticSectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100">
            01. Career Discovery, Stream Advice &amp; Path Comparison
          </h2>
          <p className="text-sm text-zinc-400">
            Inspect verified academic prerequisites, proof-of-work hiring
            standards, required streams or degrees, daily work, and why each
            path fits your strengths.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {!showQuiz && (
            <button
              type="button"
              onClick={onToggleCompareMode}
              className="min-h-[38px] px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-indigo-500 text-zinc-200 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Columns3
                className="w-3.5 h-3.5 text-indigo-400"
                aria-hidden="true"
              />
              <span>{compareMode ? "Card View" : "Compare Top 3 Careers"}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleQuiz}
            className="min-h-[38px] px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            {showQuiz ? "View Recommended Paths" : "Retake 6-Step Diagnostic"}
          </button>
        </div>
      </div>

      <AiStatusBanner
        loading={isDiagnosing}
        source={diagSource}
        errorReason={diagErrorReason}
        onRetry={onRetryDiagnostic}
      />

      <div aria-busy={isDiagnosing}>
        {showQuiz ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2 text-sm font-medium text-zinc-200">
                <Compass
                  className="w-4 h-4 text-indigo-400"
                  aria-hidden="true"
                />
                <span>Diagnostic Assessment for {stage}</span>
              </div>
              <span className="text-xs font-mono text-zinc-400 tabular-nums">
                {answeredCount}/{DIAGNOSTIC_QUESTIONS.length} Answered
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {DIAGNOSTIC_QUESTIONS.map((q, idx) => (
                <fieldset
                  key={q.id}
                  className="space-y-3 pb-4 border-b border-zinc-800/70 last:border-b-0"
                >
                  <legend className="text-sm font-medium text-zinc-100">
                    {idx + 1}. {q.prompt}
                  </legend>
                  <div className="space-y-2 pt-1">
                    {q.options.map((opt) => {
                      const selected = answers[q.id] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => onSelectAnswer(q.id, opt)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                            selected
                              ? "border-indigo-500 bg-indigo-500/15 text-indigo-100"
                              : "border-zinc-800 bg-zinc-950/50 text-zinc-300 hover:border-zinc-700 hover:text-zinc-100"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={isDiagnosing}
                onClick={() => onRunDiagnostic(false)}
                className="min-h-[44px] px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isDiagnosing
                    ? "Analyzing Profile..."
                    : "Generate My 3 Career Matches"}
                </span>
              </button>
            </div>
          </div>
        ) : compareMode ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-zinc-800 text-xs text-zinc-400">
                  <th className="p-4 font-medium">Dimension</th>
                  {enrichedRecommendations.map((rec) => (
                    <th
                      key={rec.id}
                      className="p-4 font-semibold text-zinc-100"
                    >
                      {rec.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80 text-xs">
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">
                    Fit &amp; Demand
                  </td>
                  {enrichedRecommendations.map((rec) => (
                    <td key={rec.id} className="p-4 font-mono text-emerald-400">
                      {rec.matchPercentage}% Fit · {rec.demandIndex}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">
                    Academic Prerequisite
                  </td>
                  {enrichedRecommendations.map((rec) => (
                    <td key={rec.id} className="p-4 text-zinc-200">
                      {rec.academicPrerequisite ||
                        "10+2 with Math / B.Tech or BCA in progress"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">
                    Proof-of-Work Bar
                  </td>
                  {enrichedRecommendations.map((rec) => (
                    <td key={rec.id} className="p-4 font-mono text-emerald-300">
                      {rec.proofOfWorkBar || "2 Shipped Repos + Deployed Demo"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">
                    Stream / Degree
                  </td>
                  {enrichedRecommendations.map((rec) => (
                    <td
                      key={rec.id}
                      className="p-4 text-zinc-200 leading-relaxed"
                    >
                      {rec.recommendedStreamOrDegree}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">
                    Core Tools &amp; Skills
                  </td>
                  {enrichedRecommendations.map((rec) => (
                    <td key={rec.id} className="p-4 font-mono text-indigo-300">
                      {rec.coreSkillsToLearn?.join(" · ")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">
                    Day-to-Day Work
                  </td>
                  {enrichedRecommendations.map((rec) => (
                    <td
                      key={rec.id}
                      className="p-4 text-zinc-300 leading-relaxed"
                    >
                      {rec.dayInLife}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 text-zinc-400 font-medium">Action</td>
                  {enrichedRecommendations.map((rec) => {
                    const isActive = rec.id === activeCareerId;
                    return (
                      <td key={rec.id} className="p-4">
                        <button
                          type="button"
                          onClick={() => onSelectCareer(rec)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                            isActive
                              ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40"
                              : "bg-zinc-800 hover:bg-zinc-700 text-zinc-100"
                          }`}
                        >
                          {isActive ? "Active Path" : "Choose Path"}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 cv-auto">
            {enrichedRecommendations.map((rec) => {
              const isActive = rec.id === activeCareerId;
              return (
                <article
                  key={rec.id}
                  className={`rounded-xl border p-5 flex flex-col justify-between transition-colors ${
                    isActive
                      ? "border-indigo-500/80 bg-zinc-900"
                      : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                      <span className="font-mono tabular-nums text-emerald-400 font-semibold shrink-0">
                        {rec.matchPercentage}% Fit
                      </span>
                      <span className="truncate font-mono tabular-nums">
                        {rec.demandIndex}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-100">
                      {rec.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {rec.rationale}
                    </p>

                    <div className="rounded-lg border border-zinc-800/90 bg-zinc-950/60 p-3 space-y-2 text-xs">
                      <div>
                        <span className="text-zinc-400">
                          Academic Prerequisite:{" "}
                        </span>
                        <span className="text-zinc-200">
                          {rec.academicPrerequisite ||
                            "10+2 with Math / B.Tech or BCA in progress"}
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-400">
                          Proof-of-Work Bar:{" "}
                        </span>
                        <span className="font-mono text-emerald-300">
                          {rec.proofOfWorkBar ||
                            "2 Shipped Repos + Deployed Demo"}
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-400">Stream / Degree: </span>
                        <span className="text-zinc-200">
                          {rec.recommendedStreamOrDegree}
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-400">Core Skills: </span>
                        <span className="font-mono text-indigo-300">
                          {rec.coreSkillsToLearn?.join(" · ")}
                        </span>
                      </div>
                      {rec.recommendedResources &&
                        rec.recommendedResources.length > 0 && (
                          <div className="pt-1 border-t border-zinc-800/70 space-y-1">
                            <span className="text-zinc-400 block">
                              Suggested Courses &amp; Certs:
                            </span>
                            <div className="flex flex-col items-start gap-1">
                              {rec.recommendedResources.map((r) => (
                                <a
                                  key={r.url}
                                  href={r.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Open ${r.title} on ${r.provider} (opens in new tab)`}
                                  className="text-emerald-300 hover:text-emerald-200 underline underline-offset-2 inline-flex items-center gap-1"
                                >
                                  <span>
                                    {r.title} ({r.type})
                                  </span>
                                  <ExternalLink
                                    className="w-3 h-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-medium text-indigo-300">
                        Why Recommended For You
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {rec.whyRecommended || rec.rationale}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-zinc-800/80">
                      <div className="text-xs text-zinc-400">
                        Next Immediate Milestone
                      </div>
                      <p className="mt-1 text-sm text-zinc-200">
                        {rec.nextMilestone}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectCareer(rec)}
                      className={`w-full min-h-[40px] px-4 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                        isActive
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40"
                          : "bg-zinc-800 hover:bg-zinc-700 text-zinc-100"
                      }`}
                    >
                      {isActive && (
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        {isActive ? "Active Path" : "Choose This Path"}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
