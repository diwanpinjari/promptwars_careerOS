import { z } from "zod";
import {
  BulletCoachResult,
  CareerRecommendation,
  EligibilityAnalysis,
  InterviewTurn,
  MicroCurriculumDay,
  PersonaProfile,
  ProjectBlueprint,
  RealtimeResourcesPayload,
  ResumeScanResult,
  RoadmapMilestone,
  RoadmapPhase,
  SimulatorSliders,
} from "../types/career";
import {
  buildStudentContextSummary,
  enrichCareerRecommendation,
  scoreSingleResumeBulletLocal,
} from "../state/careerLogic";
import {
  getCuratedResourcesForContext,
  parseGroundedResourcesPayload,
} from "../state/careerDatasets";
import {
  BulletCoachResponseSchema,
  CopilotResponseSchema,
  DiagnoseResponseSchema,
  EligibilityResponseSchema,
  MockInterviewResponseSchema,
  ProjectBlueprintResponseSchema,
  ResourcesResponseSchema,
  ResumeScanResponseSchema,
  RoadmapResponseSchema,
} from "./aiSchemas";
import {
  getFallbackCareerRecommendations,
  getFallbackCopilotReply,
  getFallbackEligibilityAnalysis,
  getFallbackMockInterviewTurn,
  getFallbackProjectBlueprint,
  getFallbackResumeScan,
  getFallbackRoadmap,
} from "./aiFallbacks";

export const DEFAULT_AI_TIMEOUT_MS = 30_000;
export const AI_WARMING_NOTICE =
  "Nexus is warming up… first response can take ~10s";

export interface ServiceResult<T> {
  data: T;
  source: "gemini" | "fallback";
  notice?: string;
  errorReason?: string;
}

class NonRetryableHttpError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "NonRetryableHttpError";
    this.status = status;
  }
}

function formatErrorReason(err: unknown): string {
  if (err instanceof Error) {
    if (err.name === "AbortError" || err.name === "TimeoutError") {
      return "Request timed out after 30s — AI backend may still be warming up.";
    }
    return err.message;
  }
  return "Network or upstream Gemini service unavailable.";
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      cleanup();
      reject(new DOMException("Aborted", "AbortError"));
    };
    const cleanup = () => {
      signal?.removeEventListener("abort", onAbort);
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

let warmedUp = false;

/**
 * Non-blocking warm-up ping on app mount to reduce cold-start latency on first AI call.
 */
export function warmUpAiBackend(): void {
  if (warmedUp || typeof fetch !== "function") return;
  warmedUp = true;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  fetch("/api/health", {
    method: "GET",
    signal: controller.signal,
  })
    .catch(() => {
      // Non-blocking warm-up ping ignores transient cold-start errors
    })
    .finally(() => clearTimeout(timer));
}

/**
 * Shared client AI fetch helper:
 * - 30,000ms default timeout via per-attempt AbortController
 * - 1 automatic retry with exponential backoff (1s, 2s) ONLY for timeouts/network/5xx errors
 * - Never retries 4xx validation or rate-limit responses
 * - Validates response JSON with Zod schema
 */
export async function postJson<T>(
  url: string,
  body: unknown,
  schema: z.ZodType<T>,
  options?: {
    timeoutMs?: number;
    maxRetries?: number;
    signal?: AbortSignal;
  }
): Promise<T> {
  const timeoutMs = options?.timeoutMs ?? DEFAULT_AI_TIMEOUT_MS;
  const maxRetries = options?.maxRetries ?? 1;
  const backoffDelays = [1000, 2000];
  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    let timedOut = false;

    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    const onExternalAbort = () => controller.abort();
    if (options?.signal) {
      if (options.signal.aborted) {
        clearTimeout(timeoutId);
        throw new DOMException("Aborted", "AbortError");
      }
      options.signal.addEventListener("abort", onExternalAbort, { once: true });
    }

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errPayload = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        const msg = errPayload.error || `HTTP ${res.status}`;
        if (res.status >= 400 && res.status < 500) {
          throw new NonRetryableHttpError(msg, res.status);
        }
        throw new Error(msg);
      }

      const rawJson = (await res.json()) as {
        fallback?: boolean;
        reason?: string;
      };
      if (rawJson && rawJson.fallback) {
        throw new NonRetryableHttpError(
          rawJson.reason || "Live AI unavailable — using built-in engine.",
          503
        );
      }

      const validated = schema.safeParse(rawJson);
      if (!validated.success) {
        throw new Error("Received unexpected response format from AI server.");
      }

      return validated.data;
    } catch (err) {
      lastError = timedOut
        ? new DOMException("Request timed out after 30s", "TimeoutError")
        : err;

      if (options?.signal?.aborted || timedOut) {
        throw lastError;
      }

      // Never retry 4xx client errors
      if (
        err instanceof NonRetryableHttpError &&
        err.status >= 400 &&
        err.status < 500
      ) {
        throw err;
      }

      // Retry timeouts, network errors, and 5xx fallback responses up to maxRetries
      if (attempt < maxRetries) {
        const delayMs = backoffDelays[attempt] ?? 2000;
        await sleep(delayMs, options?.signal);
        continue;
      }
      throw lastError;
    } finally {
      clearTimeout(timeoutId);
      options?.signal?.removeEventListener("abort", onExternalAbort);
    }
  }

  throw lastError ?? new Error("Request failed");
}

