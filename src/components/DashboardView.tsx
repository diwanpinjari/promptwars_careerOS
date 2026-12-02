import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  CareerRecommendation,
  PersonaProfile,
  WorkspaceTab,
} from "../types/career";
import {
  calculateReadinessScore,
  DIAGNOSTIC_QUESTIONS,
} from "../state/careerLogic";
import { diagnoseCareerPaths } from "../services/aiService";
import { ReadinessRing } from "./ReadinessRing";
import { PersonaAvatar } from "./PersonaAvatar";

interface DashboardViewProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNavigate: (tab: WorkspaceTab) => void;
  onNotify: (message: string) => void;
}

export function DashboardView({
  persona,
  onUpdatePersona,
  onNavigate,
  onNotify,
}: DashboardViewProps) {
  const [showQuiz, setShowQuiz] = useState(!persona.diagnosticCompleted);
  const [answers, setAnswers] = useState<Record<string, string>>(
    persona.diagnosticAnswers
  );
  const [isDiagnosing, setIsDiagnosing] = useState(false);

  const readinessScore = calculateReadinessScore(persona);
  const activeCareer =
    persona.recommendations.find((r) => r.id === persona.selectedCareerId) ??
    persona.recommendations[0];
  const completedMilestones = persona.milestones.filter(
    (m) => m.status === "Completed"
  ).length;
  const urgentOpp = [...persona.opportunities].sort(
    (a, b) => a.daysLeft - b.daysLeft
  )[0];

  const answeredCount = DIAGNOSTIC_QUESTIONS.filter(
    (q) => Boolean(answers[q.id])
  ).length;

  async function handleRunDiagnostic() {
    if (answeredCount < DIAGNOSTIC_QUESTIONS.length) {
      onNotify("Please answer all 6 diagnostic questions first.");
      return;
    }
    setIsDiagnosing(true);
    const result = await diagnoseCareerPaths(persona.stage, answers);
    onUpdatePersona((prev) => ({
      ...prev,
      diagnosticCompleted: true,
      diagnosticAnswers: answers,
      recommendations: result.data,
      selectedCareerId: result.data[0]?.id ?? prev.selectedCareerId,
      selectedBranch:
        result.data[0]?.branches[0] ?? prev.selectedBranch,
    }));
    setIsDiagnosing(false);
    setShowQuiz(false);
    onNotify(
      result.source === "gemini"
        ? "Gemini generated 3 tailored career paths for your profile."
        : result.notice || "Diagnostic complete — 3 career paths ranked."
    );
  }

  function handleSelectCareer(rec: CareerRecommendation) {
    onUpdatePersona((prev) => ({
      ...prev,
      selectedCareerId: rec.id,
      selectedBranch: rec.branches[0] ?? prev.selectedBranch,
    }));
    onNotify(`Activated career target: ${rec.title}`);
  }

  return (
    <div className="space-y-8">
      {/* Hero Summary Row */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <PersonaAvatar
              src={persona.avatarUrl}
              name={persona.name}
              sizeClass="w-14 h-14"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span>{persona.stage}</span>
                <span aria-hidden="true">·</span>
                <span>Target: {activeCareer?.title ?? "Exploring Paths"}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {completedMilestones}/{persona.milestones.length} Milestones
                </span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-zinc-50">
                Welcome back, {persona.name}.
              </h1>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {persona.goalSummary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 border-zinc-800 shrink-0">
            <ReadinessRing
              score={readinessScore}
              size={64}
              strokeWidth={6}
              label="Career Readiness"
            />
            <button
              type="button"
              onClick={() => onNavigate("roadmap")}
              className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Continue Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4-column metric strip separated by hairline borders */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-800">
          <div>
            <div className="text-xs text-zinc-400">Active Career Fit</div>
            <div className="mt-1 text-lg font-semibold text-zinc-100 font-mono tabular-nums">
              {activeCareer?.matchPercentage ?? 90}% Match
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-400">Roadmap Progress</div>
            <div className="mt-1 text-lg font-semibold text-zinc-100 font-mono tabular-nums">
              {completedMilestones} of {persona.milestones.length} Done
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-400">Next Urgent Deadline</div>
            <div className="mt-1 text-lg font-semibold text-amber-400 font-mono tabular-nums truncate">
              {urgentOpp ? `${urgentOpp.daysLeft}d · ${urgentOpp.category}` : "None"}
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-400">Pipeline Tracker</div>
            <div className="mt-1 text-lg font-semibold text-emerald-400 font-mono tabular-nums">
              {persona.applications.length} Active Roles
            </div>
          </div>
        </div>
      </section>

      {/* Block 1: Career Diagnostic & Personalized Matches */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-zinc-100">
              01. Career Discovery & Stream Diagnosis
            </h2>
            <p className="text-sm text-zinc-400">
              Assess aptitudes, subject affinities, and risk appetite to lock your optimal path.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowQuiz((prev) => !prev)}
            className="px-4 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showQuiz ? "View Recommended Paths" : "Retake 6-Step Diagnostic"}
          </button>
        </div>

        {showQuiz ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2 text-sm font-medium text-zinc-200">
                <Compass className="w-4 h-4 text-indigo-400" />
                <span>Diagnostic Assessment for {persona.stage}</span>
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
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                          }
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${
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
                onClick={handleRunDiagnostic}
                className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {isDiagnosing
                    ? "Analyzing Profile..."
                    : "Generate My 3 Career Matches"}
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {persona.recommendations.map((rec) => {
              const isActive = rec.id === activeCareer?.id;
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
                    <div className="pt-3 border-t border-zinc-800/80">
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
                      onClick={() => handleSelectCareer(rec)}
                      className={`w-full px-4 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                        isActive
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40"
                          : "bg-zinc-800 hover:bg-zinc-700 text-zinc-100"
                      }`}
                    >
                      {isActive && <CheckCircle2 className="w-4 h-4" />}
                      <span>{isActive ? "Active Path" : "Choose This Path"}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Proactive Morning Briefing & Next Actions */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <TrendingUp className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-semibold text-zinc-100">
              Weekly Autonomous Briefing from Nexus
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("copilot")}
            className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ask Nexus Copilot
          </button>
        </div>

        <ul className="divide-y divide-zinc-800/80">
          {persona.weeklyBriefing.map((item, i) => (
            <li
              key={i}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs text-zinc-500 pt-0.5 tabular-nums">
                  0{i + 1}
                </span>
                <span className="text-sm text-zinc-200">{item}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    i === 0
                      ? "opportunities"
                      : i === 1
                        ? "roadmap"
                        : "identity"
                  )
                }
                className="text-xs font-medium text-zinc-300 hover:text-white px-3 py-1.5 rounded-md border border-zinc-800 hover:border-zinc-600 transition-colors self-start sm:self-center whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Workspace
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
