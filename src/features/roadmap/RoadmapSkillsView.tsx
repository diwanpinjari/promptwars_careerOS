import { useState } from "react";
import {
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  GitBranch,
  HelpCircle,
  Plus,
} from "lucide-react";
import {
  AiSource,
  MilestoneStatus,
  PersonaProfile,
  RoadmapPhase,
} from "../../types/career";
import {
  cycleMilestoneStatus,
  scoreDailyChallenge,
} from "../../state/careerLogic";
import { getCurriculumResourceUrl } from "../../state/careerDatasets";
import { generateBranchRoadmap } from "../../services/aiService";
import { WeeklyPlannerPanel } from "./WeeklyPlannerPanel";
import { PracticeArenaPanel } from "./PracticeArenaPanel";
import { RealtimeResourcesPanel } from "../../components/RealtimeResourcesPanel";
import { AiStatusBanner } from "../../components/ui/AiStatusBanner";
import { Tabs } from "../../components/ui/Tabs";

interface RoadmapSkillsViewProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNotify: (message: string) => void;
}

const PHASES: RoadmapPhase[] = [
  "Foundations",
  "Intermediate Mastery",
  "Portfolio & Hackathons",
  "Industry Placements",
];

function getStatusTextAndColor(status: MilestoneStatus): string {
  if (status === "Completed") return "text-emerald-400";
  if (status === "In Progress") return "text-amber-400";
  return "text-zinc-300";
}