export async function diagnoseCareerPaths(
  stage: string,
  answers: Record<string, string>,
  sliders?: SimulatorSliders,
  signal?: AbortSignal
): Promise<ServiceResult<CareerRecommendation[]>> {
  try {
    const res = await postJson(
      "/api/gemini/diagnose",
      { stage, answers, sliders },
      DiagnoseResponseSchema,
      { signal }
    );
    return {
      data: res.paths.map((p) => enrichCareerRecommendation(p, stage)),
      source: "gemini",
    };
  } catch (err) {
    const errorReason = formatErrorReason(err);
    const fallback = getFallbackCareerRecommendations(stage, answers, sliders);
    return {
      data: fallback.map((p) => enrichCareerRecommendation(p, stage)),
      source: "fallback",
      notice: "Generated via built-in career intelligence.",
      errorReason,
    };
  }
}

export async function generateBranchRoadmap(
  careerTitle: string,
  stage: string,
  branch: string,
  signal?: AbortSignal
): Promise<
  ServiceResult<{
    milestones: RoadmapMilestone[];
    curriculum: MicroCurriculumDay[];
  }>
> {
  try {
    const res = await postJson(
      "/api/gemini/roadmap",
      { careerTitle, stage, branch },
      RoadmapResponseSchema,
      { signal }
    );

    const validPhases: RoadmapPhase[] = [
      "Foundations",
      "Intermediate Mastery",
      "Portfolio & Hackathons",
      "Industry Placements",
    ];

    const milestones: RoadmapMilestone[] = res.milestones.map((m, idx) => ({
      id: m.id || `m-gen-${idx + 1}`,
      title: m.title,
      description: m.description,
      phase: validPhases.includes(m.phase as RoadmapPhase)
        ? (m.phase as RoadmapPhase)
        : validPhases[Math.min(idx, 3)],
      targetDeadline: m.targetDeadline || `Month ${idx + 1}`,
      status: "Not Started",
    }));

    const curriculum: MicroCurriculumDay[] = res.curriculum.map((c, idx) => ({
      day: c.day || idx + 1,
      topic: c.topic,
      resourceTitle: c.resourceTitle,
      resourceType: c.resourceType,
      resourceUrl: c.resourceUrl,
      drill: c.drill,
      completed: false,
    }));

    return {
      data: { milestones, curriculum },
      source: "gemini",
    };
  } catch (err) {
    const errorReason = formatErrorReason(err);
    const { milestones, curriculum } = getFallbackRoadmap(careerTitle, branch);
    return {
      data: { milestones, curriculum },
      source: "fallback",
      notice: `Switched roadmap branch to ${branch}.`,
      errorReason,
    };
  }
}

export async function generateProjectBlueprint(
  careerTitle: string,
  customInterest: string,
  level: "Beginner" | "Intermediate" | "Capstone",
  signal?: AbortSignal
): Promise<ServiceResult<ProjectBlueprint>> {
  try {
    const res = await postJson(
      "/api/gemini/projects",
      { careerTitle, customInterest, level },
      ProjectBlueprintResponseSchema,
      { signal }
    );
    return {
      data: {
        ...res.project,
        started: false,
        shipChecklist: {
          publicRepo: false,
          noSecrets: false,
          liveDemo: false,
          readmeReady: false,
        },
      },
      source: "gemini",
    };
  } catch (err) {
    const errorReason = formatErrorReason(err);
    const project = getFallbackProjectBlueprint(
      careerTitle,
      customInterest,
      level
    );
    return {
      data: project,
      source: "fallback",
      notice: "Blueprint crafted with deterministic architecture templates.",
      errorReason,
    };
  }
}

export async function scanResumeWithAI(
  resumeText: string,
  targetRole: string,
  signal?: AbortSignal
): Promise<ServiceResult<ResumeScanResult>> {
  try {
    const res = await postJson(
      "/api/gemini/resume-scan",
      { resumeText, targetRole },
      ResumeScanResponseSchema,
      { signal }
    );
    return { data: { ...res, source: "gemini" }, source: "gemini" };
  } catch (err) {
    const errorReason = formatErrorReason(err);
    const fallbackScan = getFallbackResumeScan(resumeText, targetRole);
    return {
      data: fallbackScan,
      source: "fallback",
      notice: "Scored using built-in rubric analyzer.",
      errorReason,
    };
  }
}

