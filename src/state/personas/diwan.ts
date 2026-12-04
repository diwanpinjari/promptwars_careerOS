import { PersonaProfile } from "../../types/career";

export const DIWAN_PERSONA: PersonaProfile = {
  id: "diwan",
  name: "Diwan",
  shortLabel: "Diwan · 1st Year CSE",
  stage: "1st Year B.Tech CSE",
  headline: "Transitioning from C/Python basics to deployed full-stack AI apps",
  avatarUrl: "/avatars/diwan-128.webp",
  goalSummary:
    "Ship 2 hackathon-grade full-stack AI web apps, build GitHub proof-of-work, and land a sophomore engineering internship.",
  sliders: {
    coding: 62,
    building: 72,
    communication: 60,
    weeklyHours: 14,
  },
  diagnosticCompleted: true,
  diagnosticAnswers: {
    affinity: "Logic puzzles, algorithms, and building software tools",
    creation_style:
      "An interactive web app or mobile product people can use right away",
    work_environment:
      "Rapid prototyping—ship fast, test with users, iterate daily",
    risk_appetite: "High-growth startups and hackathons with fast ownership",
    current_comfort:
      "Know basic syntax (Python/C/JS) and want to build real deployed apps",
    impact_goal: "Winning or placing at national hackathons with live demos",
  },
  selectedCareerId: "fullstack-ai",
  selectedBranch: "Frontend & AI UX Systems",
  recommendations: [
    {
      id: "fullstack-ai",
      title: "Full-Stack AI Product Engineer",
      matchPercentage: 95,
      rationale:
        "Combines your enjoyment of rapid prototyping with TypeScript, React, API orchestration, and applied Gemini workflows—ideal for winning hackathons in your 1st and 2nd year.",
      whyRecommended:
        "Chosen for your 1st Year CSE stage, strong Building score (72%), and 14 hrs/week cadence—giving you fast visible hackathon demos.",
      demandIndex: "+42% Demand · 2026–2030",
      nextMilestone:
        "Specialize in TypeScript + REST APIs + LLM structured JSON pipelines before Semester 3.",
      branches: ["Frontend & AI UX Systems", "Backend & Distributed APIs"],
    },
    {
      id: "ml-systems",
      title: "Applied AI & Data Engineer",
      matchPercentage: 89,
      rationale:
        "Leverages your Python foundation toward RAG pipelines, vector search, evaluation harnesses, and model-serving APIs.",
      whyRecommended:
        "Strong secondary match driven by your Coding score (62%) and Python/API fundamentals.",
      demandIndex: "+38% Demand · 2026–2030",
      nextMilestone:
        "Take Linear Algebra + Probability seriously and ship one retrieval-augmented QA app.",
      branches: ["RAG & Agent Workflows", "MLOps & Model Serving"],
    },
    {
      id: "cloud-architect",
      title: "Cloud & Developer Platform Engineer",
      matchPercentage: 82,
      rationale:
        "Great if you enjoy infrastructure automation, Docker, CI/CD, and building reliable backend platforms.",
      whyRecommended:
        "A solid long-term option if you lean further into backend reliability and cloud tooling.",
      demandIndex: "+29% Demand · 2026–2030",
      nextMilestone:
        "Containerize your first Express + Postgres service and deploy with automated tests.",
      branches: ["Kubernetes & DevOps", "API Security & Reliability"],
    },
  ],
  milestones: [
    {
      id: "m1",
      phase: "Foundations",
      title: "Git, GitHub & Modern JavaScript/TypeScript",
      description:
        "Master branching, pull requests, async/await, and type-safe DOM/React state management.",
      targetDeadline: "Month 1",
      status: "Completed",
    },
    {
      id: "m2",
      phase: "Foundations",
      title: "Core Data Structures & Problem Solving (60 Problems)",
      description:
        "Arrays, hash maps, two pointers, recursion, and trees—focus on pattern clarity over rote memorization.",
      targetDeadline: "Month 3",
      status: "In Progress",
    },
    {
      id: "m3",
      phase: "Intermediate Mastery",
      title: "Full-Stack REST APIs + PostgreSQL / Cloud Persistence",
      description:
        "Build Express/Node APIs with input validation, error handling, and relational or document storage.",
      targetDeadline: "Month 5",
      status: "In Progress",
    },
    {
      id: "m4",
      phase: "Intermediate Mastery",
      title: "Applied Gemini SDK & Structured Output Pipelines",
      description:
        "Integrate server-side Gemini calls with response schemas, streaming, and graceful fallbacks.",
      targetDeadline: "Month 6",
      status: "Not Started",
    },
    {
      id: "m5",
      phase: "Portfolio & Hackathons",
      title: "Ship PromptWars x InTheLoop Hackathon MVP",
      description:
        "Deploy an end-to-end live app with clear README, architecture diagram, and 2-minute demo video.",
      targetDeadline: "Month 7",
      status: "In Progress",
    },
    {
      id: "m6",
      phase: "Portfolio & Hackathons",
      title: "Merge 3 Open-Source Good First Issues",
      description:
        "Contribute documentation, test coverage, or bug fixes to active React/TS repositories.",
      targetDeadline: "Month 9",
      status: "Not Started",
    },
    {
      id: "m7",
      phase: "Industry Placements",
      title: "ATS Resume Calibration & Mock Interviews",
      description:
        "Rewrite project bullets with measurable impact metrics and complete 5 mock technical rounds.",
      targetDeadline: "Month 11",
      status: "Not Started",
    },
    {
      id: "m8",
      phase: "Industry Placements",
      title: "Summer 2027 Engineering Internship Applications",
      description:
        "Target 25 curated startups and product companies with referral outreach and live project demos.",
      targetDeadline: "Month 12",
      status: "Not Started",
    },
  ],
  skills: [
    {
      name: "TypeScript & React",
      current: 68,
      benchmark: 85,
      category: "Frontend",
    },
    {
      name: "Node.js & REST APIs",
      current: 54,
      benchmark: 80,
      category: "Backend",
    },
    {
      name: "DSA & Problem Solving",
      current: 50,
      benchmark: 78,
      category: "CS Core",
    },
    {
      name: "AI SDK & Prompt Engineering",
      current: 72,
      benchmark: 82,
      category: "AI",
    },
    {
      name: "Git, Testing & CI/CD",
      current: 60,
      benchmark: 75,
      category: "Engineering",
    },
    {
      name: "System Design Basics",
      current: 35,
      benchmark: 65,
      category: "Architecture",
    },
  ],
  curriculum: [
    {
      day: 1,
      topic: "TypeScript Discriminated Unions & State Safety",
      resourceTitle: "TypeScript Handbook: Narrowing",
      resourceType: "Docs",
      resourceUrl:
        "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
      drill: "Refactor a multi-step form state object into strict union types.",
      completed: true,
    },
    {
      day: 2,
      topic: "React Custom Hooks & LocalStorage Sync",
      resourceTitle: "React.dev: Reusing Logic with Custom Hooks",
      resourceType: "Docs",
      resourceUrl: "https://react.dev/learn/reusing-logic-with-custom-hooks",
      drill: "Build a usePersistedState hook with JSON error recovery.",
      completed: true,
    },
    {
      day: 3,
      topic: "Express API Validation & Error Boundaries",
      resourceTitle: "Express Production Best Practices",
      resourceType: "Practice",
      resourceUrl:
        "https://expressjs.com/en/advanced/best-practice-performance.html",
      drill:
        "Create a typed /api/health and /api/analyze route with status codes.",
      completed: false,
    },
    {
      day: 4,
      topic: "Structured JSON Outputs with Gemini SDK",
      resourceTitle: "Google AI for Developers: Structured Output Guide",
      resourceType: "Interactive",
      resourceUrl: "https://ai.google.dev/gemini-api/docs/structured-output",
      drill: "Enforce responseSchema on a career recommendation endpoint.",
      completed: false,
    },
    {
      day: 5,
      topic: "Sliding Window & Hash Map Patterns",
      resourceTitle: "NeetCode Blind 75 Walkthrough",
      resourceType: "Video",
      resourceUrl: "https://neetcode.io/practice",
      drill: "Solve Longest Substring Without Repeating Characters in 25 mins.",
      completed: false,
    },
    {
      day: 6,
      topic: "Writing Node Unit Tests with node:test",
      resourceTitle: "Node.js Built-in Test Runner Docs",
      resourceType: "Practice",
      resourceUrl: "https://nodejs.org/api/test.html",
      drill: "Write 5 deterministic unit tests for state transition logic.",
      completed: false,
    },
    {
      day: 7,
      topic: "Hackathon Pitch & Live Demo Packaging",
      resourceTitle: "YC Startup Demo Storytelling Guide",
      resourceType: "Video",
      resourceUrl: "https://www.ycombinator.com/library",
      drill: "Record a crisp 90-second walkthrough of your deployed prototype.",
      completed: false,
    },
  ],
  dailyChallenge: {
    id: "dc-diwan-1",
    topic: "API Architecture & Security",
    question:
      "Why should your React frontend call `/api/gemini/diagnose` on your Express server rather than embedding `GEMINI_API_KEY` inside client-side browser code?",
    options: [
      "Browser bundles can be inspected by anyone, exposing your API key and bypassing rate-limit controls",
      "Browsers cannot execute JSON.parse() on external API responses",
      "Express automatically converts REST responses into WebGL textures",
      "TypeScript only compiles fetch() requests inside server.ts",
    ],
    correctIndex: 0,
    explanation:
      "Client-side JS bundles are shipped directly to users' browsers. Keeping GEMINI_API_KEY on the server proxy protects credentials and lets you enforce validation and error handling.",
    answeredIndex: null,
  },
  projects: [
    {
      id: "proj-1",
      title: "CampusPulse — Real-Time Study Room & Peer Matchmaker",
      level: "Beginner",
      summary:
        "Helps freshmen find live study tables by course code, quiet/collaborative preference, and exam countdowns.",
      techStack: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Express",
        "LocalStorage",
      ],
      repoStructure: `campuspulse/\n├── server.ts\n├── src/\n│   ├── components/\n│   │   ├── RoomGrid.tsx\n│   │   └── SessionTimer.tsx\n│   ├── utils/matchRooms.ts\n│   └── App.tsx\n└── package.json`,
      sampleReadme: `# CampusPulse\nLive study room discovery for 1st-year engineering cohorts.\n\n## Architecture\n- Stateless Express API proxy\n- Deterministic peer-matching ranker\n- Accessible keyboard-navigable room cards`,
      goodFirstIssues: [
        "Add keyboard shortcut (Cmd+K) to filter courses by department code",
        "Write unit tests for matchRooms() ranking edge cases",
      ],
      showcaseTags: ["React", "Campus Utility", "Clean UX"],
      started: true,
      shipChecklist: {
        publicRepo: true,
        noSecrets: true,
        liveDemo: false,
        readmeReady: false,
      },
    },
    {
      id: "proj-2",
      title: "RepoLens — GitHub PR Readiness & Changelog Synthesizer",
      level: "Intermediate",
      summary:
        "Parses commit diffs and PR descriptions to flag missing test coverage, breaking API changes, and auto-drafts release notes via Gemini.",
      techStack: [
        "TypeScript",
        "Node.js",
        "Express",
        "@google/genai",
        "GitHub REST API",
      ],
      repoStructure: `repolens/\n├── server/\n│   ├── routes/analyzePr.ts\n│   └── services/geminiClient.ts\n├── client/\n│   ├── DiffSummary.tsx\n│   └── ChecklistPanel.tsx\n└── tests/prParser.test.ts`,
      sampleReadme: `# RepoLens\nAutomated pull-request readiness auditor powered by Gemini structured JSON.\n\n## Key Features\n- Parses unified diffs into risk categories\n- Generates human-readable changelog entries`,
      goodFirstIssues: [
        "Support filtering diff hunks by file extension (.ts, .tsx, .py)",
        "Add Markdown copy button for generated release notes",
      ],
      showcaseTags: ["Developer Tools", "Gemini JSON Schema", "Full-Stack"],
      started: false,
      shipChecklist: {
        publicRepo: false,
        noSecrets: false,
        liveDemo: false,
        readmeReady: false,
      },
    },
    {
      id: "proj-3",
      title: "FinGuard — Student Expense & Subscription Anomaly Coach",
      level: "Capstone",
      summary:
        "Categorizes student UPI/card CSV exports locally, detects recurring subscription leaks, and projects semester runway.",
      techStack: [
        "React 19",
        "TypeScript",
        "Express",
        "Gemini 4 Hydrogen",
        "Node Test Runner",
      ],
      repoStructure: `finguard/\n├── server.ts\n├── src/\n│   ├── logic/cashflow.ts\n│   ├── logic/cashflow.test.ts\n│   └── views/RunwayDashboard.tsx\n└── README.md`,
      sampleReadme: `# FinGuard\nPrivacy-first student cashflow analyzer with deterministic anomaly checks and AI budgeting nudges.`,
      goodFirstIssues: [
        "Implement CSV delimiter auto-detection for bank exports",
        "Export monthly savings summary as clean printable PDF view",
      ],
      showcaseTags: ["FinTech", "Data Viz", "Tested Logic"],
      started: false,
      shipChecklist: {
        publicRepo: false,
        noSecrets: false,
        liveDemo: false,
        readmeReady: false,
      },
    },
  ],
  opportunities: [
    {
      id: "opp-1",
      title: "PromptWars x InTheLoop National Buildathon",
      organizer: "InTheLoop & Google Developer Groups",
      category: "Buildathon",
      targetStage: "Early College",
      daysLeft: 2,
      prizeOrStipend: "₹2,50,000 Pool + Cloud Credits",
      matchScore: 96,
      eligibilityReason:
        "Open to 1st-year undergrads building Gemini-powered web applications.",
      skillsSharpened: ["TypeScript & React", "AI SDK", "Rapid Prototyping"],
      bookmarked: true,
      addedToActionPlan: true,
    },
    {
      id: "opp-2",
      title: "Smart India Hackathon (SIH) Internal Qualifier",
      organizer: "Ministry of Education Innovation Cell",
      category: "Hackathon",
      targetStage: "Early College",
      daysLeft: 5,
      prizeOrStipend: "₹1,00,000 Winner Grant",
      matchScore: 91,
      eligibilityReason:
        "Your full-stack React + Node skills align with Student Innovation & EdTech problem statements.",
      skillsSharpened: ["System Design", "Node.js", "Pitching"],
      bookmarked: false,
      addedToActionPlan: false,
    },
    {
      id: "opp-3",
      title: "Google Summer of Code (GSoC) Contributor Prep Track",
      organizer: "Google Open Source",
      category: "Open Source",
      targetStage: "All",
      daysLeft: 19,
      prizeOrStipend: "$1,500–$3,000 Stipend",
      matchScore: 84,
      eligibilityReason:
        "Ideal milestone to start picking Good First Issues in TypeScript/Python orgs now.",
      skillsSharpened: ["Git, Testing", "Open Source", "TypeScript"],
      bookmarked: false,
      addedToActionPlan: false,
    },
    {
      id: "opp-4",
      title: "Razorpay FTX Sophomore Product Internship",
      organizer: "Razorpay Campus",
      category: "Internship",
      targetStage: "Early College",
      daysLeft: 12,
      prizeOrStipend: "₹45,000 / month",
      matchScore: 79,
      eligibilityReason:
        "Requires 2 deployed projects and strong JavaScript/API fundamentals.",
      skillsSharpened: ["Node.js & REST APIs", "FinTech", "System Design"],
      bookmarked: false,
      addedToActionPlan: false,
    },
  ],
  applications: [
    {
      id: "app-1",
      company: "PromptWars Buildathon Team",
      role: "Full-Stack AI Builder",
      location: "Remote / Bengaluru",
      compensation: "₹2.5L Prize Pool",
      column: "Applied",
      appliedDate: "2 days ago",
      matchScore: 96,
    },
    {
      id: "app-2",
      company: "Hasura Open Source Fellowship",
      role: "Student Contributor",
      location: "Remote",
      compensation: "Mentored Track",
      column: "Saved",
      appliedDate: "Saved yesterday",
      matchScore: 82,
    },
  ],
  resumeText: `Diwan Patel — B.Tech CSE (1st Year)
Skills: Python, C, JavaScript, TypeScript, React, Express, Git
Projects:
- Built a student task tracker web app using React and CSS.
- Participated in college coding club weekly contests.
- Helped organize freshman orientation tech workshop for 120 students.`,
  resumeScan: null,
  weeklyBriefing: [
    "PromptWars x InTheLoop registration closes in 2 days — finalize your MVP demo link.",
    "Finish Day 3 Express API validation drill to raise your Backend score toward 65%.",
    "Complete 4 more Hash Map problems before Friday to unlock the Intermediate DSA badge.",
  ],
  weeklyTasks: [
    {
      id: "dwt-1",
      text: "PromptWars x InTheLoop registration closes in 2 days — finalize your live demo link.",
      targetTab: "opportunities",
      done: false,
    },
    {
      id: "dwt-2",
      text: "Finish Day 3 Express API validation drill to raise Backend score.",
      targetTab: "roadmap",
      done: false,
    },
    {
      id: "dwt-3",
      text: "Complete CampusPulse README and live demo on Projects tab.",
      targetTab: "projects",
      done: false,
    },
  ],
  copilotMessages: [
    {
      id: "c1",
      role: "assistant",
      text: "Welcome back, Diwan. You have 2 days left on the PromptWars x InTheLoop Buildathon and your Node.js/Express milestone is in progress. Want help scoping your hackathon MVP or prepping your GitHub README?",
      timestamp: "Just now",
    },
  ],
};
