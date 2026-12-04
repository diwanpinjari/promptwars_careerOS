import {
  CareerRecommendation,
  MilestoneStatus,
  PersonaProfile,
  SimulatorSliders,
} from "../../types/career";
import {
  READINESS_WEIGHTS,
  SIMULATOR_WEIGHTS,
} from "../../config/careerConfig";
import { enrichCareerRecommendation } from "./diagnostic";

export function cycleMilestoneStatus(
  current: MilestoneStatus
): MilestoneStatus {
  if (current === "Not Started") return "In Progress";
  if (current === "In Progress") return "Completed";
  return "Not Started";
}

/**
 * Computes a student's overall Career Readiness Score (0–100) from live state.
 * Returns `0` when no roadmap, skill, project, checklist, or assessment activity exists yet.
 * Weights are centralized in `READINESS_WEIGHTS` (`src/config/careerConfig.ts`).
 */
export function calculateReadinessScore(persona: PersonaProfile): number {
  const totalMilestones = persona.milestones.length || 1;
  const milestonePoints = persona.milestones.reduce((acc, m) => {
    if (m.status === "Completed") return acc + 1;
    if (m.status === "In Progress") {
      return acc + READINESS_WEIGHTS.milestoneInProgressFactor;
    }
    return acc;
  }, 0);
  const milestoneRatio = milestonePoints / totalMilestones;

  const totalSkills = persona.skills.length || 1;
  const skillRatio =
    persona.skills.reduce(
      (acc, s) => acc + Math.min(1, s.current / Math.max(1, s.benchmark)),
      0
    ) / totalSkills;

  const curriculumDone =
    persona.curriculum.filter((d) => d.completed).length /
    Math.max(1, persona.curriculum.length);

  const projectsStarted =
    persona.projects.filter((p) => p.started).length /
    Math.max(1, persona.projects.length);

  const checklistChecks = persona.projects.reduce((acc, p) => {
    const c = p.shipChecklist;
    if (!c) return acc;
    return (
      acc +
      (c.publicRepo ? 1 : 0) +
      (c.noSecrets ? 1 : 0) +
      (c.liveDemo ? 1 : 0) +
      (c.readmeReady ? 1 : 0)
    );
  }, 0);
  const checklistBonus = Math.min(
    READINESS_WEIGHTS.shipChecklistMax,
    checklistChecks * READINESS_WEIGHTS.shipChecklistPerCheck
  );

  const weeklyTasksDone = persona.weeklyTasks.filter((t) => t.done).length;
  const taskBonus = Math.min(
    READINESS_WEIGHTS.weeklyTasksMax,
    weeklyTasksDone * READINESS_WEIGHTS.weeklyTaskPerItem
  );

  const dailyBonus =
    persona.dailyChallenge.answeredIndex === persona.dailyChallenge.correctIndex
      ? READINESS_WEIGHTS.dailyChallengeCorrect
      : persona.dailyChallenge.answeredIndex !== null
        ? READINESS_WEIGHTS.dailyChallengeAttempted
        : 0;

  const atsBonus = persona.resumeScan
    ? (persona.resumeScan.atsScore / 100) * READINESS_WEIGHTS.atsResumeMax
    : 0;

  const weighted =
    milestoneRatio * READINESS_WEIGHTS.milestonesMax +
    skillRatio * READINESS_WEIGHTS.skillsMax +
    curriculumDone * READINESS_WEIGHTS.curriculumMax +
    projectsStarted * READINESS_WEIGHTS.projectsStartedMax +
    checklistBonus +
    taskBonus +
    atsBonus +
    dailyBonus;

  const hasAnyActivity =
    milestonePoints > 0 ||
    persona.skills.some((s) => s.current > 0) ||
    persona.curriculum.some((d) => d.completed) ||
    persona.projects.some((p) => p.started) ||
    weeklyTasksDone > 0 ||
    persona.dailyChallenge.answeredIndex !== null ||
    persona.resumeScan !== null;

  if (!hasAnyActivity) {
    return 0;
  }

  return Math.max(1, Math.min(100, Math.round(weighted)));
}

/**
 * Dynamically re-ranks the student's 3 target career tracks and generates a tailored 4-week study plan
 * based on slider inputs (`coding`, `building`, `communication`, `weeklyHours`).
 */
