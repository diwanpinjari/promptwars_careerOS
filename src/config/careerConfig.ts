import { WorkspaceTab } from "../types/career";

export const SITE_ORIGIN = "https://careeros-1329.ai.studio";

/**
 * Centralized scoring weights used by `calculateReadinessScore`.
 * Sum of maximum component points = 100.
 */
export const READINESS_WEIGHTS = {
  /** Weight for completed/in-progress 4-phase roadmap milestones. */
  milestonesMax: 30,
  /** Fractional credit awarded when a milestone is "In Progress". */
  milestoneInProgressFactor: 0.45,
  /** Weight for Skill Gap Matrix progress relative to target benchmarks. */
  skillsMax: 29,
  /** Weight for 7-day micro-curriculum completion ratio. */
  curriculumMax: 6,
  /** Weight for activated portfolio project blueprints. */
  projectsStartedMax: 6,
  /** Bonus weight from project 4-step ship checklist items. */
  shipChecklistMax: 5,
  shipChecklistPerCheck: 1.25,
  /** Bonus weight from weekly action checklist tasks. */
  weeklyTasksMax: 4,
  weeklyTaskPerItem: 1.5,
  /** Weight from ATS resume scan score (0-100 scaled to 0-14). */
  atsResumeMax: 14,
  /** Bonus from answering the Daily Skill Check. */
  dailyChallengeCorrect: 5,
  dailyChallengeAttempted: 2,
} as const;

/**
 * Thresholds and weights used by `computeOpportunitySkillGap` and countdown UI.
 */
export const OPPORTUNITY_MATCH_CONFIG = {
  /** Minimum skill percentage treated as "Strong Match" for an opportunity requirement. */
  strongSkillThreshold: 55,
  /** Default fallback ratio when an opportunity lists zero required skills. */
  emptySkillDefaultRatio: 0.7,
  /** Blend between static curated matchScore and dynamic skill overlap ratio. */
  baseScoreWeight: 0.55,
  skillRatioWeight: 0.45,
  /** Clamped output range for opportunity match percentage. */
  minPercent: 45,
  maxPercent: 98,
  /** Days threshold considered "Closing Soon / Urgent". */
  urgencyDaysThreshold: 5,
  nextMoveUrgentWindowDays: 7,
} as const;

/**
 * Simulator slider weights used by `simulateCareerMatches` to rank the 3 core tracks.
 */
export const SIMULATOR_WEIGHTS = {
  weeklyHoursMaxBonus: 8,
  weeklyHoursFactor: 0.25,
  minMatchPercent: 68,
  maxMatchPercent: 98,
  acceleratedHoursThreshold: 18,
  steadyHoursThreshold: 10,
} as const;

export const DEFAULT_CUSTOM_BENCHMARKS = {
  primarySkill: 80,
  problemSolving: 78,
  backendBasics: 75,
  gitShipping: 75,
  communicationResume: 80,
} as const;

export const ROUTE_TO_TAB: Record<string, WorkspaceTab> = {
  "/dashboard": "dashboard",
  "/streams": "explorer",
  "/roadmap": "roadmap",
  "/projects": "projects",
  "/opportunities": "opportunities",
  "/identity": "identity",
  "/copilot": "copilot",
};

export const TAB_TO_ROUTE: Record<WorkspaceTab, string> = {
  dashboard: "/dashboard",
  explorer: "/streams",
  roadmap: "/roadmap",
  projects: "/projects",
  opportunities: "/opportunities",
  identity: "/identity",
  copilot: "/copilot",
};

export interface RouteMetaEntry {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
}

export const ROUTE_META: Record<string, RouteMetaEntry> = {
  "/": {
    title: "CareerOS — Autonomous AI Career Companion for Students",
    description:
      "Career clarity for Indian students from Class 10 to early placements: AI diagnostics, 4-phase roadmaps, portfolio blueprints, opportunity radar, and Nexus Copilot.",
    canonicalPath: "/",
  },
  "/dashboard": {
    title: "Dashboard — CareerOS",
    description:
      "Track ongoing semester coursework, weekly study allocation, Next Best Move, and Career Readiness Score.",
    canonicalPath: "/dashboard",
  },
  "/streams": {
    title: "Streams & Benchmarks — CareerOS",
    description:
      "Compare Class 10–12 streams, B.Tech/BCA branches, entrance exams, and illustrative peer career journeys.",
    canonicalPath: "/streams",
  },
  "/roadmap": {
    title: "Roadmap & Skills — CareerOS",
    description:
      "Follow 4-phase milestones, close skill gaps against industry benchmarks, export study schedules, and run practice drills.",
    canonicalPath: "/roadmap",
  },
  "/projects": {
    title: "Projects & Showcase — CareerOS",
    description:
      "Generate portfolio project blueprints, copy starter READMEs, and verify 4-step GitHub ship checklists.",
    canonicalPath: "/projects",
  },
  "/opportunities": {
    title: "Opportunities — CareerOS",
    description:
      "Filter hackathons, buildathons, open-source programs, and internships matched to your skills and deadlines.",
    canonicalPath: "/opportunities",
  },
  "/identity": {
    title: "Identity & Resume — CareerOS",
    description:
      "Rewrite bullets with Google XYZ coaching, scan ATS readiness, practice mock interviews, and track applications.",
    canonicalPath: "/identity",
  },
  "/copilot": {
    title: "Nexus AI Copilot — CareerOS",
    description:
      "Chat with Nexus, your context-aware AI career mentor calibrated to your academic stage and weekly hours.",
    canonicalPath: "/copilot",
  },
  "/privacy": {
    title: "Privacy Policy & Data Controls — CareerOS",
    description:
      "Learn how CareerOS stores your profile locally in your browser and processes AI requests securely via Gemini.",
    canonicalPath: "/privacy",
  },
  "/portfolio": {
    title: "Public Student Portfolio — CareerOS",
    description:
      "Verified student proof-of-work showcase built in CareerOS with projects, skills, and roadmap milestones.",
    canonicalPath: "/p/student",
  },
  "*": {
    title: "Page Not Found — CareerOS",
    description: "The requested CareerOS page could not be found.",
    canonicalPath: "/",
    robots: "noindex, follow",
  },
};
