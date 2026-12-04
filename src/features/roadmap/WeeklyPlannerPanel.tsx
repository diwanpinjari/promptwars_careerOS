import { Calendar, CheckCircle2, Circle, Flame, RefreshCw } from "lucide-react";
import { PersonaProfile, StudyBlock, WeekdayKey } from "../../types/career";
import {
  buildIcsCalendar,
  buildWeeklySchedule,
  logStudyStreakToday,
} from "../../state/careerDatasets";

interface WeeklyPlannerPanelProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNotify: (message: string) => void;
}

const WEEKDAY_ORDER: WeekdayKey[] = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

export function WeeklyPlannerPanel({
  persona,
  onUpdatePersona,
  onNotify,
}: WeeklyPlannerPanelProps) {
  const lowestSkill = [...persona.skills].sort(
    (a, b) => a.current / a.benchmark - b.current / b.benchmark
  )[0];

  const schedule: StudyBlock[] =
    persona.studySchedule && persona.studySchedule.length === 7
      ? persona.studySchedule
      : buildWeeklySchedule(
          persona.sliders.weeklyHours,
          persona.selectedBranch,
          lowestSkill?.name ?? "Core Practice"
        );

  const streak = persona.studyStreak ?? {
    count: 2,
    lastLoggedDate: null,
    loggedDays: ["Mon", "Tue"],
  };

  const totalScheduledHours =
    Math.round(schedule.reduce((acc, b) => acc + b.hours, 0) * 10) / 10;
  const completedBlocks = schedule.filter((b) => b.completed).length;

  function ensureScheduleAndUpdate(
    mapper: (current: StudyBlock[]) => StudyBlock[]
  ) {
    onUpdatePersona((prev) => {
      const current =
        prev.studySchedule && prev.studySchedule.length === 7
          ? prev.studySchedule
          : schedule;
      return {
        ...prev,
        studySchedule: mapper(current),
      };
    });
  }

  function handleAutoBalance() {
    const fresh = buildWeeklySchedule(
      persona.sliders.weeklyHours,
      persona.selectedBranch,
      lowestSkill?.name ?? "Core Practice"
    );
    onUpdatePersona((prev) => ({
      ...prev,
      studySchedule: fresh,
    }));
    onNotify(
      `Balanced Mon–Sun study blocks to match ${persona.sliders.weeklyHours} hrs/week.`
    );
  }

  function handleLogStreak() {
    const result = logStudyStreakToday(persona.studyStreak);
    if (result.alreadyLoggedToday) {
      onNotify(
        `Today's study check-in is already logged (${result.streak.count}-day streak).`
      );
      return;
    }
    onUpdatePersona((prev) => ({
      ...prev,
      studyStreak: result.streak,
    }));
    onNotify(
      `Logged today's session — ${result.streak.count}-day study streak!`
    );
  }

  function handleExportIcs() {
    const icsContent = buildIcsCalendar(
      schedule,
      persona.opportunities,
      persona.name
    );
    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `careeros-${persona.name.toLowerCase().replace(/\s+/g, "-")}-plan.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify(
      "Downloaded .ics calendar file with your weekly study blocks and urgent deadlines."
    );
  }

  return (
    <div className="space-y-6">
      {/* Learning Streak & Consistency Tracker */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
            <Flame className="w-4 h-4" aria-hidden="true" />
            <span>Learning Consistency &amp; Daily Streak</span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold font-mono tabular-nums text-zinc-50">
              {streak.count} Days
            </span>
            <span className="text-xs text-zinc-400 font-mono tabular-nums">
              {completedBlocks}/7 blocks checked off this week
            </span>
          </div>
          <p className="text-xs text-zinc-400">
            Log daily study check-ins to track consistency alongside your{" "}
            {persona.sliders.weeklyHours} hrs/week pace.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div
            className="flex items-center gap-1.5"
            aria-label="Weekly streak days"
          >
            {WEEKDAY_ORDER.map((day) => {
              const active = streak.loggedDays.includes(day);
              return (
                <div
                  key={day}
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center text-xs font-mono ${
                    active
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300 font-semibold"
                      : "border-zinc-800 bg-zinc-950 text-zinc-400"
                  }`}
                >
                  {day.slice(0, 2)}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleLogStreak}
            className="min-h-[44px] px-4 py-2.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-zinc-950 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            Log Today&apos;s Study Session
          </button>
        </div>
      </section>

      {/* Editable Mon-Sun Time-Blocker + .ics Export */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h2 className="text-lg font-semibold text-zinc-100">
              Monday–Sunday Weekly Time-Blocker
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Allocated:{" "}
              <span className="font-mono text-indigo-300 font-semibold tabular-nums">
                {totalScheduledHours}h
              </span>{" "}
              / {persona.sliders.weeklyHours}h weekly budget · Edit any
              day&apos;s slot or export directly to Google/Apple Calendar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleAutoBalance}
              className="min-h-[40px] px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Auto-Balance to {persona.sliders.weeklyHours}h</span>
            </button>

            <button
              type="button"
              onClick={handleExportIcs}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export .ics Calendar</span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-zinc-800/80">
          {schedule.map((block) => (
            <div
              key={block.day}
              className="py-3.5 flex flex-col md:flex-row md:items-center gap-3"
            >
              <div className="flex items-center gap-3 md:w-44 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    ensureScheduleAndUpdate((curr) =>
                      curr.map((b) =>
                        b.day === block.day
                          ? { ...b, completed: !b.completed }
                          : b
                      )
                    )
                  }
                  aria-label={`Mark ${block.day} study block ${block.completed ? "incomplete" : "complete"}`}
                  className={`min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded cursor-pointer ${
                    block.completed
                      ? "text-emerald-400"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {block.completed ? (
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Circle className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
                <span className="font-mono text-xs font-semibold text-indigo-300 w-9">
                  {block.day}
                </span>
                <input
                  type="text"
                  value={block.timeSlot}
                  onChange={(e) =>
                    ensureScheduleAndUpdate((curr) =>
                      curr.map((b) =>
                        b.day === block.day
                          ? { ...b, timeSlot: e.target.value }
                          : b
                      )
                    )
                  }
                  aria-label={`${block.day} time window`}
                  className="w-28 rounded border border-zinc-800 bg-zinc-950 px-2 py-1.5 text-xs font-mono text-zinc-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <input
                type="text"
                value={block.focus}
                onChange={(e) =>
                  ensureScheduleAndUpdate((curr) =>
                    curr.map((b) =>
                      b.day === block.day ? { ...b, focus: e.target.value } : b
                    )
                  )
                }
                aria-label={`${block.day} study focus`}
                className={`flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs focus:outline-none focus:border-indigo-500 ${
                  block.completed
                    ? "line-through text-zinc-400"
                    : "text-zinc-100"
                }`}
              />

              <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
                <label
                  htmlFor={`hours-${block.day}`}
                  className="text-xs text-zinc-400 md:sr-only"
                >
                  Hours for {block.day}
                </label>
                <select
                  id={`hours-${block.day}`}
                  value={block.hours}
                  onChange={(e) =>
                    ensureScheduleAndUpdate((curr) =>
                      curr.map((b) =>
                        b.day === block.day
                          ? { ...b, hours: Number(e.target.value) }
                          : b
                      )
                    )
                  }
                  className="min-h-[36px] rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs font-mono tabular-nums text-zinc-200 focus:outline-none focus:border-indigo-500"
                >
                  {[0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5].map((h) => (
                    <option key={h} value={h}>
                      {h}h
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
