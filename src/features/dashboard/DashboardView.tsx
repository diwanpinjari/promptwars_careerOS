import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  GraduationCap,
  RefreshCw,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  AcademicContext,
  AiSource,
  CareerRecommendation,
  PersonaProfile,
  SimulatorSliders,
  WorkspaceTab,
} from "../../types/career";
import { getAcademicContextForStage } from "../../state/careerDatasets";
import {
  calculateReadinessScore,
  computeNextBestMove,
  DIAGNOSTIC_QUESTIONS,
  enrichCareerRecommendation,
  generatePersonalizedCareerSuggestions,
  generateWeeklyUpdateTasks,
  simulateCareerMatches,
} from "../../state/careerLogic";
import { diagnoseCareerPaths } from "../../services/aiService";
import { ReadinessRing } from "../../components/ReadinessRing";
import { PersonaAvatar } from "../../components/PersonaAvatar";
import { AcademicTrackerSection } from "./AcademicTrackerSection";
import { CareerDiagnosticSection } from "./CareerDiagnosticSection";
import { PaceSimulatorSection } from "./PaceSimulatorSection";

interface DashboardViewProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNavigate: (tab: WorkspaceTab) => void;
  onNotify: (message: string) => void;
  openDiagnosticInitially?: boolean;
}

