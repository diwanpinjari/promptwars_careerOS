import { PersonaProfile } from "../../types/career";

export const SNEHA_PERSONA: PersonaProfile = {
  id: "sneha",
  name: "Sneha",
  shortLabel: "Sneha · Final Year",
  stage: "Final Year B.Tech (Placements)",
  headline:
    "Polishing ATS resume, acing system design interviews, and converting offers",
  avatarUrl: "/avatars/sneha-128.webp",
  goalSummary:
    "Raise ATS score above 88, pass technical & behavioral interviews, and convert 2 Tier-1 SWE / AI Engineer full-time offers.",
  sliders: {
    coding: 86,
    building: 82,
    communication: 74,
    weeklyHours: 22,
  },
  diagnosticCompleted: true,
  diagnosticAnswers: {
    affinity: "Logic puzzles, algorithms, and building software tools",
    creation_style: "An AI model or automation pipeline that analyzes real data",
    work_environment:
      "Structured systems—architect reliable APIs and clean databases",
    risk_appetite: "Top product engineering teams with structured mentorship",
    current_comfort:
      "Built 2–3 projects; ready for system design, scale, and internships",
    impact_goal: "Converting internship/portfolio work into a full-time offer",
  },
  selectedCareerId: "backend-ai-swe",
  selectedBranch: "Backend & Distributed AI Systems",
  recommendations: [
    {
      id: "backend-ai-swe",
      title: "Software Engineer — Backend & AI Infrastructure",
      matchPercentage: 96,
      rationale:
        "Your internship projects and database coursework position you strongly for product backend roles integrating LLM services, caching, and reliable APIs.",
      whyRecommended:
        "Top fit for Final Year B.Tech with 86% Coding, 82% Building, and 22 hrs/week focused placement prep.",
      demandIndex: "+37% Demand · 2026–2030",
      nextMilestone:
        "Quantify latency/scale metrics across all 3 resume projects using the Google XYZ formula.",
      branches: [
        "Backend & Distributed AI Systems",
        "Full-Stack Product Engineering",
      ],
    },
    {
      id: "sde-fullstack",
      title: "Full-Stack Product Engineer (TypeScript + Go/Node)",
      matchPercentage: 90,
      rationale:
        "High interview conversion across Series A–C startups and established product teams.",
      whyRecommended:
        "High offer conversion rate leveraging your full-stack API and TypeScript fluency.",
      demandIndex: "+34% Demand · 2026–2030",
      nextMilestone:
        "Run 3 timed 3-turn mock interviews focusing on API trade-offs and frontend state.",
      branches: ["Full-Stack Product Engineering", "Platform Engineering"],
    },
    {
      id: "ml-platform",
      title: "ML Platform & Evaluation Engineer",
      matchPercentage: 85,
      rationale:
        "Strong fit if you lean into observability, benchmark pipelines, and Python microservices.",
      whyRecommended:
        "Builds directly on your ScaleGate rate-limiting and observability work.",
      demandIndex: "+41% Demand · 2026–2030",
      nextMilestone:
        "Add automated evaluation harnesses to your capstone AI repository.",
      branches: ["Evaluation Pipelines", "Inference Optimization"],
    },
  ],
  milestones: [
    {
      id: "sm1",
      phase: "Foundations",
      title: "Core CS Fundamentals (OS, DBMS, Networks)",
      description:
        "Indexing, transactions, ACID, TCP/HTTP lifecycle, and concurrency primitives.",
      targetDeadline: "Completed",
      status: "Completed",
    },
    {
      id: "sm2",
      phase: "Foundations",
      title: "250+ LeetCode Medium Pattern Mastery",
      description:
        "Graphs, DP, sliding window, and heaps with 30-minute timed execution.",
      targetDeadline: "Completed",
      status: "Completed",
    },
    {
      id: "sm3",
      phase: "Intermediate Mastery",
      title: "Distributed Caching, Queues & Rate Limiting",
      description:
        "Redis token-bucket rate limiter, idempotency keys, and async job workers.",
      targetDeadline: "Completed",
      status: "Completed",
    },
    {
      id: "sm4",
      phase: "Intermediate Mastery",
      title: "System Design Mock Rounds (URL Shortener -> LLM Gateway)",
      description:
        "Practice capacity estimation, database sharding, and failover diagrams.",
      targetDeadline: "This Week",
      status: "In Progress",
    },
    {
      id: "sm5",
      phase: "Portfolio & Hackathons",
      title: "Quantify Capstone README with Benchmark Metrics",
      description:
        "Add p95 latency numbers, load-test results, and architecture diagram.",
      targetDeadline: "Week 2",
      status: "Completed",
    },
    {
      id: "sm6",
      phase: "Portfolio & Hackathons",
      title: "ATS Resume XYZ Overhaul & Referral Outreach",
      description:
        "Transform passive bullet points into measurable XYZ impact statements.",
      targetDeadline: "Week 3",
      status: "In Progress",
    },
    {
      id: "sm7",
      phase: "Industry Placements",
      title: "Complete 3 AI Flash Mock Interviews (Score >= 85)",
      description:
        "Drill behavioral STAR stories + backend architecture trade-offs.",
      targetDeadline: "Week 4",
      status: "In Progress",
    },
    {
      id: "sm8",
      phase: "Industry Placements",
      title: "Convert Interview Pipeline into Final FTE Offers",
      description:
        "Negotiate compensation, compare engineering mentorship, and sign offer.",
      targetDeadline: "Month 2",
      status: "Not Started",
    },
  ],
  skills: [
    {
      name: "Backend APIs (Node / Go / Python)",
      current: 86,
      benchmark: 90,
      category: "Backend",
    },
    {
      name: "Databases & SQL Optimization",
      current: 80,
      benchmark: 85,
      category: "Data",
    },
    {
      name: "DSA & Timed Coding",
      current: 84,
      benchmark: 88,
      category: "CS Core",
    },
    {
      name: "System Design & Scalability",
      current: 70,
      benchmark: 85,
      category: "Architecture",
    },
    {
      name: "Resume & Behavioral Clarity",
      current: 66,
      benchmark: 88,
      category: "Readiness",
    },
  ],
  curriculum: [
    {
      day: 1,
      topic: "Google XYZ Resume Formula Workshop",
      resourceTitle: "CareerOS Resume Scanner",
      resourceType: "Interactive",
      drill:
        "Rewrite 3 internship bullets with quantified latency/cost metrics.",
      completed: true,
    },
    {
      day: 2,
      topic: "Database Indexing & Query Plans (EXPLAIN ANALYZE)",
      resourceTitle: "Use The Index, Luke",
      resourceType: "Docs",
      drill: "Diagnose a slow composite index query in 10 minutes.",
      completed: true,
    },
    {
      day: 3,
      topic: "Idempotency & Distributed Rate Limiting",
      resourceTitle: "Stripe Engineering Blog: Idempotency",
      resourceType: "Docs",
      drill: "Sketch a Redis sliding-window rate limiter on whiteboard.",
      completed: true,
    },
    {
      day: 4,
      topic: "Behavioral STAR Stories Under Pressure",
      resourceTitle: "CareerOS 3-Turn Mock Interviewer",
      resourceType: "Practice",
      drill: "Deliver a crisp 90-second conflict-resolution story.",
      completed: false,
    },
    {
      day: 5,
      topic: "LLM Gateway Caching & Fallback Design",
      resourceTitle: "System Design Primer: Caching Strategies",
      resourceType: "Docs",
      drill: "Design semantic caching + circuit breaker fallback.",
      completed: false,
    },
    {
      day: 6,
      topic: "Graph Shortest Path & Topological Sort Sprint",
      resourceTitle: "NeetCode Graph Playlist",
      resourceType: "Video",
      drill: "Solve Course Schedule II + Network Delay Time under 40 mins.",
      completed: false,
    },
    {
      day: 7,
      topic: "Offer Comparison & Referral Follow-Ups",
      resourceTitle: "Nexus Copilot Negotiation Checklist",
      resourceType: "Interactive",
      drill: "Send 5 personalized alumni referral notes with portfolio links.",
      completed: false,
    },
  ],
  dailyChallenge: {
    id: "dc-sneha-1",
    topic: "System Design & Reliability",
    question:
      "During a backend interview, you are asked how to prevent duplicate payment charges when a client retries a timed-out POST `/checkout` request. What is the cleanest architectural mechanism?",
    options: [
      "Require a client-generated Idempotency-Key stored atomically with the transaction state",
      "Disable retries on the client and ask users to refresh manually",
      "Switch the endpoint from POST to GET",
      "Increase the database connection pool size to 10,000",
    ],
    correctIndex: 0,
    explanation:
      "An Idempotency-Key lets the server safely recognize retried POST requests and return the original committed outcome without double-charging.",
    answeredIndex: null,
  },
  projects: [
    {
      id: "sp-1",
      title: "ScaleGate — Distributed LLM & API Rate-Limiting Proxy",
      level: "Capstone",
      summary:
        "High-throughput API gateway implementing token-bucket throttling, circuit breakers, and fallback model routing.",
      techStack: [
        "Go / Node.js",
        "Redis",
        "PostgreSQL",
        "Docker",
        "Prometheus",
      ],
      repoStructure: `scalegate/\n├── cmd/gateway/main.go\n├── internal/\n│   ├── limiter/token_bucket.go\n│   └── router/fallback.go\n├── benchmarks/k6_load.js\n└── README.md`,
      sampleReadme: `# ScaleGate\nFault-tolerant AI API gateway sustaining 4,200 req/s with sub-8ms overhead.`,
      goodFirstIssues: [
        "Add sliding-window log algorithm option alongside token bucket",
        "Export JSON benchmark summary from k6 test runner",
      ],
      showcaseTags: ["System Design", "High Throughput", "Production Ready"],
      started: true,
      shipChecklist: {
        publicRepo: true,
        noSecrets: true,
        liveDemo: true,
        readmeReady: true,
      },
    },
    {
      id: "sp-2",
      title: "QueryAudit — Automated SQL Slow-Query & Index Advisor",
      level: "Intermediate",
      summary:
        "Analyzes PostgreSQL EXPLAIN JSON plans to detect sequential scans and recommend composite indexes.",
      techStack: ["TypeScript", "PostgreSQL", "Express", "React"],
      repoStructure: `queryaudit/\n├── server/analyzer.ts\n├── src/PlanTree.tsx\n└── tests/analyzer.test.ts`,
      sampleReadme: `# QueryAudit\nVisual EXPLAIN ANALYZE inspector with automated index recommendations.`,
      goodFirstIssues: [
        "Highlight nested loop joins exceeding 50ms",
        "Add SQL DDL copy button for suggested CREATE INDEX statements",
      ],
      showcaseTags: ["Databases", "Developer Tools", "TypeScript"],
      started: true,
      shipChecklist: {
        publicRepo: true,
        noSecrets: true,
        liveDemo: false,
        readmeReady: true,
      },
    },
  ],
  opportunities: [
    {
      id: "so-1",
      title: "Atlassian 2026–2027 New Grad SWE Hiring Challenge",
      organizer: "Atlassian Campus",
      category: "Internship",
      targetStage: "Final Year",
      daysLeft: 3,
      prizeOrStipend: "₹36–42 LPA CTC",
      matchScore: 93,
      eligibilityReason:
        "Matches your backend systems experience and 250+ DSA foundation.",
      skillsSharpened: [
        "DSA & Timed Coding",
        "Backend APIs",
        "System Design",
      ],
      bookmarked: true,
      addedToActionPlan: true,
    },
    {
      id: "so-2",
      title: "CNCF Cloud Native Micro-Fellowship",
      organizer: "Cloud Native Computing Foundation",
      category: "Open Source",
      targetStage: "Final Year",
      daysLeft: 9,
      prizeOrStipend: "$2,500 Fellowship",
      matchScore: 88,
      eligibilityReason:
        "Strong alignment with your ScaleGate gateway and container skills.",
      skillsSharpened: ["System Design", "Backend APIs", "Observability"],
      bookmarked: false,
      addedToActionPlan: false,
    },
  ],
  applications: [
    {
      id: "sa-1",
      company: "Atlassian",
      role: "Software Engineer — New Grad",
      location: "Bengaluru",
      compensation: "₹38 LPA",
      column: "Interviewing",
      appliedDate: "Applied 6d ago",
      matchScore: 93,
    },
    {
      id: "sa-2",
      company: "CRED",
      role: "Backend Engineer I",
      location: "Bengaluru",
      compensation: "₹28 LPA",
      column: "Applied",
      appliedDate: "Applied 3d ago",
      matchScore: 89,
    },
    {
      id: "sa-3",
      company: "Postman",
      role: "API Platform Engineer",
      location: "Remote / Bengaluru",
      compensation: "₹32 LPA",
      column: "Saved",
      appliedDate: "Saved 1d ago",
      matchScore: 91,
    },
    {
      id: "sa-4",
      company: "Razorpay",
      role: "SDE-1 Intern -> FTE",
      location: "Bengaluru",
      compensation: "₹24 LPA",
      column: "Offers",
      appliedDate: "Offer received",
      matchScore: 94,
    },
  ],
  resumeText: `Sneha Nair — Final Year B.Tech Computer Science (CGPA: 8.9/10)
Experience:
- Software Engineering Intern at FinStack (Summer 2026): Worked on backend APIs and fixed bugs in the billing service. Helped migrate database queries and wrote unit tests.
Projects:
- ScaleGate: Built an API gateway using Redis and Node.js to handle rate limiting.
- QueryAudit: Created a tool that checks SQL queries for slow performance.
Skills: TypeScript, Node.js, Go, PostgreSQL, Redis, Docker, React, Git`,
  resumeScan: null,
  weeklyBriefing: [
    "Atlassian New Grad SWE Hiring Challenge closes in 3 days — run the Eligibility Analyzer first.",
    "Scan your FinStack internship resume bullets with Google XYZ formula to boost ATS score above 85.",
    "Complete your System Design Mock Interview round before Friday's Atlassian technical screen.",
  ],
  weeklyTasks: [
    {
      id: "swt-1",
      text: "Run Atlassian Eligibility Check (challenge closes in 3 days).",
      targetTab: "identity",
      done: false,
    },
    {
      id: "swt-2",
      text: "Upgrade 2 FinStack bullets with Google XYZ Scanner.",
      targetTab: "identity",
      done: false,
    },
    {
      id: "swt-3",
      text: "Complete 3-Turn System Design Mock Interview round.",
      targetTab: "identity",
      done: false,
    },
  ],
  copilotMessages: [
    {
      id: "sc1",
      role: "assistant",
      text: "Hey Sneha! You already have a Razorpay offer in the tracker and an Atlassian interview pipeline active. Let's sharpen your resume bullets with the XYZ Scanner and run a 3-turn backend mock interview today.",
      timestamp: "Just now",
    },
  ],
};
