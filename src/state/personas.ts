import { PersonaProfile } from "../types/career";

export const PERSONA_SEED_DATA: Record<
  "diwan" | "aarav" | "sneha",
  PersonaProfile
> = {
  diwan: {
    id: "diwan",
    name: "Diwan",
    shortLabel: "Diwan · 1st Year CSE",
    stage: "1st Year B.Tech CSE",
    headline:
      "Transitioning from C/Python basics to deployed full-stack AI apps",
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
        drill:
          "Refactor a multi-step form state object into strict union types.",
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
        drill:
          "Solve Longest Substring Without Repeating Characters in 25 mins.",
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
        drill:
          "Record a crisp 90-second walkthrough of your deployed prototype.",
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
  },

  aarav: {
    id: "aarav",
    name: "Aarav",
    shortLabel: "Aarav · Class 10 Grad",
    stage: "Class 10 Graduate (Stream Selection)",
    headline:
      "Deciding between Science MPC, Commerce MEC, and early tech foundations",
    avatarUrl: "/avatars/aarav-128.webp",
    goalSummary:
      "Choose the right Class 11–12 stream with zero regret, build first coding/design projects, and map top college entrance pathways.",
    sliders: {
      coding: 34,
      building: 42,
      communication: 64,
      weeklyHours: 8,
    },
    diagnosticCompleted: false,
    diagnosticAnswers: {},
    selectedCareerId: "ai-product-builder",
    selectedBranch: "Science MPC + Computer Science",
    recommendations: [
      {
        id: "ai-product-builder",
        title: "Software & AI Systems Architect",
        matchPercentage: 93,
        rationale:
          "If you enjoy logical puzzles and want maximum flexibility across CS, AI, and engineering degrees, Science MPC (Math, Physics, Chemistry) with Computer Science keeps every top tech university path open.",
        whyRecommended:
          "Recommended because you are deciding your Class 11 stream and keeping Mathematics open preserves 100% of CS & AI degree paths at 8 hrs/week.",
        demandIndex: "+40% Demand · 2026–2030",
        nextMilestone:
          "Opt for Class 11 MPC + Computer Science / Python and build 1 small web utility before mid-terms.",
        branches: [
          "Science MPC + Computer Science",
          "Design & Creative Tech (UCEED)",
        ],
      },
      {
        id: "fintech-quant",
        title: "FinTech & Quantitative Product Analyst",
        matchPercentage: 87,
        rationale:
          "If you prefer economics, business models, and applied math over physics/chemistry, Commerce + Applied Mathematics (MEC) pairs strongly with Python data analytics.",
        whyRecommended:
          "Great match for your Communication (64%) strength if you prefer economics and startups over Chemistry/Physics.",
        demandIndex: "+31% Demand · 2026–2030",
        nextMilestone:
          "Choose Commerce with Core/Applied Mathematics and learn spreadsheets + Python basics.",
        branches: ["Commerce MEC + Analytics", "Economics & Data Science"],
      },
      {
        id: "product-designer",
        title: "Human-Computer Interaction & Product Designer",
        matchPercentage: 84,
        rationale:
          "Combines visual clarity, psychology, and frontend prototyping—accessible from any stream with UCEED/NID portfolio preparation.",
        whyRecommended:
          "Fits your high Communication & Design score (64%) with creative visual building.",
        demandIndex: "+26% Demand · 2026–2030",
        nextMilestone:
          "Start a 7-day UI teardown journal and learn Figma component systems.",
        branches: ["UI/UX & Design Systems", "Creative Coding & Web"],
      },
    ],
    milestones: [
      {
        id: "am1",
        phase: "Foundations",
        title: "Finalize Class 11 Stream (MPC vs MEC) Using Aptitude Data",
        description:
          "Compare entrance eligibility (JEE/BITSAT/CUET/UCEED) against your real subject enjoyment.",
        targetDeadline: "Week 2",
        status: "In Progress",
      },
      {
        id: "am2",
        phase: "Foundations",
        title: "Python Fundamentals & Logic Thinking (30 Days)",
        description:
          "Variables, loops, functions, lists, and building a terminal quiz or study planner.",
        targetDeadline: "Month 2",
        status: "Not Started",
      },
      {
        id: "am3",
        phase: "Intermediate Mastery",
        title: "HTML, CSS & Interactive JavaScript Foundations",
        description:
          "Build 2 clean interactive webpages and host them live on GitHub Pages.",
        targetDeadline: "Month 5",
        status: "Not Started",
      },
      {
        id: "am4",
        phase: "Intermediate Mastery",
        title: "Applied Math & Algorithmic Reasoning Club",
        description:
          "Strengthen combinatorics, probability, and logical reasoning for Olympiads and competitive coding.",
        targetDeadline: "Month 8",
        status: "Not Started",
      },
      {
        id: "am5",
        phase: "Portfolio & Hackathons",
        title: "Enter First High-School Ideathon / Buildathon",
        description:
          "Team up with 2 classmates to solve a local school or community problem.",
        targetDeadline: "Month 10",
        status: "Not Started",
      },
      {
        id: "am6",
        phase: "Portfolio & Hackathons",
        title: "Publish Clean Personal Portfolio Site",
        description:
          "Document your 3 mini-projects with screenshots and clear problem statements.",
        targetDeadline: "Month 12",
        status: "Not Started",
      },
      {
        id: "am7",
        phase: "Industry Placements",
        title: "Shortlist Target Universities & Entrance Timeline",
        description:
          "Map Class 12 board prep alongside engineering/design/economics admissions.",
        targetDeadline: "Year 2",
        status: "Not Started",
      },
      {
        id: "am8",
        phase: "Industry Placements",
        title: "Summer Pre-College Open Source / Mentorship Cohort",
        description:
          "Apply to teen builder fellowships and open-source beginner tracks.",
        targetDeadline: "Year 2",
        status: "Not Started",
      },
    ],
    skills: [
      {
        name: "Logical & Math Reasoning",
        current: 64,
        benchmark: 75,
        category: "Aptitude",
      },
      { name: "Python Basics", current: 28, benchmark: 70, category: "Coding" },
      {
        name: "Web Foundations (HTML/CSS)",
        current: 22,
        benchmark: 65,
        category: "Web",
      },
      {
        name: "Communication & Writing",
        current: 62,
        benchmark: 72,
        category: "Soft Skills",
      },
      {
        name: "Visual & Product Thinking",
        current: 55,
        benchmark: 68,
        category: "Design",
      },
    ],
    curriculum: [
      {
        day: 1,
        topic: "MPC vs MEC vs Design: Real Career Outcome Comparison",
        resourceTitle: "CareerOS Stream Clarity Worksheet",
        resourceType: "Interactive",
        drill:
          "List 3 degrees each stream unlocks and check their 1st-year syllabus.",
        completed: true,
      },
      {
        day: 2,
        topic: "Python Variables, Loops & Functions",
        resourceTitle: "CS50P Lecture 0 & 1",
        resourceType: "Video",
        drill:
          "Write a Python script that calculates weighted board exam targets.",
        completed: false,
      },
      {
        day: 3,
        topic: "How the Web Works (HTML + Semantic Structure)",
        resourceTitle: "MDN Getting Started with the Web",
        resourceType: "Docs",
        drill: "Create an accessible 1-page study resource directory.",
        completed: false,
      },
      {
        day: 4,
        topic: "CSS Flexbox & Clean Layout Spacing",
        resourceTitle: "Flexbox Froggy Interactive Drills",
        resourceType: "Practice",
        drill:
          "Build a 3-card subject comparison grid without overlapping text.",
        completed: false,
      },
      {
        day: 5,
        topic: "GitHub Account & First Repository",
        resourceTitle: "GitHub Skills: Introduction to GitHub",
        resourceType: "Interactive",
        drill: "Commit your Python calculator with a clear 4-line README.",
        completed: false,
      },
      {
        day: 6,
        topic: "Design Thinking: Spotting Real Problems",
        resourceTitle: "Stanford d.school Problem Framing Brief",
        resourceType: "Docs",
        drill: "Interview 2 classmates on their hardest revision bottleneck.",
        completed: false,
      },
      {
        day: 7,
        topic: "Weekly Reflection & Stream Decision Checkpoint",
        resourceTitle: "Nexus Mentor Review",
        resourceType: "Practice",
        drill:
          "Ask Nexus 2 follow-up questions about Class 11 workload balance.",
        completed: false,
      },
    ],
    dailyChallenge: {
      id: "dc-aarav-1",
      topic: "Stream & Entrance Strategy",
      question:
        "If a Class 10 graduate wants to keep B.Tech Computer Science, Data Science, AND Product Design (UCEED) all open after Class 12, which stream choice keeps the widest doors open?",
      options: [
        "Science with Mathematics (MPC) + Computer Science",
        "Commerce without Mathematics",
        "Arts/Humanities without Math or Design electives",
        "Skipping Mathematics completely in Class 11",
      ],
      correctIndex: 0,
      explanation:
        "Mathematics in Class 11–12 is the key prerequisite for engineering, quantitative economics, and data science degrees, while UCEED accepts all streams (and IIT design tracks often favor PCM/Math).",
      answeredIndex: null,
    },
    projects: [
      {
        id: "ap-1",
        title: "BoardTrack — Class 11/12 Subject & Pomodoro Planner",
        level: "Beginner",
        summary:
          "A clean static web planner helping high schoolers balance NCERT chapters, mock tests, and spaced revision.",
        techStack: ["HTML5", "Tailwind CSS", "JavaScript", "LocalStorage"],
        repoStructure: `boardtrack/\n├── index.html\n├── styles.css\n├── app.js\n└── README.md`,
        sampleReadme: `# BoardTrack\nSimple chapter-wise revision tracker built after Class 10.`,
        goodFirstIssues: [
          "Add subject filter tabs for Physics, Chemistry, and Math",
          "Store completed chapter checkboxes in localStorage",
        ],
        showcaseTags: ["Beginner Friendly", "JavaScript", "Study Tool"],
        started: false,
        shipChecklist: {
          publicRepo: false,
          noSecrets: false,
          liveDemo: false,
          readmeReady: false,
        },
      },
      {
        id: "ap-2",
        title: "StreamLens — Interactive Career & College Eligibility Explorer",
        level: "Intermediate",
        summary:
          "Compares MPC, BiPC, MEC, and Humanities pathways with required entrance exams and sample 1st-year projects.",
        techStack: ["React", "TypeScript", "Tailwind CSS"],
        repoStructure: `streamlens/\n├── src/data/streams.ts\n├── src/components/CompareMatrix.tsx\n└── src/App.tsx`,
        sampleReadme: `# StreamLens\nInteractive side-by-side comparison of Indian Class 11 streams and university prerequisites.`,
        goodFirstIssues: [
          "Add UCEED and CUET exam dates to timeline view",
          "Add printable PDF summary mode for parents",
        ],
        showcaseTags: ["EdTech", "React", "High School"],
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
        id: "ao-1",
        title: "ATL Marathon & Young Innovators Ideathon",
        organizer: "Atal Innovation Mission",
        category: "Hackathon",
        targetStage: "High School",
        daysLeft: 6,
        prizeOrStipend: "National Mentorship + Certificate",
        matchScore: 94,
        eligibilityReason:
          "Specifically designed for Class 6–12 students pitching real-world prototypes.",
        skillsSharpened: [
          "Visual & Product Thinking",
          "Communication & Writing",
          "Logical Reasoning",
        ],
        bookmarked: true,
        addedToActionPlan: false,
      },
      {
        id: "ao-2",
        title: "Google Code-to-Learn & Junior Build Challenge",
        organizer: "Google for Education",
        category: "Buildathon",
        targetStage: "High School",
        daysLeft: 14,
        prizeOrStipend: "Mentorship + Swag Kit",
        matchScore: 89,
        eligibilityReason:
          "Beginner-friendly Scratch/Python/Web track for high school entrants.",
        skillsSharpened: ["Python Basics", "Web Foundations", "Communication"],
        bookmarked: false,
        addedToActionPlan: false,
      },
    ],
    applications: [
      {
        id: "aa-1",
        company: "ATL Young Innovators Ideathon",
        role: "Student Team Lead",
        location: "National / Online",
        compensation: "Mentorship Track",
        column: "Saved",
        appliedDate: "Saved today",
        matchScore: 94,
      },
    ],
    resumeText: `Aarav Sharma — Class 10 Graduate (94% Aggregate)
Interests: Mathematics, Science Exhibitions, Basic Python
Activities:
- Built a solar water purifier science fair model in Class 9.
- School quiz club member and debate finalist.`,
    resumeScan: null,
    weeklyBriefing: [
      "Complete the 6-question Career Diagnostic on your Dashboard to compare MPC vs MEC fit.",
      "Finish Day 2 of the Python micro-curriculum before starting Class 11 bridge classes.",
      "ATL Young Innovators Ideathon closes in 6 days — check eligibility in Opportunities.",
    ],
    weeklyTasks: [
      {
        id: "awt-1",
        text: "Complete the 6-question Career Diagnostic to lock MPC vs MEC.",
        targetTab: "dashboard",
        done: false,
      },
      {
        id: "awt-2",
        text: "Finish Day 2 Python variables & loops drill (CS50P).",
        targetTab: "roadmap",
        done: false,
      },
      {
        id: "awt-3",
        text: "Check ATL Young Innovators Ideathon eligibility (6 days left).",
        targetTab: "opportunities",
        done: false,
      },
    ],
    copilotMessages: [
      {
        id: "ac1",
        role: "assistant",
        text: "Hi Aarav! Finishing Class 10 is the best moment to plan calmly. Take the 6-question Career Diagnostic on the Dashboard, or ask me directly: 'Should I pick MPC or MEC if I like both math and startups?'",
        timestamp: "Just now",
      },
    ],
  },

  sneha: {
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
      creation_style:
        "An AI model or automation pipeline that analyzes real data",
      work_environment:
        "Structured systems—architect reliable APIs and clean databases",
      risk_appetite: "Top product engineering teams with structured mentorship",
      current_comfort:
        "Built 2–3 projects; ready for system design, scale, and internships",
      impact_goal:
        "Converting internship/portfolio work into a full-time offer",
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
        drill:
          "Send 5 personalized alumni referral notes with portfolio links.",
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
  },
};
