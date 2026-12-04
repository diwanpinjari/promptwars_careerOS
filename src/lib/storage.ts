import { z } from "zod";
import { PersonaId, PersonaProfile, WorkspaceTab } from "../types/career";
import { PERSONA_SEED_DATA } from "../state/personas";

export const LEGACY_STORAGE_KEY_V2 = "careeros_app_state_v2";
export const STORAGE_KEY_V3 = "careeros_app_state_v3";

export interface CareerOSStoreState {
  schemaVersion: 3;
  activePersonaId: PersonaId;
  activeTab: WorkspaceTab;
  personas: {
    diwan: PersonaProfile;
    aarav: PersonaProfile;
    sneha: PersonaProfile;
    custom?: PersonaProfile;
  };
}

const WorkspaceTabSchema = z.enum([
  "dashboard",
  "explorer",
  "roadmap",
  "projects",
  "opportunities",
  "identity",
  "copilot",
]);

const PersonaIdSchema = z.enum(["diwan", "aarav", "sneha", "custom"]);

const SlidersSchema = z.object({
  coding: z.number().min(0).max(100),
  building: z.number().min(0).max(100),
  communication: z.number().min(0).max(100),
  weeklyHours: z.number().min(1).max(60),
});

const SkillMetricSchema = z.object({
  name: z.string(),
  current: z.number().min(0).max(100),
  benchmark: z.number().min(1).max(100),
  category: z.string(),
});

const CareerRecommendationSchema = z.object({
  id: z.string(),
  title: z.string(),
  matchPercentage: z.number(),
  rationale: z.string(),
  whyRecommended: z.string().optional(),
  demandIndex: z.string(),
  salaryBand: z.string().optional(),
  academicPrerequisite: z.string().optional(),
  proofOfWorkBar: z.string().optional(),
  academicAlignment: z.array(z.string()).optional(),
  recommendedStreamOrDegree: z.string().optional(),
  dayInLife: z.string().optional(),
  coreSkillsToLearn: z.array(z.string()).optional(),
  nextMilestone: z.string(),
  branches: z.array(z.string()),
  recommendedResources: z
    .array(
      z.object({
        title: z.string(),
        provider: z.string(),
        type: z.string(),
        url: z.string(),
      })
    )
    .optional(),
});

const MilestoneSchema = z.object({
  id: z.string(),
  phase: z.string(),
  title: z.string(),
  description: z.string(),
  targetDeadline: z.string(),
  status: z.string(),
});

const CurriculumSchema = z.object({
  day: z.number(),
  topic: z.string(),
  resourceTitle: z.string(),
  resourceType: z.string(),
  resourceUrl: z.string().optional(),
  drill: z.string(),
  completed: z.boolean().optional(),
});

const ProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  level: z.string(),
  summary: z.string(),
  techStack: z.array(z.string()),
  repoStructure: z.string(),
  sampleReadme: z.string(),
  goodFirstIssues: z.array(z.string()),
  showcaseTags: z.array(z.string()),
  started: z.boolean().optional(),
  shipChecklist: z
    .object({
      publicRepo: z.boolean(),
      noSecrets: z.boolean(),
      liveDemo: z.boolean(),
      readmeReady: z.boolean(),
    })
    .optional(),
});

const OpportunitySchema = z.object({
  id: z.string(),
  title: z.string(),
  organizer: z.string(),
  category: z.string(),
  targetStage: z.string().optional(),
  daysLeft: z.number(),
  prizeOrStipend: z.string(),
  matchScore: z.number(),
  eligibilityReason: z.string(),
  skillsSharpened: z.array(z.string()),
  bookmarked: z.boolean().optional(),
  addedToActionPlan: z.boolean().optional(),
});

const ApplicationSchema = z.object({
  id: z.string(),
  company: z.string(),
  role: z.string(),
  location: z.string(),
  compensation: z.string(),
  column: z.string(),
  appliedDate: z.string(),
  matchScore: z.number(),
});

const ResumeScanSchema = z.object({
  atsScore: z.number(),
  summary: z.string(),
  missingKeywords: z.array(z.string()),
  xyzRewrites: z.array(
    z.object({
      original: z.string(),
      improved: z.string(),
    })
  ),
  source: z.string().optional(),
});

const WeeklyTaskSchema = z.object({
  id: z.string(),
  text: z.string(),
  targetTab: z.string(),
  done: z.boolean(),
});

const MessageSchema = z.object({
  id: z.string(),
  role: z.string(),
  text: z.string(),
  timestamp: z.string(),
  source: z.string().optional(),
});

