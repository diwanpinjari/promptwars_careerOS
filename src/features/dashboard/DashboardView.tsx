import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Columns3,
  Compass,
  ExternalLink,
  GraduationCap,
  Layers,
  Plus,
  RefreshCw,
  Sliders,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  AiSource,
  CareerRecommendation,
  PersonaProfile,
  SimulatorSliders,
  WorkspaceTab,
} from "../../types/career";
import {
  ACADEMIC_STAGE_PRESETS,
  addAcademicTask,
  calculateAcademicProgress,
  getAcademicContextForStage,
  toggleAcademicTask,
} from "../../state/careerDatasets";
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
import { AiStatusBanner } from "../../components/ui/AiStatusBanner";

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

  const [newAcademicTaskTitle, setNewAcademicTaskTitle] = useState("");
  const [newAcademicTaskSubject, setNewAcademicTaskSubject] = useState("");

  const acadContext =
    persona.academicContext ??
    getAcademicContextForStage(persona.stage, persona.sliders.weeklyHours);
  const academicProgress = calculateAcademicProgress(acadContext.academicTasks);

  function handleToggleAcademicTask(taskId: string) {
    const updatedTasks = toggleAcademicTask(acadContext.academicTasks, taskId);
    onUpdatePersona((prev) => ({
      ...prev,
      academicContext: {
        ...acadContext,
        academicTasks: updatedTasks,
      },
    }));
  }

  function handleAddAcademicTask(e: React.FormEvent) {
    e.preventDefault();
    if (!newAcademicTaskTitle.trim()) return;
    const updatedTasks = addAcademicTask(
      acadContext.academicTasks,
      newAcademicTaskTitle,
      newAcademicTaskSubject,
      "Upcoming"
    );
    setNewAcademicTaskTitle("");
    setNewAcademicTaskSubject("");
    onUpdatePersona((prev) => ({
      ...prev,
      academicContext: {
        ...acadContext,
        academicTasks: updatedTasks,
      },
    }));
    onNotify("Added ongoing academic coursework task to tracker.");
  }

  function handleSwitchAcademicStage(stageId: string) {
    const preset = ACADEMIC_STAGE_PRESETS.find((p) => p.id === stageId);
    if (!preset) return;
    const newAcad = getAcademicContextForStage(
      preset.stageName,
      persona.sliders.weeklyHours
    );
    onUpdatePersona((prev) => ({
      ...prev,
      stage: preset.stageName,
      academicContext: newAcad,
    }));
    onNotify(
      `Academic dashboard updated to ${preset.stageName} (${newAcad.currentTerm}).`
    );
  }

  const answeredCount = DIAGNOSTIC_QUESTIONS.filter((q) =>
    Boolean(answers[q.id])
  ).length;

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
      {/* Hero Summary Row */}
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

        {/* 4-column metric strip */}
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
            <div className="text-xs text-zinc-400">
              Academic Exam / Term Target
            </div>
            <div
              className="mt-1 text-sm font-semibold text-amber-300 truncate"
              title={acadContext.examTarget}
            >
              {acadContext.examTarget.split("·")[0].trim()}
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Academic Tracker & Semester Balance */}
      <section
        aria-label="Ongoing Academic Tracker"
        className="rounded-xl border border-indigo-500/30 bg-zinc-900/80 p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300 uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Ongoing Academic Tracker &amp; Semester Coursework</span>
            </div>
            <div className="text-base sm:text-lg font-bold text-zinc-100">
              {acadContext.currentTerm}
            </div>
            <p className="text-xs text-zinc-400">
              Balancing verified curriculum subjects, lab assignments, and
              upcoming exams alongside practical portfolio skills.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
            <label
              htmlFor="academic-stage-select"
              className="text-xs text-zinc-300"
            >
              Switch Academic Stage:
            </label>
            <select
              id="academic-stage-select"
              value={acadContext.stageId}
              onChange={(e) => handleSwitchAcademicStage(e.target.value)}
              className="min-h-[40px] w-full sm:w-auto max-w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              {ACADEMIC_STAGE_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 3-column academic balance grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span className="font-medium text-zinc-300 inline-flex items-center gap-1.5">
                <BookOpen
                  className="w-3.5 h-3.5 text-indigo-400"
                  aria-hidden="true"
                />
                <span>Current Core Subjects</span>
              </span>
              <span className="font-mono text-zinc-400">
                {acadContext.coreSubjects.length} subjects
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {acadContext.coreSubjects.map((sub, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-xs font-medium border border-zinc-800 bg-zinc-900 text-zinc-200"
                >
                  {sub}
                </span>
              ))}
            </div>
            <div className="pt-2 border-t border-zinc-800/80 text-xs text-amber-300 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{acadContext.examTarget}</span>
            </div>
          </div>

          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span className="font-medium text-zinc-300 inline-flex items-center gap-1.5">
                <Layers
                  className="w-3.5 h-3.5 text-emerald-400"
                  aria-hidden="true"
                />
                <span>Weekly Time Allocation</span>
              </span>
              <span className="font-mono tabular-nums text-indigo-300 font-semibold">
                {persona.sliders.weeklyHours}h Total
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="h-2.5 w-full rounded-full bg-zinc-800 overflow-hidden flex">
                <div
                  style={{
                    width: `${Math.round(
                      (acadContext.syllabusHours /
                        Math.max(1, persona.sliders.weeklyHours)) *
                        100
                    )}%`,
                  }}
                  className="bg-indigo-500"
                  title="Syllabus & Exams"
                />
                <div
                  style={{
                    width: `${Math.round(
                      (acadContext.skillsHours /
                        Math.max(1, persona.sliders.weeklyHours)) *
                        100
                    )}%`,
                  }}
                  className="bg-emerald-500"
                  title="Projects & Practical Skills"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
                <span className="text-indigo-300">
                  {acadContext.syllabusHours}h College/School Prep
                </span>
                <span className="text-emerald-300">
                  {acadContext.skillsHours}h Projects &amp; Skills
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Allocating dedicated hours for semester exams maintains GPA/marks
              eligibility, while skill hours build the portfolio.
            </p>
          </div>

          <div className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span className="font-medium text-zinc-300 inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="w-3.5 h-3.5 text-emerald-400"
                  aria-hidden="true"
                />
                <span>Term Academic Checklist</span>
              </span>
              <span className="font-mono text-emerald-400 font-semibold">
                {academicProgress}%
              </span>
            </div>

            <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
              {acadContext.academicTasks.map((t) => (
                <label
                  key={t.id}
                  className="flex items-start gap-2 text-xs cursor-pointer group p-1 rounded hover:bg-zinc-900/60"
                >
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => handleToggleAcademicTask(t.id)}
                    className="mt-0.5 rounded border-zinc-700 bg-zinc-900 text-indigo-600 focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer"
                  />
                  <span
                    className={`leading-snug transition-colors ${
                      t.done
                        ? "line-through text-zinc-400"
                        : "text-zinc-200 group-hover:text-white"
                    }`}
                  >
                    <span className="font-semibold text-zinc-300 font-mono mr-1">
                      [{t.subject}]
                    </span>
                    {t.title}
                  </span>
                </label>
              ))}
            </div>

            <form
              onSubmit={handleAddAcademicTask}
              className="pt-2 border-t border-zinc-800 flex gap-1.5"
            >
              <label htmlFor="new-academic-task" className="sr-only">
                Add coursework assignment or exam
              </label>
              <input
                id="new-academic-task"
                type="text"
                value={newAcademicTaskTitle}
                onChange={(e) => setNewAcademicTaskTitle(e.target.value)}
                placeholder="Add coursework assignment/exam..."
                className="flex-1 rounded border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-200 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                aria-label="Add academic task"
                className="min-w-[40px] min-h-[36px] px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium inline-flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Proactive Agent: Next Best Move + Weekly Tasks */}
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

      {/* Personalized Career Suggestions & Stream / Degree Advice */}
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

      {/* Block 1: Career Diagnostic, Rich Career Cards & Side-by-Side Comparison */}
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
                onClick={() => setCompareMode((c) => !c)}
                className="min-h-[38px] px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-indigo-500 text-zinc-200 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Columns3
                  className="w-3.5 h-3.5 text-indigo-400"
                  aria-hidden="true"
                />
                <span>
                  {compareMode ? "Card View" : "Compare Top 3 Careers"}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowQuiz((prev) => !prev)}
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
          onRetry={() => handleRunDiagnostic(lastDiagUsedSliders)}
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
                            aria-pressed={selected}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                            }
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
                  onClick={() => handleRunDiagnostic(false)}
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
                      <td
                        key={rec.id}
                        className="p-4 font-mono text-emerald-400"
                      >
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
                      <td
                        key={rec.id}
                        className="p-4 font-mono text-emerald-300"
                      >
                        {rec.proofOfWorkBar ||
                          "2 Shipped Repos + Deployed Demo"}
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
                      <td
                        key={rec.id}
                        className="p-4 font-mono text-indigo-300"
                      >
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
                      const isActive = rec.id === activeCareer?.id;
                      return (
                        <td key={rec.id} className="p-4">
                          <button
                            type="button"
                            onClick={() => handleSelectCareer(rec)}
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
                          <span className="text-zinc-400">
                            Stream / Degree:{" "}
                          </span>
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
                        onClick={() => handleSelectCareer(rec)}
                        className={`w-full min-h-[40px] px-4 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                          isActive
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40"
                            : "bg-zinc-800 hover:bg-zinc-700 text-zinc-100"
                        }`}
                      >
                        {isActive && (
                          <CheckCircle2
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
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

      {/* Live Career Fit & Skill-Gap Simulator */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-400" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-zinc-100">
                Career Fit &amp; Weekly Pace Simulator
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Adjust your coding comfort, hands-on building focus,
              communication, and weekly study hours to test how your fit
              rankings and 4-week plan adapt.
            </p>
          </div>
          <button
            type="button"
            disabled={isDiagnosing}
            onClick={() => handleRunDiagnostic(true)}
            className="min-h-[40px] px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-indigo-500 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles
              className="w-3.5 h-3.5 text-indigo-400"
              aria-hidden="true"
            />
            <span>
              {isDiagnosing ? "Syncing..." : "Refresh Paths with Gemini"}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4">
            {[
              {
                key: "coding" as const,
                label: "Coding & Algorithmic Problem Solving",
                min: 0,
                max: 100,
                suffix: "%",
              },
              {
                key: "building" as const,
                label: "Building Projects & Real Applications",
                min: 0,
                max: 100,
                suffix: "%",
              },
              {
                key: "communication" as const,
                label: "Communication, Design & Teamwork",
                min: 0,
                max: 100,
                suffix: "%",
              },
              {
                key: "weeklyHours" as const,
                label: "Weekly Study Hours Available",
                min: 4,
                max: 30,
                suffix: " hrs/wk",
              },
            ].map((item) => (
              <div key={item.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor={`sim-${item.key}`}
                    className="font-medium text-zinc-200"
                  >
                    {item.label}
                  </label>
                  <span className="font-mono tabular-nums text-indigo-300 font-semibold">
                    {persona.sliders[item.key]}
                    {item.suffix}
                  </span>
                </div>
                <input
                  id={`sim-${item.key}`}
                  type="range"
                  min={item.min}
                  max={item.max}
                  value={persona.sliders[item.key]}
                  aria-valuetext={`${persona.sliders[item.key]}${item.suffix}`}
                  onChange={(e) =>
                    handleSliderChange(item.key, Number(e.target.value))
                  }
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 rounded-lg border border-zinc-800 bg-zinc-950/60 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-zinc-200">
                4-Week Execution Plan ({persona.sliders.weeklyHours} hrs/week)
              </span>
              {diagSource && (
                <span className="font-mono text-zinc-300">
                  Source:{" "}
                  {diagSource === "gemini"
                    ? "Live Gemini"
                    : "Built-in Fallback"}
                </span>
              )}
            </div>
            <ul className="space-y-2.5 text-xs text-zinc-300 leading-relaxed">
              {fourWeekPlan.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono text-indigo-300 shrink-0">
                    W{i + 1}
                  </span>
                  <span>{line.replace(/^Week \d+ \([^)]+\):\s*/, "")}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