export function RoadmapSkillsView({
  persona,
  onUpdatePersona,
  onNotify,
}: RoadmapSkillsViewProps) {
  const [subTab, setSubTab] = useState<"roadmap" | "planner" | "arena">(
    "roadmap"
  );
  const [isSwitchingBranch, setIsSwitchingBranch] = useState(false);
  const [branchSource, setBranchSource] = useState<AiSource | null>(null);
  const [branchErrorReason, setBranchErrorReason] = useState<string | null>(
    null
  );
  const [lastAttemptedBranch, setLastAttemptedBranch] = useState<string | null>(
    null
  );
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState("Core");

  const activeCareer =
    persona.recommendations.find((r) => r.id === persona.selectedCareerId) ??
    persona.recommendations[0];
  const branches = activeCareer?.branches ?? [
    persona.selectedBranch,
    "Backend & Distributed Systems",
  ];

  async function handleBranchChange(branch: string, forceRetry = false) {
    if (!forceRetry && branch === persona.selectedBranch) return;
    setLastAttemptedBranch(branch);
    setIsSwitchingBranch(true);
    setBranchErrorReason(null);
    const res = await generateBranchRoadmap(
      activeCareer?.title ?? "Software Engineer",
      persona.stage,
      branch
    );
    setBranchSource(res.source);
    setBranchErrorReason(
      res.source === "fallback"
        ? res.errorReason || "AI service unavailable."
        : null
    );
    onUpdatePersona((prev) => ({
      ...prev,
      selectedBranch: branch,
      milestones: res.data.milestones,
      curriculum: res.data.curriculum,
    }));
    setIsSwitchingBranch(false);
    onNotify(res.notice || `Roadmap updated for ${branch}.`);
  }

  function handleToggleMilestone(id: string) {
    onUpdatePersona((prev) => ({
      ...prev,
      milestones: prev.milestones.map((m) =>
        m.id === id ? { ...m, status: cycleMilestoneStatus(m.status) } : m
      ),
    }));
  }

  function handleToggleCurriculumDay(dayNum: number) {
    onUpdatePersona((prev) => ({
      ...prev,
      curriculum: prev.curriculum.map((d) =>
        d.day === dayNum ? { ...d, completed: !d.completed } : d
      ),
    }));
  }

  function handlePracticeSkill(skillName: string) {
    onUpdatePersona((prev) => ({
      ...prev,
      skills: prev.skills.map((s) =>
        s.name === skillName
          ? { ...s, current: Math.min(100, s.current + 5) }
          : s
      ),
    }));
    onNotify(`Logged practice session for ${skillName} (+5%).`);
  }

  function handleAddSkill(e: React.FormEvent) {
    e.preventDefault();
    const clean = newSkillName.trim();
    if (!clean) return;
    if (
      persona.skills.some((s) => s.name.toLowerCase() === clean.toLowerCase())
    ) {
      onNotify(`${clean} is already tracked in your Skill Matrix.`);
      return;
    }
    onUpdatePersona((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          name: clean,
          current: 25,
          benchmark: 75,
          category: newSkillCategory,
        },
      ],
    }));
    setNewSkillName("");
    onNotify(`Added "${clean}" to your Skill Gap Matrix.`);
  }

  function handleAnswerChallenge(optionIndex: number) {
    const result = scoreDailyChallenge(
      optionIndex,
      persona.dailyChallenge.correctIndex
    );
    onUpdatePersona((prev) => ({
      ...prev,
      dailyChallenge: {
        ...prev.dailyChallenge,
        answeredIndex: optionIndex,
      },
    }));
    onNotify(
      result.isCorrect
        ? "Correct answer! Career Readiness score boosted."
        : "Logged answer — review the explanation below."
    );
  }

  return (
    <div className="space-y-8">
      {/* Header, Sub-Tabs & Branch Switcher */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span>Active Path · {activeCareer?.title}</span>
              {branchSource && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-zinc-300">
                    Source:{" "}
                    {branchSource === "gemini"
                      ? "Live Gemini"
                      : "Built-in Fallback"}
                  </span>
                </>
              )}
            </div>
            <h1 className="text-2xl font-bold text-zinc-50">
              Roadmap, Study Planner &amp; Practice Arena
            </h1>
            <p className="text-sm text-zinc-400">
              Track 4-phase milestones, schedule your Mon–Sun study hours (.ics
              export), and sharpen role skills with timed drills.
            </p>
          </div>

          <Tabs
            ariaLabel="Roadmap sections"
            activeId={subTab}
            onChange={setSubTab}
            items={[
              { id: "roadmap", label: "Roadmap & Matrix" },
              { id: "planner", label: "Planner & Streak" },
              { id: "arena", label: "Practice Arena" },
            ]}
          />
        </div>

        {subTab === "roadmap" && (
          <div className="pt-4 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-zinc-400">
              Click any milestone status to cycle Not Started, In Progress, and
              Completed, or switch focus branches:
            </span>
            <div className="flex flex-wrap items-center gap-2 bg-zinc-950 p-1 rounded-lg border border-zinc-800">
              <span className="px-2.5 text-xs text-zinc-400 inline-flex items-center gap-1.5">
                <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                Branch:
              </span>
              {branches.map((branch) => {
                const active = branch === persona.selectedBranch;
                return (
                  <button
                    key={branch}
                    type="button"
                    aria-pressed={active}
                    disabled={isSwitchingBranch}
                    onClick={() => handleBranchChange(branch)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? "bg-indigo-600 text-white"
                        : "text-zinc-300 hover:text-white hover:bg-zinc-800"
                    }`}
                  >
                    {branch}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {subTab === "planner" && (
        <WeeklyPlannerPanel
          persona={persona}
          onUpdatePersona={onUpdatePersona}
          onNotify={onNotify}
        />
      )}

      {subTab === "arena" && (
        <PracticeArenaPanel
          persona={persona}
          onUpdatePersona={onUpdatePersona}
          onNotify={onNotify}
        />
      )}

      {subTab === "roadmap" && (
        <>
          <AiStatusBanner
            loading={isSwitchingBranch}
            source={branchSource}
            errorReason={branchErrorReason}
            onRetry={
              lastAttemptedBranch
                ? () => handleBranchChange(lastAttemptedBranch, true)
                : undefined
            }
          />
          {/* Block 2: 4-Phase Interactive Timeline */}
          <section
            aria-busy={isSwitchingBranch}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 cv-auto"
          >
            {PHASES.map((phase, phaseIndex) => {
              const items = persona.milestones.filter((m) => m.phase === phase);
              const doneCount = items.filter(
                (m) => m.status === "Completed"
              ).length;

              return (
                <div
                  key={phase}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <div>
                      <div className="text-xs font-mono text-zinc-400">
                        Phase 0{phaseIndex + 1}
                      </div>
                      <h2 className="text-base font-semibold text-zinc-100">
                        {phase}
                      </h2>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 tabular-nums">
                      {doneCount}/{items.length}
                    </span>
                  </div>

                  <div className="divide-y divide-zinc-800/80">
                    {items.map((milestone) => (
                      <div
                        key={milestone.id}
                        className="py-3 first:pt-0 last:pb-0 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium text-zinc-100 leading-snug">
                            {milestone.title}
                          </h3>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {milestone.description}
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs font-mono text-zinc-400 tabular-nums">
                            Target: {milestone.targetDeadline}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleMilestone(milestone.id)}
                            aria-label={`${milestone.status}: cycle status for ${milestone.title}`}
                            className={`min-h-[34px] inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md border border-zinc-800 hover:border-zinc-600 bg-zinc-950/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${getStatusTextAndColor(
                              milestone.status
                            )}`}
                          >
                            {milestone.status === "Completed" ? (
                              <CheckCircle2
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                            ) : milestone.status === "In Progress" ? (
                              <Clock
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                            ) : (
                              <Circle
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                            )}
                            <span>{milestone.status}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>

          {/* Block 3: Skill Gap Matrix + Daily Skill Check */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 cv-auto">
            {/* Skill Gap Matrix */}
            <section className="lg:col-span-7 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-zinc-100">
                    Skill Gap Matrix vs. Industry Benchmark
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Solid bar shows your current readiness; vertical marker
                    shows hiring benchmark. Log +5% as you practice or add a
                    skill below.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {persona.skills.map((skill) => {
                  const gap = Math.max(0, skill.benchmark - skill.current);
                  return (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-sm font-medium text-zinc-100">
                            {skill.name}
                          </span>
                          <span className="ml-2 text-xs text-zinc-400">
                            · {skill.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-xs font-mono text-zinc-300 tabular-nums">
                            {skill.current}% / {skill.benchmark}%
                            {gap > 0 ? (
                              <span className="text-amber-400 ml-1.5">
                                (-{gap}%)
                              </span>
                            ) : (
                              <span className="text-emerald-400 ml-1.5">
                                (Ready)
                              </span>
                            )}
                          </span>
                          <button
                            type="button"
                            onClick={() => handlePracticeSkill(skill.name)}
                            aria-label={`5% — log practice for ${skill.name}`}
                            className="min-h-[34px] px-2.5 py-1 rounded-md border border-zinc-800 hover:border-indigo-500 text-xs text-zinc-300 hover:text-white inline-flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                            <span>5%</span>
                          </button>
                        </div>
                      </div>

                      <div className="relative h-2.5 rounded-full bg-zinc-950 border border-zinc-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            skill.current >= skill.benchmark
                              ? "bg-emerald-500"
                              : "bg-indigo-500"
                          }`}
                          style={{ width: `${Math.min(100, skill.current)}%` }}
                        />
                        <div
                          className="absolute top-0 bottom-0 w-0.5 bg-zinc-200/90"
                          style={{ left: `${Math.min(100, skill.benchmark)}%` }}
                          title={`Benchmark: ${skill.benchmark}%`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleAddSkill}
                className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
              >
                <label htmlFor="new-skill-input" className="sr-only">
                  Track another skill
                </label>
                <input
                  id="new-skill-input"
                  type="text"
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="Track another skill (e.g., SQL, Figma, Docker)..."
                  className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
                />
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value)}
                  aria-label="Skill category"
                  className="min-h-[36px] rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-2 text-xs text-zinc-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Core">Core</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="AI / Data">AI / Data</option>
                  <option value="Design">Design</option>
                </select>
                <button
                  type="submit"
                  className="min-h-[36px] px-3.5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-100 inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Skill</span>
                </button>
              </form>
            </section>

            {/* Daily Skill Check */}
            <section className="lg:col-span-5 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-2">
                    <HelpCircle
                      className="w-4 h-4 text-indigo-400"
                      aria-hidden="true"
                    />
                    <h2 className="text-lg font-semibold text-zinc-100">
                      Daily Skill Check
                    </h2>
                  </div>
                  <span className="text-xs text-zinc-400">
                    {persona.dailyChallenge.topic}
                  </span>
                </div>

                <p className="text-sm text-zinc-100 leading-relaxed font-medium">
                  {persona.dailyChallenge.question}
                </p>

                <div className="space-y-2">
                  {persona.dailyChallenge.options.map((opt, idx) => {
                    const answered =
                      persona.dailyChallenge.answeredIndex !== null;
                    const isSelected =
                      persona.dailyChallenge.answeredIndex === idx;
                    const isCorrect =
                      idx === persona.dailyChallenge.correctIndex;

                    let style =
                      "border-zinc-800 bg-zinc-950/60 text-zinc-300 hover:border-zinc-600";
                    if (answered) {
                      if (isCorrect) {
                        style =
                          "border-emerald-500/70 bg-emerald-500/15 text-emerald-200";
                      } else if (isSelected) {
                        style =
                          "border-rose-500/70 bg-rose-500/15 text-rose-200";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAnswerChallenge(idx)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs leading-relaxed transition-colors cursor-pointer ${style}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {persona.dailyChallenge.answeredIndex !== null && (
                <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-3.5 text-xs text-zinc-300 leading-relaxed">
                  <span className="font-semibold text-zinc-100">
                    Explanation:{" "}
                  </span>
                  {persona.dailyChallenge.explanation}
                </div>
              )}
            </section>
          </div>

          {/* 7-Day Micro-Curriculum */}
          <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-4 cv-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-4">
              <div>
                <h2 className="text-lg font-semibold text-zinc-100">
                  7-Day Micro-Curriculum ({persona.selectedBranch})
                </h2>
                <p className="text-xs text-zinc-400">
                  Curated free documentation, videos, and hands-on drills.
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-400 tabular-nums">
                {persona.curriculum.filter((d) => d.completed).length}/
                {persona.curriculum.length} Days Completed
              </span>
            </div>

            <div className="divide-y divide-zinc-800/80">
              {persona.curriculum.map((day) => (
                <div
                  key={day.day}
                  className="py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => handleToggleCurriculumDay(day.day)}
                      aria-label={`Mark Day ${day.day} ${day.completed ? "incomplete" : "complete"}`}
                      className={`mt-0.5 shrink-0 cursor-pointer ${
                        day.completed
                          ? "text-emerald-400"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {day.completed ? (
                        <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Circle className="w-5 h-5" aria-hidden="true" />
                      )}
                    </button>
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono text-indigo-300">
                          Day 0{day.day}
                        </span>
                        <span className="text-sm font-medium text-zinc-100">
                          {day.topic}
                        </span>
                        <span className="text-xs text-zinc-400">
                          · {day.resourceType} ·{" "}
                          <a
                            href={
                              day.resourceUrl ||
                              getCurriculumResourceUrl(
                                day.topic,
                                day.resourceTitle
                              )
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${day.resourceTitle} (opens in new tab)`}
                            className="text-indigo-300 hover:text-indigo-200 underline underline-offset-2 inline-flex items-center gap-1"
                          >
                            <span>{day.resourceTitle}</span>
                            <ExternalLink
                              className="w-3 h-3 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400">
                        Drill: {day.drill}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleCurriculumDay(day.day)}
                    className="min-h-[36px] px-3 py-1.5 rounded-md border border-zinc-800 hover:border-zinc-600 text-xs font-medium text-zinc-200 self-start md:self-center whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {day.completed ? "Completed" : "Mark Done"}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Real-Time Courses, Certifications & Resource Finder */}
          <RealtimeResourcesPanel
            persona={persona}
            focusType="Courses, Certifications & Skill-Gap Prep"
            targetTabForPlan="roadmap"
            onUpdatePersona={onUpdatePersona}
            onNotify={onNotify}
          />
        </>
      )}
    </div>
  );
}