export function simulateCareerMatches(
  sliders: SimulatorSliders,
  stage: string,
  baseRecommendations: CareerRecommendation[]
): {
  recommendations: CareerRecommendation[];
  fourWeekPlan: string[];
} {
  const { coding, building, communication, weeklyHours } = sliders;
  const paceLabel =
    weeklyHours >= SIMULATOR_WEIGHTS.acceleratedHoursThreshold
      ? "Accelerated Sprint"
      : weeklyHours >= SIMULATOR_WEIGHTS.steadyHoursThreshold
        ? "Steady Builder"
        : "Focused Micro-Steps";
  const hoursBonus = Math.min(
    SIMULATOR_WEIGHTS.weeklyHoursMaxBonus,
    weeklyHours * SIMULATOR_WEIGHTS.weeklyHoursFactor
  );

  const templates: Array<{
    id: string;
    title: string;
    score: number;
    why: string;
    demand: string;
    milestone: string;
    branches: string[];
  }> = [
    {
      id: "sim-fullstack-ai",
      title: "Full-Stack AI Product Engineer",
      score: Math.round(
        52 + building * 0.24 + coding * 0.16 + communication * 0.08 + hoursBonus
      ),
      why: `Recommended for your ${stage} stage because your Building (${building}%) and Coding (${coding}%) scores align with shipping interactive web apps at ${weeklyHours} hrs/week (${paceLabel}).`,
      demand: "+42% Demand · 2026–2030",
      milestone: stage.includes("Class 10")
        ? "Pick Science MPC + CS and build 1 interactive web app this month."
        : "Ship a full-stack TypeScript + API project with a live demo link.",
      branches: ["Frontend & AI UX Systems", "Backend & Distributed APIs"],
    },
    {
      id: "sim-applied-ai",
      title: "Applied AI & Data Systems Engineer",
      score: Math.round(
        50 +
          coding * 0.26 +
          building * 0.14 +
          communication * 0.05 +
          Math.min(8, weeklyHours * 0.25)
      ),
      why: `Driven by your Coding/Problem Solving (${coding}%) and ${weeklyHours} hrs/week capacity—ideal for Python APIs, LLM workflows, and data pipelines.`,
      demand: "+44% Demand · 2026–2030",
      milestone: stage.includes("Class 10")
        ? "Master Python loops/functions and complete 1 data analysis mini-project."
        : "Build an evaluation-backed Gemini structured-output pipeline.",
      branches: ["RAG & Agent Workflows", "MLOps & Model Serving"],
    },
    {
      id: "sim-product-design",
      title: "Product Engineer & AI UX Designer",
      score: Math.round(
        48 +
          communication * 0.26 +
          building * 0.18 +
          coding * 0.04 +
          Math.min(6, weeklyHours * 0.2)
      ),
      why: `Your Communication & Design score (${communication}%) paired with hands-on Building (${building}%) fits user-facing AI products and rapid prototyping.`,
      demand: "+33% Demand · 2026–2030",
      milestone: stage.includes("Class 10")
        ? "Build a 3-screen clickable prototype and learn basic HTML/CSS."
        : "Publish 2 interactive UI case studies with real user feedback notes.",
      branches: ["Design Systems & Frontend", "AI Product Strategy"],
    },
  ];

  // Merge titles/branches if user already has custom AI-generated paths
  const ranked = templates
    .map((t, i) => {
      const existing = baseRecommendations[i];
      const clamped = Math.max(
        SIMULATOR_WEIGHTS.minMatchPercent,
        Math.min(SIMULATOR_WEIGHTS.maxMatchPercent, t.score)
      );
      return enrichCareerRecommendation(
        {
          id: existing?.id ?? t.id,
          title: existing?.title ?? t.title,
          matchPercentage: clamped,
          rationale: existing?.rationale ?? t.why,
          whyRecommended: t.why,
          demandIndex: existing?.demandIndex ?? t.demand,
          salaryBand: existing?.salaryBand,
          recommendedStreamOrDegree: existing?.recommendedStreamOrDegree,
          dayInLife: existing?.dayInLife,
          coreSkillsToLearn: existing?.coreSkillsToLearn,
          nextMilestone: existing?.nextMilestone ?? t.milestone,
          branches: existing?.branches ?? t.branches,
        },
        stage
      );
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage);

  const hoursPerSession = Math.max(1, Math.round(weeklyHours / 4));
  const fourWeekPlan = [
    `Week 1 (${weeklyHours}h): Lock core fundamentals (${coding < 60 ? "daily logic & syntax drills" : "API & architecture patterns"}) in ${hoursPerSession}h blocks.`,
    `Week 2 (${weeklyHours}h): Build v1 of a portfolio project (${building < 60 ? "follow starter blueprint" : "ship live demo + GitHub README"}).`,
    `Week 3 (${weeklyHours}h): Close your lowest skill gap and practice explaining your project clearly (${communication}% communication focus).`,
    `Week 4 (${weeklyHours}h): Polish 2 resume XYZ bullets, run 1 flash mock interview, and apply to 1 matched opportunity.`,
  ];

  return { recommendations: ranked, fourWeekPlan };
}
