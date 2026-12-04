import {
  CareerRecommendation,
  EligibilityAnalysis,
  MicroCurriculumDay,
  PersonaProfile,
  ProjectBlueprint,
  ResumeScanResult,
  RoadmapMilestone,
  RubricScores,
  SimulatorSliders,
} from "../types/career";
import { enrichCareerRecommendation } from "../state/careerLogic";

export function getFallbackCareerRecommendations(
  stage: string,
  answers: Record<string, string> = {},
  sliders?: SimulatorSliders
): CareerRecommendation[] {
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
          branches: ["Product Design Systems", "Creative Frontend Engineering"],
        },
        {
          id: "frontend-architect",
          title: "Design-Focused Frontend Engineer",
          matchPercentage: 89,
          rationale:
            "Turns high-craft interfaces into fast, accessible production React applications.",
          whyRecommended: `Pairs your visual sensitivity with build-ready web tooling at ${hrs} hrs/week.`,
          demandIndex: "+31% Demand · 2026–2030",
          nextMilestone: "Master CSS Grid, Tailwind, and accessible UI states.",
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

  return fallback.map((p) => enrichCareerRecommendation(p, stage));
}

export function getFallbackRoadmap(
  careerTitle: string,
  branch: string
): { milestones: RoadmapMilestone[]; curriculum: MicroCurriculumDay[] } {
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
      description: "Resolve 3 starter issues in active community repositories.",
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
      description: "Apply strategically with tailored role-eligibility checks.",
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

  return { milestones, curriculum };
}

export function getFallbackProjectBlueprint(
  careerTitle: string,
  customInterest: string,
  level: "Beginner" | "Intermediate" | "Capstone"
): ProjectBlueprint {
  const topic = customInterest.trim() || careerTitle;
  const slug = topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 24);
  return {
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
}

export function getFallbackResumeScan(
  resumeText: string,
  targetRole: string
): ResumeScanResult {
  const textLower = resumeText.toLowerCase();
  const hasMetrics = /\d+([%kKmMxX]|\s*percent|\s*users|\s*requests)/i.test(
    resumeText
  );
  const keywordsByRole: Record<string, string[]> = {
    frontend: [
      "TypeScript",
      "React",
      "Tailwind",
      "State Management",
      "Accessibility",
      "Performance",
    ],
    backend: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "REST APIs",
      "Docker",
    ],
    fullstack: [
      "TypeScript",
      "React",
      "Express",
      "PostgreSQL",
      "CI/CD",
      "Vitest",
    ],
    ai: [
      "Python",
      "Gemini API",
      "RAG",
      "Vector Search",
      "Evaluation Metrics",
      "Prompt Engineering",
    ],
  };

  const matchedCategory =
    Object.keys(keywordsByRole).find((k) =>
      targetRole.toLowerCase().includes(k)
    ) || "fullstack";
  const expectedKeywords = keywordsByRole[matchedCategory] || [];
  const missingKeywords = expectedKeywords.filter(
    (kw) => !textLower.includes(kw.toLowerCase())
  );

  const atsScore = Math.max(
    48,
    Math.min(
      91,
      60 +
        (hasMetrics ? 14 : 0) -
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
    atsScore,
    summary: hasMetrics
      ? `Solid foundation for ${targetRole}, though adding missing architectural keywords and tighter Google XYZ framing will push you past initial ATS filters.`
      : `Your bullets describe responsibilities rather than measurable outcomes. Rewriting key bullets with the Google XYZ formula will significantly raise recruiter callback rates for ${targetRole}.`,
    missingKeywords: missingKeywords.slice(0, 5),
    xyzRewrites,
    source: "fallback",
  };
}

export function getFallbackMockInterviewTurn(
  targetRole: string,
  userAnswer: string,
  turn: number
): {
  score: number;
  rubric: RubricScores;
  feedback: string;
  nextTip: string;
  nextQuestion: string;
  finalSummary: string;
} {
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
    score,
    rubric: { clarity, depth, practicality },
    feedback,
    nextTip,
    nextQuestion: turn < 3 ? followUps[turn] || "" : "",
    finalSummary:
      turn >= 3
        ? `Mock interview complete for ${targetRole}. Strongest signal: practical clarity. Top next-time improvement: anchor every answer with one measurable result and one trade-off.`
        : "",
  };
}

export function getFallbackEligibilityAnalysis(
  jobDescription: string,
  studentSkills: string[]
): EligibilityAnalysis {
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
  };
}

export function getFallbackCopilotReply(
  message: string,
  persona: PersonaProfile
): string {
  const q = message.trim().toLowerCase();
  const nextMilestone = persona.milestones.find(
    (m) => m.status !== "Completed"
  );

  if (
    /^(hi+|hello+|hey+|yo+|hola|namaste|good\s+(morning|afternoon|evening))[!.\s]*$/.test(
      q
    )
  ) {
    return `Hey ${persona.name}! Ready to help with your **${persona.stage}** plan (${persona.sliders.weeklyHours} hrs/week).\n\nWant me to break down **${nextMilestone?.title ?? "your first milestone"}**, review a project idea, or map out this week's study blocks?`;
  }
  if (/^(thanks?|thank\s+you|ty)[!.\s]*$/.test(q)) {
    return `Anytime, ${persona.name}! Ask whenever you want to review a milestone, resume bullet, or upcoming deadline.`;
  }
  if (q.includes("rust") || q.includes("go")) {
    return `For ${persona.stage} at ${persona.sliders.weeklyHours} hrs/week: learn Go first if your goal is shipping backend APIs and landing internships faster—its learning curve lets you build real projects in 2 weeks. Save Rust for later systems/infra roles.`;
  }
  if (q.includes("referral")) {
    return `Keep referral outreach short (3–4 lines max):\n1. Mention a shared connection or specific product problem they built.\n2. Link 1 live project relevant to their stack (not just a resume PDF).\n3. Paste the exact Job ID and ask politely if they're open to referring.`;
  }
  if (q.includes("mpc") || q.includes("mec") || q.includes("stream")) {
    return `If you want all software, AI, and engineering degrees open after Class 12, choose Science MPC + Computer Science. If you prefer finance, startups, and data analytics over physics/chemistry, Commerce with Core/Applied Math (MEC) paired with Python is a great alternative—keep Mathematics either way.`;
  }
  return `Based on your current profile (${persona.stage}, ${persona.sliders.weeklyHours} hrs/week, ${persona.selectedBranch}), your highest-leverage move right now is ${nextMilestone?.title ?? "shipping your flagship portfolio demo"} (${nextMilestone?.targetDeadline ?? "this week"}). Also watch ${persona.opportunities[0]?.title ?? "upcoming hackathons"} (${persona.opportunities[0]?.daysLeft ?? 3} days left).`;
}
