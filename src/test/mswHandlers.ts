import { http, HttpResponse } from "msw";

export const defaultMswHandlers = [
  http.get("/api/health", () =>
    HttpResponse.json({
      ok: true,
      geminiConfigured: true,
      timestamp: "2026-12-03T00:00:00.000Z",
    })
  ),

  http.post("/api/gemini/diagnose", () =>
    HttpResponse.json({
      paths: [
        {
          id: "ai-cloud-eng",
          title: "Full-Stack Cloud & AI Engineer",
          matchPercentage: 95,
          rationale:
            "Live Gemini diagnostic match based on your builder profile.",
          whyRecommended: "Strong alignment with rapid web and API delivery.",
          demandIndex: "+42% Demand · 2026–2030",
          salaryBand: "₹9–22 LPA",
          recommendedStreamOrDegree: "B.Tech CSE / Core Web & Cloud",
          dayInLife: "Build TypeScript apps and reliable backend APIs.",
          coreSkillsToLearn: ["TypeScript", "React", "Express", "Testing"],
          nextMilestone: "Ship a full-stack hackathon demo with README.",
          branches: ["Frontend & AI UX", "Backend & Distributed APIs"],
        },
        {
          id: "applied-ml-eng",
          title: "Applied ML Systems Engineer",
          matchPercentage: 89,
          rationale: "Fits strong math and structured problem solving.",
          demandIndex: "+44% Demand · 2026–2030",
          nextMilestone:
            "Build an evaluation-backed structured Gemini service.",
          branches: ["RAG Systems", "MLOps"],
        },
        {
          id: "platform-sec",
          title: "Cloud Platform Engineer",
          matchPercentage: 84,
          rationale: "Fits reliable systems architecture interest.",
          demandIndex: "+31% Demand · 2026–2030",
          nextMilestone: "Containerize your Express backend with CI checks.",
          branches: ["Containers & CI", "AppSec"],
        },
      ],
    })
  ),

  http.post("/api/gemini/roadmap", () =>
    HttpResponse.json({
      milestones: [
        {
          id: "rm-live-1",
          phase: "Foundations",
          title: "TypeScript & React Architecture",
          description: "Master typed hooks and predictable state.",
          targetDeadline: "Month 1",
        },
      ],
      curriculum: [
        {
          day: 1,
          topic: "TypeScript Narrowing",
          resourceTitle: "TypeScript Handbook: Narrowing",
          resourceType: "Docs",
          resourceUrl:
            "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
          drill: "Write type guards for API responses.",
        },
      ],
    })
  ),

  http.post("/api/gemini/projects", () =>
    HttpResponse.json({
      project: {
        id: "proj-live-1",
        title: "AI Study Companion Workbench",
        level: "Intermediate",
        summary: "Full-stack project with Express proxy and Vitest coverage.",
        techStack: ["TypeScript", "React", "Express", "Zod"],
        repoStructure: "study-workbench/\n├── server.ts\n└── src/",
        sampleReadme: "# AI Study Companion\nClean tested architecture.",
        goodFirstIssues: ["Add keyboard shortcut hints"],
        showcaseTags: ["TypeScript", "Full-Stack"],
      },
    })
  ),

  http.post("/api/gemini/resume-scan", () =>
    HttpResponse.json({
      atsScore: 84,
      summary: "Strong technical stack; quantify user scale in top bullets.",
      missingKeywords: ["PostgreSQL", "CI/CD"],
      xyzRewrites: [
        {
          original: "Built a student dashboard in React.",
          improved:
            "Accomplished a 40% reduction in triage time for 200+ students by building a typed React workspace.",
        },
      ],
    })
  ),

  http.post("/api/gemini/bullet-coach", () =>
    HttpResponse.json({
      score: 91,
      improved:
        "Accomplished a 45% reduction in manual attendance tracking effort for 320 students, as measured by weekly faculty logs, by engineering a Python and React portal.",
      explanation:
        "Combines quantified impact (45%, 320 students), measurement source, and exact technical method.",
    })
  ),

  http.post("/api/gemini/mock-interview", () =>
    HttpResponse.json({
      score: 88,
      clarity: 90,
      depth: 86,
      practicality: 88,
      feedback: "Clear problem framing and trade-off explanation.",
      nextTip: "Include p95 latency metrics next time.",
      nextQuestion:
        "Question 2/3: How would you handle a sudden 10x traffic spike?",
      finalSummary: "",
    })
  ),

  http.post("/api/gemini/eligibility", () =>
    HttpResponse.json({
      matchScore: 86,
      verdict: "Strong Fit",
      matchedSkills: ["TypeScript", "React", "REST APIs"],
      missingGaps: ["PostgreSQL"],
      actionTips: ["Highlight live demo URL in top summary."],
    })
  ),

  http.post("/api/gemini/resources", () =>
    HttpResponse.json({
      rawText: JSON.stringify({
        resources: [
          {
            title: "TypeScript Official Handbook",
            provider: "TypeScript",
            type: "Official Docs",
            cost: "Free",
            url: "https://www.typescriptlang.org/docs/",
            whyItFits: "Foundational type safety reference.",
          },
        ],
      }),
      groundingLinks: [
        {
          title: "TypeScript Docs",
          uri: "https://www.typescriptlang.org/docs/",
        },
      ],
      fetchedAt: "2026-12-03T00:00:00.000Z",
      source: "gemini-live-search",
    })
  ),

  http.post("/api/gemini/copilot", () =>
    HttpResponse.json({
      reply:
        "Focus on completing Milestone 1 and shipping 1 tested demo this week.",
    })
  ),
];
