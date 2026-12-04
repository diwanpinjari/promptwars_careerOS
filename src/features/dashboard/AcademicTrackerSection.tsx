import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Layers,
  Plus,
} from "lucide-react";
import { AcademicContext } from "../../types/career";
import {
  ACADEMIC_STAGE_PRESETS,
  addAcademicTask,
  calculateAcademicProgress,
  getAcademicContextForStage,
  toggleAcademicTask,
} from "../../state/careerDatasets";

interface AcademicTrackerSectionProps {
  stage: string;
  weeklyHours: number;
  academicContext?: AcademicContext;
  onUpdateAcademicContext: (
    nextContext: AcademicContext,
    nextStage?: string
  ) => void;
  onNotify: (message: string) => void;
}

export function AcademicTrackerSection({
  stage,
  weeklyHours,
  academicContext,
  onUpdateAcademicContext,
  onNotify,
}: AcademicTrackerSectionProps) {
  const [newAcademicTaskTitle, setNewAcademicTaskTitle] = useState("");

  const acadContext =
    academicContext ?? getAcademicContextForStage(stage, weeklyHours);
  const academicProgress = calculateAcademicProgress(acadContext.academicTasks);

  function handleToggleAcademicTask(taskId: string) {
    const updatedTasks = toggleAcademicTask(acadContext.academicTasks, taskId);
    onUpdateAcademicContext({
      ...acadContext,
      academicTasks: updatedTasks,
    });
  }

  function handleAddAcademicTask(e: React.FormEvent) {
    e.preventDefault();
    if (!newAcademicTaskTitle.trim()) return;
    const updatedTasks = addAcademicTask(
      acadContext.academicTasks,
      newAcademicTaskTitle,
      "",
      "Upcoming"
    );
    setNewAcademicTaskTitle("");
    onUpdateAcademicContext({
      ...acadContext,
      academicTasks: updatedTasks,
    });
    onNotify("Added ongoing academic coursework task to tracker.");
  }

  function handleSwitchAcademicStage(stageId: string) {
    const preset = ACADEMIC_STAGE_PRESETS.find((p) => p.id === stageId);
    if (!preset) return;
    const newAcad = getAcademicContextForStage(preset.stageName, weeklyHours);
    onUpdateAcademicContext(newAcad, preset.stageName);
    onNotify(
      `Academic dashboard updated to ${preset.stageName} (${newAcad.currentTerm}).`
    );
  }

  return (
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
              {weeklyHours}h Total
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="h-2.5 w-full rounded-full bg-zinc-800 overflow-hidden flex">
              <div
                style={{
                  width: `${Math.round(
                    (acadContext.syllabusHours / Math.max(1, weeklyHours)) * 100
                  )}%`,
                }}
                className="bg-indigo-500"
                title="Syllabus & Exams"
              />
              <div
                style={{
                  width: `${Math.round(
                    (acadContext.skillsHours / Math.max(1, weeklyHours)) * 100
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
  );
}