export async function coachSingleBullet(
  bullet: string,
  targetRole: string,
  signal?: AbortSignal
): Promise<ServiceResult<BulletCoachResult>> {
  try {
    const res = await postJson(
      "/api/gemini/bullet-coach",
      { bullet, targetRole },
      BulletCoachResponseSchema,
      { signal }
    );
    return {
      data: { ...res, source: "gemini" },
      source: "gemini",
    };
  } catch (err) {
    const errorReason = formatErrorReason(err);
    const local = scoreSingleResumeBulletLocal(bullet, targetRole);
    return {
      data: local,
      source: "fallback",
      errorReason,
    };
  }
}

export async function runMockInterviewTurn(
  targetRole: string,
  stage: string,
  history: InterviewTurn[],
  userAnswer: string,
  turn: number,
  signal?: AbortSignal
): Promise<
  ServiceResult<{
    score: number;
    rubric: { clarity: number; depth: number; practicality: number };
    feedback: string;
    nextTip: string;
    nextQuestion: string;
    finalSummary: string;
  }>
> {
  try {
    const res = await postJson(
      "/api/gemini/mock-interview",
      {
        targetRole,
        stage,
        history: history.map((h) => ({ role: h.role, text: h.text })),
        userAnswer,
        turn,
      },
      MockInterviewResponseSchema,
      { signal }
    );
    return {
      data: {
        score: res.score,
        rubric: {
          clarity: res.clarity ?? res.score,
          depth: res.depth ?? res.score,
          practicality: res.practicality ?? res.score,
        },
        feedback: res.feedback,
        nextTip:
          res.nextTip ??
          "Anchor your answer with a concrete engineering metric.",
        nextQuestion: res.nextQuestion,
        finalSummary: res.finalSummary,
      },
      source: "gemini",
    };
  } catch (err) {
    const errorReason = formatErrorReason(err);
    const fallbackTurn = getFallbackMockInterviewTurn(
      targetRole,
      userAnswer,
      turn
    );
    return {
      data: fallbackTurn,
      source: "fallback",
      errorReason,
    };
  }
}

export async function analyzeJobEligibility(
  jobDescription: string,
  studentSkills: string[],
  stage: string,
  targetRole: string,
  signal?: AbortSignal
): Promise<ServiceResult<EligibilityAnalysis>> {
  try {
    const res = await postJson(
      "/api/gemini/eligibility",
      {
        jobDescription,
        studentSkills,
        stage,
        targetRole,
      },
      EligibilityResponseSchema,
      { signal }
    );
    return { data: { ...res, source: "gemini" }, source: "gemini" };
  } catch (err) {
    const errorReason = formatErrorReason(err);
    const fallbackAnalysis = getFallbackEligibilityAnalysis(
      jobDescription,
      studentSkills
    );
    return {
      data: fallbackAnalysis,
      source: "fallback",
      notice: "Evaluated with deterministic skill-overlap engine.",
      errorReason,
    };
  }
}

export async function sendCopilotMessage(
  message: string,
  persona: PersonaProfile,
  history: Array<{ role: string; text: string }>,
  signal?: AbortSignal
): Promise<ServiceResult<string>> {
  const studentContext = buildStudentContextSummary(persona);
  try {
    const res = await postJson(
      "/api/gemini/copilot",
      {
        message,
        studentContext,
        history,
      },
      CopilotResponseSchema,
      { signal }
    );
    return { data: res.reply, source: "gemini" };
  } catch (err) {
    const errorReason = formatErrorReason(err);
    const reply = getFallbackCopilotReply(message, persona);
    return {
      data: reply,
      source: "fallback",
      errorReason,
    };
  }
}

export async function fetchRealtimeResources(
  params: {
    query: string;
    careerTitle: string;
    stage: string;
    focusType?: string;
  },
  signal?: AbortSignal
): Promise<RealtimeResourcesPayload & { errorReason?: string }> {
  const fallbackItems = getCuratedResourcesForContext(
    params.query,
    params.careerTitle,
    params.stage
  );
  try {
    const res = await postJson(
      "/api/gemini/resources",
      params,
      ResourcesResponseSchema,
      { timeoutMs: DEFAULT_AI_TIMEOUT_MS, signal }
    );

    const parsed = parseGroundedResourcesPayload(
      res.rawText,
      res.groundingLinks,
      fallbackItems,
      params.query,
      res.fetchedAt
    );

    return {
      ...parsed,
      ...(parsed.source === "fallback"
        ? {
            errorReason:
              "Live search returned unstructured text — matched curated catalog.",
          }
        : {}),
    };
  } catch (err) {
    return {
      query: params.query,
      resources: fallbackItems,
      groundingLinks: [],
      fetchedAt: new Date().toISOString(),
      source: "fallback",
      errorReason: formatErrorReason(err),
    };
  }
}