export const PersonaBasicSchema = z
  .object({
    id: PersonaIdSchema,
    name: z.string(),
    shortLabel: z.string(),
    stage: z.string(),
    headline: z.string(),
    avatarUrl: z.string(),
    goalSummary: z.string(),
    sliders: SlidersSchema,
    diagnosticCompleted: z.boolean(),
    diagnosticAnswers: z.record(z.string(), z.string()),
    recommendations: z.array(CareerRecommendationSchema).min(1),
    selectedCareerId: z.string(),
    selectedBranch: z.string(),
    milestones: z.array(MilestoneSchema),
    skills: z.array(SkillMetricSchema),
    curriculum: z.array(CurriculumSchema),
    dailyChallenge: z.object({
      id: z.string(),
      topic: z.string(),
      question: z.string(),
      options: z.array(z.string()),
      correctIndex: z.number(),
      explanation: z.string(),
      answeredIndex: z.number().nullable(),
    }),
    projects: z.array(ProjectSchema),
    opportunities: z.array(OpportunitySchema),
    applications: z.array(ApplicationSchema),
    resumeText: z.string(),
    resumeScan: ResumeScanSchema.nullable(),
    weeklyBriefing: z.array(z.string()),
    weeklyTasks: z.array(WeeklyTaskSchema),
    copilotMessages: z.array(MessageSchema),
  })
  .passthrough();

const StoredEnvelopeSchema = z
  .object({
    schemaVersion: z.number().optional(),
    activePersonaId: PersonaIdSchema,
    activeTab: WorkspaceTabSchema.optional().default("dashboard"),
    personas: z
      .object({
        diwan: PersonaBasicSchema.optional(),
        aarav: PersonaBasicSchema.optional(),
        sneha: PersonaBasicSchema.optional(),
        custom: PersonaBasicSchema.optional(),
      })
      .passthrough(),
  })
  .passthrough();

export function createInitialStoreState(): CareerOSStoreState {
  return {
    schemaVersion: 3,
    activePersonaId: "diwan",
    activeTab: "dashboard",
    personas: structuredClone(PERSONA_SEED_DATA),
  };
}

function hydrateValidatedStore(rawJson: unknown): CareerOSStoreState | null {
  const parsed = StoredEnvelopeSchema.safeParse(rawJson);
  if (!parsed.success) return null;

  const seed = createInitialStoreState();
  const data = parsed.data;
  const customPersona = data.personas.custom as PersonaProfile | undefined;

  const validActiveId: PersonaId =
    data.activePersonaId === "custom" && customPersona
      ? "custom"
      : data.activePersonaId in PERSONA_SEED_DATA
        ? data.activePersonaId
        : "diwan";

  return {
    schemaVersion: 3,
    activePersonaId: validActiveId,
    activeTab: data.activeTab ?? "dashboard",
    personas: {
      diwan:
        (data.personas.diwan as PersonaProfile | undefined) ??
        seed.personas.diwan,
      aarav:
        (data.personas.aarav as PersonaProfile | undefined) ??
        seed.personas.aarav,
      sneha:
        (data.personas.sneha as PersonaProfile | undefined) ??
        seed.personas.sneha,
      ...(customPersona ? { custom: customPersona } : {}),
    },
  };
}

/**
 * Loads store from `careeros_app_state_v3` or transparently migrates legacy `careeros_app_state_v2`.
 * Validates payloads with Zod and recovers gracefully without throwing on corrupt JSON.
 */
export function loadStoreState(): CareerOSStoreState {
  try {
    const rawV3 = window.localStorage.getItem(STORAGE_KEY_V3);
    if (rawV3) {
      const parsedV3 = hydrateValidatedStore(JSON.parse(rawV3));
      if (parsedV3) return parsedV3;
    }

    const rawV2 = window.localStorage.getItem(LEGACY_STORAGE_KEY_V2);
    if (rawV2) {
      const migrated = hydrateValidatedStore(JSON.parse(rawV2));
      if (migrated) {
        saveStoreState(migrated);
        return migrated;
      }
    }

    return createInitialStoreState();
  } catch {
    return createInitialStoreState();
  }
}

export function saveStoreState(state: CareerOSStoreState): void {
  const payload: CareerOSStoreState = {
    ...state,
    schemaVersion: 3,
  };
  try {
    const serialized = JSON.stringify(payload);
    window.localStorage.setItem(STORAGE_KEY_V3, serialized);
    window.localStorage.setItem(LEGACY_STORAGE_KEY_V2, serialized);
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function clearStoreState(): CareerOSStoreState {
  try {
    window.localStorage.removeItem(STORAGE_KEY_V3);
    window.localStorage.removeItem(LEGACY_STORAGE_KEY_V2);
  } catch {
    // Ignore
  }
  return createInitialStoreState();
}