export function DashboardView({
  persona,
  onUpdatePersona,
  onNavigate,
  onNotify,
  openDiagnosticInitially = false,
}: DashboardViewProps) {
  const [prevOpenDiag, setPrevOpenDiag] = useState(openDiagnosticInitially);
  const [showQuiz, setShowQuiz] = useState(
    openDiagnosticInitially || !persona.diagnosticCompleted
  );
  const [compareMode, setCompareMode] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>(
    persona.diagnosticAnswers
  );
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [diagSource, setDiagSource] = useState<AiSource | null>(null);
  const [diagErrorReason, setDiagErrorReason] = useState<string | null>(null);
  const [lastDiagUsedSliders, setLastDiagUsedSliders] = useState(false);

  if (openDiagnosticInitially !== prevOpenDiag) {
    setPrevOpenDiag(openDiagnosticInitially);
    if (openDiagnosticInitially) {
      setShowQuiz(true);
    }
  }

  const readinessScore = calculateReadinessScore(persona);
  const nextMove = computeNextBestMove(persona);
  const enrichedRecommendations = useMemo(
    () =>
      persona.recommendations.map((r) =>
        enrichCareerRecommendation(r, persona.stage)
      ),
    [persona.recommendations, persona.stage]
  );
  const activeCareer =
    enrichedRecommendations.find((r) => r.id === persona.selectedCareerId) ??
    enrichedRecommendations[0];
  const completedMilestones = persona.milestones.filter(
    (m) => m.status === "Completed"
  ).length;

  const { fourWeekPlan } = useMemo(
    () =>
      simulateCareerMatches(
        persona.sliders,
        persona.stage,
        persona.recommendations
      ),
    [persona.sliders, persona.stage, persona.recommendations]
  );
  const careerSuggestions = useMemo(
    () => generatePersonalizedCareerSuggestions(persona),
    [persona]
  );

  const acadContext =
    persona.academicContext ??
    getAcademicContextForStage(persona.stage, persona.sliders.weeklyHours);
  const answeredCount = DIAGNOSTIC_QUESTIONS.filter((q) =>
    Boolean(answers[q.id])
  ).length;

  function handleUpdateAcademicContext(
    nextContext: AcademicContext,
    nextStage?: string
  ) {
    onUpdatePersona((prev) => ({
      ...prev,
      ...(nextStage ? { stage: nextStage } : {}),
      academicContext: nextContext,
    }));
  }

  async function handleRunDiagnostic(useCurrentSliders = false) {
    if (!useCurrentSliders && answeredCount < DIAGNOSTIC_QUESTIONS.length) {
      onNotify("Please answer all 6 diagnostic questions first.");
      return;
    }
    setLastDiagUsedSliders(useCurrentSliders);
    setIsDiagnosing(true);
    setDiagErrorReason(null);
    const result = await diagnoseCareerPaths(
      persona.stage,
      answers,
      persona.sliders
    );
    setDiagSource(result.source);
    setDiagErrorReason(
      result.source === "fallback"
        ? result.errorReason || "AI service unavailable."
        : null
    );
    onUpdatePersona((prev) => ({
      ...prev,
      diagnosticCompleted: true,
      diagnosticAnswers: answers,
      recommendations: result.data,
      selectedCareerId: result.data[0]?.id ?? prev.selectedCareerId,
      selectedBranch: result.data[0]?.branches[0] ?? prev.selectedBranch,
    }));
    setIsDiagnosing(false);
    setShowQuiz(false);
    onNotify(
      result.source === "gemini"
        ? "Live Gemini updated your 3 career paths and recommendations."
        : result.notice || "Diagnostic complete — 3 career paths ranked."
    );
  }

  function handleSliderChange(key: keyof SimulatorSliders, value: number) {
    const nextSliders: SimulatorSliders = {
      ...persona.sliders,
      [key]: value,
    };
    const sim = simulateCareerMatches(
      nextSliders,
      persona.stage,
      persona.recommendations
    );
    onUpdatePersona((prev) => ({
      ...prev,
      sliders: nextSliders,
      recommendations: sim.recommendations,
      selectedCareerId:
        sim.recommendations.find((r) => r.id === prev.selectedCareerId)?.id ??
        sim.recommendations[0].id,
      weeklyBriefing: sim.fourWeekPlan.slice(0, 3),
    }));
  }

  function handleSelectCareer(rec: CareerRecommendation) {
    onUpdatePersona((prev) => ({
      ...prev,
      selectedCareerId: rec.id,
      selectedBranch: rec.branches[0] ?? prev.selectedBranch,
    }));
    onNotify(`Activated career target: ${rec.title}`);
  }

  function handleToggleWeeklyTask(taskId: string) {
    onUpdatePersona((prev) => ({
      ...prev,
      weeklyTasks: prev.weeklyTasks.map((t) =>
        t.id === taskId ? { ...t, done: !t.done } : t
      ),
    }));
  }

  function handleUpdateMyWeek() {
    const freshTasks = generateWeeklyUpdateTasks(persona);
    onUpdatePersona((prev) => ({
      ...prev,
      weeklyTasks: freshTasks,
      weeklyBriefing: freshTasks.map((t) => t.text),
    }));
    onNotify(
      "Refreshed your weekly action plan from your current gaps and deadlines."
    );
  }

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <PersonaAvatar
              src={persona.avatarUrl}
              name={persona.name}
              sizeClass="w-[54px] h-[54px]"
              sizePx={54}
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
              label="Career Readiness Score"
            />
            <button
              type="button"
              onClick={() => onNavigate("roadmap")}
              className="min-h-[44px] px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <span>Continue Roadmap</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-zinc-800">
          <div>
            <div className="text-xs text-zinc-400">Active Career Fit</div>
            <div className="mt-1 text-lg font-semibold text-zinc-100 font-mono tabular-nums">
              {activeCareer?.matchPercentage ?? 0}% Match
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-400">Academic Prerequisite</div>
            <div
              className="mt-1 text-sm font-semibold text-zinc-100 truncate"
              title={activeCareer?.academicPrerequisite}
            >
              {activeCareer?.academicPrerequisite?.split("/")[0].trim() ??
                "10+2 with Math / CS"}
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-400">Proof-of-Work Bar</div>
            <div
              className="mt-1 text-sm font-semibold text-emerald-300 font-mono truncate"
              title={activeCareer?.proofOfWorkBar}
            >
              {activeCareer?.proofOfWorkBar?.split("+")[0].trim() ??
                "2 Shipped Repos"}
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-400">Academic Term Focus</div>
            <div
              className="mt-1 text-sm font-semibold text-amber-300 truncate"
              title={acadContext.currentTerm}
            >
              {acadContext.currentTerm.split("(")[0].trim()}
            </div>
          </div>
        </div>
      </section>

      <AcademicTrackerSection
        stage={persona.stage}
        weeklyHours={persona.sliders.weeklyHours}
        academicContext={persona.academicContext}
        onUpdateAcademicContext={handleUpdateAcademicContext}
        onNotify={onNotify}
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-xl border border-emerald-500/35 bg-zinc-900/70 p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>Next Best Move</span>
              </span>
              <span className="font-mono text-zinc-400">
                Stage 0{nextMove.stepNumber}
              </span>
            </div>
            <h2 className="text-lg font-semibold text-zinc-50">
              {nextMove.title}
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {nextMove.reason}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (
                  nextMove.targetTab === "dashboard" &&
                  !persona.diagnosticCompleted
                ) {
                  setShowQuiz(true);
                } else {
                  onNavigate(nextMove.targetTab);
                }
              }}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-zinc-950 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <span>{nextMove.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("copilot")}
              className="min-h-[44px] px-3 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-xs font-medium text-zinc-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Ask Career Mentor
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <TrendingUp
                className="w-4 h-4 text-indigo-400"
                aria-hidden="true"
              />
              <h2 className="text-base font-semibold text-zinc-100">
                This Week&apos;s Action Checklist
              </h2>
            </div>
            <button
              type="button"
              onClick={handleUpdateMyWeek}
              className="min-h-[36px] px-3 py-1.5 rounded-lg border border-indigo-500/40 bg-indigo-600/15 hover:bg-indigo-600/30 text-xs font-medium text-indigo-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Update My Week</span>
            </button>
          </div>

          {persona.weeklyTasks.length === 0 ? (
            <p className="text-xs text-zinc-400 py-4">
              No weekly tasks yet. Click &quot;Update My Week&quot; or create
              your profile to generate targeted action items.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-800/80">
              {persona.weeklyTasks.map((task) => (
                <li
                  key={task.id}
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    aria-pressed={task.done}
                    onClick={() => handleToggleWeeklyTask(task.id)}
                    className="flex items-start gap-2.5 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
                  >
                    {task.done ? (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="w-4 h-4 text-zinc-400 group-hover:text-zinc-200 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`text-sm ${
                        task.done
                          ? "line-through text-zinc-400"
                          : "text-zinc-200"
                      }`}
                    >
                      {task.text}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(task.targetTab)}
                    aria-label={`Open ${task.targetTab} for ${task.text}`}
                    className="min-h-[36px] text-xs font-medium text-zinc-300 hover:text-white px-2.5 py-1 rounded border border-zinc-800 hover:border-zinc-600 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <GraduationCap
              className="w-5 h-5 text-indigo-400 shrink-0"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-lg font-semibold text-zinc-100">
                Tailored Career Guidance &amp; Next-Step Suggestions
              </h2>
              <p className="text-xs text-zinc-400">
                Specific academic stream, skill-gap, portfolio, and opportunity
                recommendations for {persona.stage}.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("copilot")}
            className="text-xs font-medium text-indigo-300 hover:text-indigo-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Discuss With Nexus Mentor &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {careerSuggestions.map((sug) => (
            <article
              key={sug.id}
              className="rounded-lg border border-zinc-800/90 bg-zinc-950/60 p-4 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-indigo-300 uppercase tracking-wide">
                  {sug.category}
                </div>
                <h3 className="text-sm font-semibold text-zinc-100">
                  {sug.title}
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {sug.detail}
                </p>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate(sug.targetTab)}
                  className="text-xs font-medium text-emerald-300 hover:text-emerald-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{sug.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CareerDiagnosticSection
        stage={persona.stage}
        showQuiz={showQuiz}
        onToggleQuiz={() => setShowQuiz((prev) => !prev)}
        compareMode={compareMode}
        onToggleCompareMode={() => setCompareMode((c) => !c)}
        answers={answers}
        onSelectAnswer={(questionId, option) =>
          setAnswers((prev) => ({ ...prev, [questionId]: option }))
        }
        answeredCount={answeredCount}
        isDiagnosing={isDiagnosing}
        diagSource={diagSource}
        diagErrorReason={diagErrorReason}
        onRunDiagnostic={handleRunDiagnostic}
        onRetryDiagnostic={() => handleRunDiagnostic(lastDiagUsedSliders)}
        enrichedRecommendations={enrichedRecommendations}
        activeCareerId={activeCareer?.id}
        onSelectCareer={handleSelectCareer}
      />

      <PaceSimulatorSection
        sliders={persona.sliders}
        fourWeekPlan={fourWeekPlan}
        isDiagnosing={isDiagnosing}
        diagSource={diagSource}
        onSliderChange={handleSliderChange}
        onRefreshWithGemini={() => handleRunDiagnostic(true)}
      />
    </div>
  );
}
