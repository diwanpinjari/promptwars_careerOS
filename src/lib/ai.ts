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
  RubricScores,
  SimulatorSliders,
} from "../types/career";
import {
  buildStudentContextSummary,
  enrichCareerRecommendation,
  scoreSingleResumeBulletLocal,
} from "../state/careerLogic";
import {
  getCuratedResourcesForContext,
  getCurriculumResourceUrl,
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

      if (options?.signal?.aborted) {
        throw err;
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
    const isDesign =
      answers.affinity?.includes("Visual") ||
      answers.creation_style?.includes("brand");
    const isBeginner =
      stage.includes("Class 10") ||
      answers.current_comfort?.includes("Complete beginner");
    const isDataAI =
      answers.affinity?.includes("Mathematics") ||
      answers.creation_style?.includes("AI model");
    const hrs = sliders?.weeklyHours ?? 10;

    const fallback: CareerRecommendation[] = isDesign
      ? [
          {
            id: "product-designer-ai",
            title: "AI Product & Interaction Designer",
            matchPercentage: 95,
            rationale:
              "Blends your visual storytelling strength with interactive prototyping and emerging AI product workflows.",
            whyRecommended: `Matched to your ${stage} stage, visual focus, and ${hrs} hrs/week pace.`,
            demandIndex: "+34% Demand · 2026–2030",
            nextMilestone: isBeginner
              ? "Explore UCEED/Design fundamentals while keeping Math or Computer Science open."
              : "Ship 2 interactive React + Figma case studies with clear user testing notes.",
            branches: [
              "Product Design Systems",
              "Creative Frontend Engineering",
            ],
          },
          {
            id: "frontend-architect",
            title: "Design-Focused Frontend Engineer",
            matchPercentage: 89,
            rationale:
              "Turns high-craft interfaces into fast, accessible production React applications.",
            whyRecommended: `Pairs your visual sensitivity with build-ready web tooling at ${hrs} hrs/week.`,
            demandIndex: "+31% Demand · 2026–2030",
            nextMilestone:
              "Master CSS Grid, Tailwind, and accessible UI states.",
            branches: ["UI Architecture", "Motion & Interactive Web"],
          },
          {
            id: "pm-tech",
            title: "Associate Technical Product Manager",
            matchPercentage: 83,
            rationale:
              "Bridges user empathy, market strategy, and technical execution across product teams.",
            whyRecommended:
              "Balances communication strength with structured product decision-making.",
            demandIndex: "+27% Demand · 2026–2030",
            nextMilestone:
              "Write 2 product teardown docs with measurable user metrics.",
            branches: ["Consumer AI Products", "Growth & Analytics"],
          },
        ]
      : isDataAI
        ? [
            {
              id: "applied-ai-eng",
              title: "Applied AI & Systems Engineer",
              matchPercentage: 96,
              rationale:
                "Aligns directly with your affinity for math, structured reasoning, and intelligent data pipelines.",
              whyRecommended: `Recommended for ${stage} with strong logic/math interest and ${hrs} hrs/week study cadence.`,
              demandIndex: "+44% Demand · 2026–2030",
              nextMilestone: isBeginner
                ? "Select Science MPC + Computer Science in Class 11 and master Python basics."
                : "Build an evaluation-backed RAG or structured Gemini app with real benchmarks.",
              branches: ["AI Agents & RAG", "Backend & Model Serving"],
            },
            {
              id: "fullstack-ai-eng",
              title: "Full-Stack AI Product Engineer",
              matchPercentage: 91,
              rationale:
                "Combines backend intelligence with fast user-facing web applications.",
              whyRecommended:
                "Lets you demo AI systems directly to users and hackathon judges.",
              demandIndex: "+41% Demand · 2026–2030",
              nextMilestone:
                "Ship an Express + TypeScript web client powered by Gemini.",
              branches: [
                "Frontend & AI UX Systems",
                "Backend & Distributed APIs",
              ],
            },
            {
              id: "quant-analytics",
              title: "Data & Quantitative Decision Engineer",
              matchPercentage: 85,
              rationale:
                "Applies probability, SQL, and Python modeling to product and financial telemetry.",
              whyRecommended:
                "Applies mathematical rigor to product and financial datasets.",
              demandIndex: "+33% Demand · 2026–2030",
              nextMilestone:
                "Complete 1 end-to-end exploratory data analysis notebook.",
              branches: ["Product Analytics", "FinTech Modeling"],
            },
          ]
        : [
            {
              id: "fullstack-product-eng",
              title: "Full-Stack Cloud & AI Engineer",
              matchPercentage: 94,
              rationale:
                "Best match for hands-on builders who enjoy shipping end-to-end web products, APIs, and rapid prototypes.",
              whyRecommended: `Tailored for your ${stage} profile at ${hrs} hrs/week—fastest path from basics to live demos.`,
              demandIndex: "+40% Demand · 2026–2030",
              nextMilestone: isBeginner
                ? "Pick MPC + Computer Science and ship your first 2 HTML/JS/Python tools."
                : "Deploy a full-stack TypeScript + Express + Database project for a hackathon.",
              branches: [
                "Frontend & AI UX Systems",
                "Backend & Distributed APIs",
              ],
            },
            {
              id: "applied-ml-eng",
              title: "AI / Machine Learning Engineer",
              matchPercentage: 88,
              rationale:
                "Pairs algorithmic thinking with modern generative and predictive model workflows.",
              whyRecommended:
                "Strong growth track leveraging Python and structured AI APIs.",
              demandIndex: "+43% Demand · 2026–2030",
              nextMilestone:
                "Strengthen Python, NumPy, and structured LLM API integration.",
              branches: ["LLM Applications", "Data Pipelines"],
            },
            {
              id: "cloud-platform-eng",
              title: "Cloud Infrastructure & Security Engineer",
              matchPercentage: 82,
              rationale:
                "Ideal for structured problem solvers interested in resilient servers, CI/CD, and reliability.",
              whyRecommended:
                "Suited to systematic engineering and infrastructure automation.",
              demandIndex: "+30% Demand · 2026–2030",
              nextMilestone:
                "Learn Linux CLI, Docker basics, and automated testing.",
              branches: ["DevOps & Containers", "AppSec & Reliability"],
            },
          ];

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

    const milestones: RoadmapMilestone[] = res.milestones.map((m, i) => ({
      id: m.id || `gen-m-${i}`,
      phase: validPhases.includes(m.phase as RoadmapPhase)
        ? (m.phase as RoadmapPhase)
        : validPhases[Math.min(3, Math.floor(i / 2))],
      title: m.title,
      description: m.description,
      targetDeadline: m.targetDeadline,
      status: i === 0 ? "In Progress" : "Not Started",
    }));

    const curriculum: MicroCurriculumDay[] = res.curriculum.map((d) => ({
      ...d,
      resourceUrl:
        d.resourceUrl || getCurriculumResourceUrl(d.topic, d.resourceTitle),
      completed: false,
    }));

    return {
      data: { milestones, curriculum },
      source: "gemini",
    };
  } catch (err) {
    const errorReason = formatErrorReason(err);
    const milestones: RoadmapMilestone[] = [
      {
        id: `b-1-${Date.now()}`,
        phase: "Foundations",
        title: `${branch}: Core Tooling & Syntax Mastery`,
        description: `Build daily fluency in core concepts tailored for ${careerTitle}.`,
        targetDeadline: "Month 1",
        status: "In Progress",
      },
      {
        id: `b-2-${Date.now()}`,
        phase: "Foundations",
        title: "GitHub Proof-of-Work & Problem Solving",
        description:
          "Commit small daily drills and solve 40 foundational logic problems.",
        targetDeadline: "Month 3",
        status: "Not Started",
      },
      {
        id: `b-3-${Date.now()}`,
        phase: "Intermediate Mastery",
        title: `${branch} Architecture & Live Data Flows`,
        description:
          "Connect persistent state, API validation, and responsive UI or backend pipelines.",
        targetDeadline: "Month 5",
        status: "Not Started",
      },
      {
        id: `b-4-${Date.now()}`,
        phase: "Intermediate Mastery",
        title: "Automated Testing & Performance Profiling",
        description: "Add unit tests and verify reliability across edge cases.",
        targetDeadline: "Month 6",
        status: "Not Started",
      },
      {
        id: `b-5-${Date.now()}`,
        phase: "Portfolio & Hackathons",
        title: `Ship Flagship ${branch} Hackathon Project`,
        description:
          "Build and deploy a live demo with clean README and architecture diagram.",
        targetDeadline: "Month 8",
        status: "Not Started",
      },
      {
        id: `b-6-${Date.now()}`,
        phase: "Portfolio & Hackathons",
        title: "Open-Source Pull Requests & Peer Reviews",
        description:
          "Resolve 3 starter issues in active community repositories.",
        targetDeadline: "Month 10",
        status: "Not Started",
      },
      {
        id: `b-7-${Date.now()}`,
        phase: "Industry Placements",
        title: "XYZ Resume Calibration & Mock Interviews",
        description:
          "Quantify project impact and complete 3 timed technical/behavioral rounds.",
        targetDeadline: "Month 11",
        status: "Not Started",
      },
      {
        id: `b-8-${Date.now()}`,
        phase: "Industry Placements",
        title: `Target ${careerTitle} Internships & Roles`,
        description:
          "Apply strategically with tailored role-eligibility checks.",
        targetDeadline: "Month 12",
        status: "Not Started",
      },
    ];

    const curriculum: MicroCurriculumDay[] = [
      {
        day: 1,
        topic: `${branch} TypeScript Narrowing & State Safety`,
        resourceTitle: "TypeScript Handbook: Narrowing",
        resourceType: "Docs",
        resourceUrl:
          "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
        drill: `Set up a clean starter repo focused on ${branch}.`,
        completed: false,
      },
      {
        day: 2,
        topic: "Reusing Logic with Custom React Hooks",
        resourceTitle: "React.dev: Reusing Logic with Custom Hooks",
        resourceType: "Docs",
        resourceUrl: "https://react.dev/learn/reusing-logic-with-custom-hooks",
        drill: "Sketch module boundaries before writing implementation code.",
        completed: false,
      },
      {
        day: 3,
        topic: "Express API Validation & Performance",
        resourceTitle: "Express Production Best Practices",
        resourceType: "Docs",
        resourceUrl:
          "https://expressjs.com/en/advanced/best-practice-performance.html",
        drill: "Handle empty, loading, and network-error states cleanly.",
        completed: false,
      },
      {
        day: 4,
        topic: "Structured JSON Outputs with Gemini",
        resourceTitle: "Google AI for Developers: Structured Output Guide",
        resourceType: "Interactive",
        resourceUrl: "https://ai.google.dev/gemini-api/docs/structured-output",
        drill: `Implement 1 core feature for ${careerTitle} in 45 minutes.`,
        completed: false,
      },
      {
        day: 5,
        topic: "DSA & Pattern Practice",
        resourceTitle: "NeetCode Blind 75 Walkthrough",
        resourceType: "Practice",
        resourceUrl: "https://neetcode.io/practice",
        drill: "Solve 2 pattern-based coding problems cleanly.",
        completed: false,
      },
      {
        day: 6,
        topic: "Automated Unit Testing",
        resourceTitle: "Node.js Built-in Test Runner Docs",
        resourceType: "Docs",
        resourceUrl: "https://nodejs.org/api/test.html",
        drill: "Write 3 deterministic assertions for your core logic.",
        completed: false,
      },
      {
        day: 7,
        topic: "Hackathon Demo & Storytelling",
        resourceTitle: "YC Startup Demo Storytelling Guide",
        resourceType: "Interactive",
        resourceUrl: "https://www.ycombinator.com/library",
        drill: "Review progress and lock next week's hackathon goal.",
        completed: false,
      },
    ];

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
    const topic = customInterest.trim() || careerTitle;
    const slug = topic
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 24);
    const project: ProjectBlueprint = {
      id: `proj-${Date.now()}`,
      title: `${topic} — Live Telemetry & Decision Workbench`,
      level,
      summary: `An end-to-end ${level.toLowerCase()} engineering project applying ${careerTitle} principles to ${topic} with measurable benchmarks and clean architecture.`,
      techStack: [
        "TypeScript",
        "React",
        "Express",
        "Gemini API",
        "Node Test Runner",
      ],
      repoStructure: `${slug || "project"}/\n├── server.ts\n├── src/\n│   ├── logic/engine.ts\n│   ├── logic/engine.test.ts\n│   ├── components/Workspace.tsx\n│   └── App.tsx\n└── README.md`,
      sampleReadme: `# ${topic} Workbench\n\nBuilt for ${careerTitle} portfolio readiness.\n\n## Highlights\n- Typed domain logic verified with Vitest\n- Resilient API proxy with deterministic fallbacks\n- Accessible keyboard-first UI`,
      goodFirstIssues: [
        `Add CSV/JSON export for ${topic} analysis reports`,
        "Add unit tests covering invalid input boundary cases",
      ],
      showcaseTags: [level, careerTitle.split(" ")[0], "Tested"],
      started: false,
      shipChecklist: {
        publicRepo: false,
        noSecrets: false,
        liveDemo: false,
        readmeReady: false,
      },
    };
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
    const lower = resumeText.toLowerCase();
    const hasMetrics = /\d+%|\d+x|\d+\s*(ms|users|students|req|rps)/i.test(
      resumeText
    );
    const desiredKeywords = [
      "TypeScript",
      "REST APIs",
      "System Design",
      "Unit Testing",
      "CI/CD",
      "PostgreSQL",
    ];
    const missingKeywords = desiredKeywords.filter(
      (kw) => !lower.includes(kw.toLowerCase())
    );
    const baseScore = hasMetrics ? 78 : 64;
    const atsScore = Math.max(
      48,
      Math.min(
        92,
        baseScore -
          missingKeywords.length * 2 +
          (resumeText.length > 250 ? 6 : 0)
      )
    );

    const lines = resumeText
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.startsWith("-") || l.length > 35)
      .slice(0, 2);

    const xyzRewrites = [
      {
        original:
          lines[0]?.replace(/^-\s*/, "") ||
          "Worked on backend APIs and fixed bugs in the billing service.",
        improved:
          "Accomplished a 34% reduction in checkout API p95 latency, as measured by load-test telemetry across 10k requests, by refactoring database queries and adding Redis response caching.",
      },
      {
        original:
          lines[1]?.replace(/^-\s*/, "") ||
          "Built a web app project using React and CSS.",
        improved: `Accomplished end-to-end delivery of a ${targetRole} web platform serving 150+ beta peers, as measured by weekly active usage, by architecting modular TypeScript components and automated test suites.`,
      },
    ];

    return {
      data: {
        atsScore,
        summary: hasMetrics
          ? `Solid foundation for ${targetRole}, though adding missing architectural keywords and tighter Google XYZ framing will push you past initial ATS filters.`
          : `Your bullets describe responsibilities rather than measurable outcomes. Rewriting key bullets with the Google XYZ formula will significantly raise recruiter callback rates for ${targetRole}.`,
        missingKeywords: missingKeywords.slice(0, 5),
        xyzRewrites,
        source: "fallback",
      },
      source: "fallback",
      notice: "Scanned using built-in ATS & Google XYZ calibration rules.",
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
    rubric: RubricScores;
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
        nextTip: res.nextTip || "Include one concrete metric or trade-off.",
        nextQuestion: res.nextQuestion,
        finalSummary: res.finalSummary,
      },
      source: "gemini",
    };
  } catch (err) {
    const errorReason = formatErrorReason(err);
    const wordCount = userAnswer.trim().split(/\s+/).length;
    const hasMetricsOrTech =
      /\d+|redis|api|cache|sql|react|typescript|test|index|latency|retry/i.test(
        userAnswer
      );
    const clarity = wordCount >= 14 ? 86 : 68;
    const depth = hasMetricsOrTech ? 84 : 62;
    const practicality = wordCount >= 18 && hasMetricsOrTech ? 88 : 70;
    const score = Math.round((clarity + depth + practicality) / 3);

    const feedback =
      wordCount >= 18
        ? "Clear structure and concrete context. You explained what you built and why it mattered."
        : "Good start, but too short for a real interview screen. Walk through the problem, your exact step, and the outcome.";

    const nextTip = hasMetricsOrTech
      ? "Mention one alternative you considered and why you rejected it."
      : "Add at least one specific tool name and one measurable number (latency, users, or % improvement).";

    const followUps: Record<number, string> = {
      1: `Question 2/3 (Technical Trade-off): Suppose your ${targetRole} project suddenly gets 10x traffic or hits an API rate limit. What two safeguards would you add first, and why?`,
      2: "Question 3/3 (Behavioral Ownership): Tell me about a time you got stuck on a difficult bug or tight deadline—how did you solve it and communicate with your team?",
    };

    return {
      data: {
        score,
        rubric: { clarity, depth, practicality },
        feedback,
        nextTip,
        nextQuestion: turn < 3 ? followUps[turn] || "" : "",
        finalSummary:
          turn >= 3
            ? `Mock interview complete for ${targetRole}. Strongest signal: practical clarity. Top next-time improvement: anchor every answer with one measurable result and one trade-off.`
            : "",
      },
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
    const jdLower = jobDescription.toLowerCase();
    const matchedSkills = studentSkills.filter((skill) =>
      jdLower.includes(skill.split(" ")[0].toLowerCase())
    );
    const commonTargets = [
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "System Design",
      "Python",
    ];
    const missingGaps = commonTargets
      .filter(
        (t) =>
          jdLower.includes(t.toLowerCase()) &&
          !studentSkills.some((s) => s.toLowerCase().includes(t.toLowerCase()))
      )
      .slice(0, 4);

    const score = Math.max(
      52,
      Math.min(94, 65 + matchedSkills.length * 8 - missingGaps.length * 5)
    );
    const verdict =
      score >= 80
        ? "Strong Fit"
        : score >= 66
          ? "Stretch Role"
          : "Bridge Gaps First";

    return {
      data: {
        matchScore: score,
        verdict,
        matchedSkills:
          matchedSkills.length > 0 ? matchedSkills : studentSkills.slice(0, 3),
        missingGaps:
          missingGaps.length > 0
            ? missingGaps
            : ["Production Observability", "Load Testing Benchmarks"],
        actionTips: [
          "Mirror the exact core stack keywords from the JD inside your top 2 project bullets.",
          "Include a live deployed demo link and clean README architecture diagram before submitting.",
          "Reach out to 2 engineers on the team with a 3-line note referencing a relevant project.",
        ],
        source: "fallback",
      },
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
    const q = message.toLowerCase();
    let reply: string;
    if (q.includes("rust") || q.includes("go")) {
      reply = `For ${persona.stage} at ${persona.sliders.weeklyHours} hrs/week: learn Go first if your goal is shipping backend APIs and landing internships faster—its learning curve lets you build real projects in 2 weeks. Save Rust for later systems/infra roles.`;
    } else if (q.includes("referral")) {
      reply = `Keep referral outreach short (3–4 lines max):\n1. Mention a shared connection or specific product problem they built.\n2. Link 1 live project relevant to their stack (not just a resume PDF).\n3. Paste the exact Job ID and ask politely if they're open to referring.`;
    } else if (q.includes("mpc") || q.includes("mec") || q.includes("stream")) {
      reply = `If you want all software, AI, and engineering degrees open after Class 12, choose Science MPC + Computer Science. If you prefer finance, startups, and data analytics over physics/chemistry, Commerce with Core/Applied Math (MEC) paired with Python is a great alternative—keep Mathematics either way.`;
    } else {
      const nextMilestone = persona.milestones.find(
        (m) => m.status !== "Completed"
      );
      reply = `Based on your current profile (${persona.stage}, ${persona.sliders.weeklyHours} hrs/week, ${persona.selectedBranch}), your highest-leverage move right now is ${nextMilestone?.title ?? "shipping your flagship portfolio demo"} (${nextMilestone?.targetDeadline ?? "this week"}). Also watch ${persona.opportunities[0]?.title ?? "upcoming hackathons"} (${persona.opportunities[0]?.daysLeft ?? 3} days left).`;
    }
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
