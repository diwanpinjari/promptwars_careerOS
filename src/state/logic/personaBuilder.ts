import {
  CareerRecommendation,
  CustomProfileInput,
  PersonaProfile,
  SimulatorSliders,
} from "../../types/career";
import { DEFAULT_CUSTOM_BENCHMARKS } from "../../config/careerConfig";
import { getAcademicContextForStage } from "../datasets/academics";
import { simulateCareerMatches } from "./readiness";

export function buildCustomPersona(input: CustomProfileInput): PersonaProfile {
  const name = input.name.trim() || "Alex";
  const stage = input.stage || "1st–2nd Year College";
  const weeklyHours = Math.max(4, Math.min(30, input.weeklyHours || 10));
  const interests =
    input.interests.length > 0 ? input.interests : ["Web Apps", "Python", "AI"];

  const sliders: SimulatorSliders = {
    coding: interests.some((i) => /python|code|algo|api|backend|data/i.test(i))
      ? 62
      : 42,
    building: interests.some((i) => /web|app|build|project|ui|react/i.test(i))
      ? 66
      : 45,
    communication: interests.some((i) =>
      /design|business|product|speak|write/i.test(i)
    )
      ? 68
      : 52,
    weeklyHours,
  };

  const baseRecs: CareerRecommendation[] = [
    {
      id: "custom-1",
      title: "Full-Stack AI Product Engineer",
      matchPercentage: 92,
      rationale: `Tailored for ${name} (${stage}, ${weeklyHours} hrs/week) combining ${interests.slice(0, 3).join(", ")} toward building real deployed products.`,
      demandIndex: "+42% Demand · 2026–2030",
      nextMilestone: `Dedicate ${weeklyHours} hrs/week to shipping your first ${interests[0]} mini-project.`,
      branches: ["Frontend & AI UX Systems", "Backend & APIs"],
    },
    {
      id: "custom-2",
      title: "Applied AI & Data Engineer",
      matchPercentage: 87,
      rationale: `Matches your interest in ${interests.join(", ")} with high-growth data and Gemini automation workflows.`,
      demandIndex: "+44% Demand · 2026–2030",
      nextMilestone:
        "Complete 1 Python data pipeline and structured API integration.",
      branches: ["AI Workflows", "Data Engineering"],
    },
    {
      id: "custom-3",
      title: "Product Engineer & UX Builder",
      matchPercentage: 82,
      rationale:
        "Great path if you enjoy user research, clean interfaces, and rapid product launches.",
      demandIndex: "+33% Demand · 2026–2030",
      nextMilestone:
        "Design and ship 1 interactive prototype tested with 3 peers.",
      branches: ["UI Systems", "Product Strategy"],
    },
  ];

  const sim = simulateCareerMatches(sliders, stage, baseRecs);

  return {
    id: "custom",
    name,
    shortLabel: `${name} · Custom`,
    stage,
    headline: input.goal || `Custom ${stage} plan (${weeklyHours} hrs/week)`,
    avatarUrl: "",
    goalSummary: `${input.goal || "Build clarity, projects, and readiness"} (${weeklyHours} hrs/week · Focus: ${interests.join(", ")})`,
    sliders,
    diagnosticCompleted: true,
    diagnosticAnswers: {
      affinity: interests.join(", "),
      impact_goal: input.goal,
    },
    recommendations: sim.recommendations,
    selectedCareerId: sim.recommendations[0].id,
    selectedBranch: sim.recommendations[0].branches[0],
    milestones: [
      {
        id: "cm1",
        phase: "Foundations",
        title: `Core Fundamentals in ${interests[0] ?? "Coding"}`,
        description: `Establish a reliable ${weeklyHours} hrs/week rhythm covering syntax, Git, and core logic.`,
        targetDeadline: "Week 2",
        status: "Not Started",
      },
      {
        id: "cm2",
        phase: "Foundations",
        title: "Build First Small Utility & Push to GitHub",
        description:
          "Publish a clean starter repository with working setup instructions.",
        targetDeadline: "Month 1",
        status: "Not Started",
      },
      {
        id: "cm3",
        phase: "Intermediate Mastery",
        title: "Connect Real APIs & Persistent State",
        description:
          "Build a multi-step interactive workflow with proper error handling.",
        targetDeadline: "Month 3",
        status: "Not Started",
      },
      {
        id: "cm4",
        phase: "Intermediate Mastery",
        title: "Unit Tests & Clean Architecture Refactor",
        description: "Write deterministic tests for your app's core logic.",
        targetDeadline: "Month 4",
        status: "Not Started",
      },
      {
        id: "cm5",
        phase: "Portfolio & Hackathons",
        title: "Enter 1 Hackathon or Buildathon",
        description:
          "Ship a live demo within 48 hours and practice pitching clearly.",
        targetDeadline: "Month 6",
        status: "Not Started",
      },
      {
        id: "cm6",
        phase: "Portfolio & Hackathons",
        title: "Open-Source Contribution & Peer Review",
        description: "Resolve 2 beginner-friendly issues in an active repo.",
        targetDeadline: "Month 8",
        status: "Not Started",
      },
      {
        id: "cm7",
        phase: "Industry Placements",
        title: "Resume XYZ Polish & Flash Mock Interviews",
        description:
          "Quantify project impact and score 80+ across 3 interview turns.",
        targetDeadline: "Month 10",
        status: "Not Started",
      },
      {
        id: "cm8",
        phase: "Industry Placements",
        title: "Apply to Curated Internships & Programs",
        description:
          "Use Role Eligibility Analyzer before submitting each application.",
        targetDeadline: "Month 12",
        status: "Not Started",
      },
    ],
    skills: [
      {
        name: interests[0] || "Core Programming",
        current: 0,
        benchmark: DEFAULT_CUSTOM_BENCHMARKS.primarySkill,
        category: "Primary",
      },
      {
        name: "Problem Solving & Logic",
        current: 0,
        benchmark: DEFAULT_CUSTOM_BENCHMARKS.problemSolving,
        category: "CS Core",
      },
      {
        name: "APIs & Backend Basics",
        current: 0,
        benchmark: DEFAULT_CUSTOM_BENCHMARKS.backendBasics,
        category: "Backend",
      },
      {
        name: "Git & Project Shipping",
        current: 0,
        benchmark: DEFAULT_CUSTOM_BENCHMARKS.gitShipping,
        category: "Engineering",
      },
      {
        name: "Communication & Resume",
        current: 0,
        benchmark: DEFAULT_CUSTOM_BENCHMARKS.communicationResume,
        category: "Readiness",
      },
    ],
    curriculum: [
      {
        day: 1,
        topic: `${interests[0] ?? "Core"} Setup & Git Basics`,
        resourceTitle: "GitHub First Repo Guide",
        resourceType: "Docs",
        drill: "Create a repo and commit a clean README.",
        completed: false,
      },
      {
        day: 2,
        topic: "Breaking Problems Into Small Functions",
        resourceTitle: "Clean Code Basics",
        resourceType: "Practice",
        drill: "Write and test 2 pure helper functions.",
        completed: false,
      },
      {
        day: 3,
        topic: "Building an Interactive UI or CLI Flow",
        resourceTitle: "MDN / Official Quickstart",
        resourceType: "Interactive",
        drill: "Connect form input to live state output.",
        completed: false,
      },
      {
        day: 4,
        topic: "Working With JSON & APIs",
        resourceTitle: "REST API Fundamentals",
        resourceType: "Docs",
        drill: "Fetch and gracefully handle an API error state.",
        completed: false,
      },
      {
        day: 5,
        topic: "Adding Automated Verification Tests",
        resourceTitle: "Node Test Runner Intro",
        resourceType: "Practice",
        drill: "Add 3 assertions to verify core behavior.",
        completed: false,
      },
      {
        day: 6,
        topic: "Writing a Judge-Ready README",
        resourceTitle: "CareerOS README Generator",
        resourceType: "Interactive",
        drill: "Document problem, stack, and local run steps.",
        completed: false,
      },
      {
        day: 7,
        topic: "Weekly Review & Opportunity Pick",
        resourceTitle: "Opportunities Radar",
        resourceType: "Interactive",
        drill: "Add 1 matched hackathon or fellowship to your plan.",
        completed: false,
      },
    ],
    dailyChallenge: {
      id: `dc-custom-${Date.now()}`,
      topic: "Project Shipping Habit",
      question:
        "Before pushing your first hackathon or portfolio repo to GitHub, what is the most important security habit?",
      options: [
        "Verify .env secrets are ignored in .gitignore and API keys stay only on the backend server",
        "Paste your API key inside README.md so judges can copy it easily",
        "Upload node_modules/ directly so npm install isn't needed",
        "Disable all error handling so crashes stay silent",
      ],
      correctIndex: 0,
      explanation:
        "Keeping .env files ignored and holding private API keys on the server protects your account while keeping the repository safe to share publicly.",
      answeredIndex: null,
    },
    projects: [
      {
        id: `cp-1-${Date.now()}`,
        title: `${interests[0] ?? "Smart"} Tracker — Personal Progress & Habit Workbench`,
        level: "Beginner",
        summary: `A practical starter project tailored for ${name} to practice ${interests.join(", ")} with clean state and local persistence.`,
        techStack: ["TypeScript", "React", "Tailwind CSS", "Express"],
        repoStructure: `smart-tracker/\n├── server.ts\n├── src/\n│   ├── state/logic.ts\n│   ├── components/Board.tsx\n│   └── App.tsx\n└── README.md`,
        sampleReadme: `# Smart Tracker\nBuilt by ${name} (${stage}) to practice ${interests.join(", ")}.\n\n## Run Locally\n\`npm install && npm run dev\``,
        goodFirstIssues: [
          "Add filter buttons for completed vs pending items",
          "Write 3 unit tests for progress score calculation",
        ],
        showcaseTags: [stage, interests[0] ?? "Starter", "Clean UX"],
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
        id: "co-1",
        title: "PromptWars x InTheLoop National Buildathon",
        organizer: "InTheLoop & GDG",
        category: "Buildathon",
        targetStage: "All",
        daysLeft: 2,
        prizeOrStipend: "₹2,50,000 Pool + Mentorship",
        matchScore: 91,
        eligibilityReason: `Great fit for ${stage} builders shipping practical AI tools.`,
        skillsSharpened: [interests[0] ?? "Coding", "APIs", "Pitching"],
        bookmarked: false,
        addedToActionPlan: false,
      },
      {
        id: "co-2",
        title: "Open Source Beginner Contributor Sprint",
        organizer: "Community Maintainers",
        category: "Open Source",
        targetStage: "All",
        daysLeft: 11,
        prizeOrStipend: "Mentorship & Portfolio Credit",
        matchScore: 86,
        eligibilityReason: "Ideal for landing your first merged pull request.",
        skillsSharpened: ["Git", "Testing", "Documentation"],
        bookmarked: false,
        addedToActionPlan: false,
      },
    ],
    applications: [],
    resumeText: `${name} — ${stage}\nFocus Areas: ${interests.join(", ")}\nGoal: ${input.goal || "Building real projects and industry readiness"}\nProjects:\n- Working on my first portfolio project with ${interests[0] ?? "modern web tools"}.`,
    resumeScan: null,
    weeklyBriefing: sim.fourWeekPlan.slice(0, 3),
    weeklyTasks: [
      {
        id: "cwt-1",
        text: `Block ${weeklyHours} hrs this week across ${interests.slice(0, 2).join(" & ")}.`,
        targetTab: "roadmap",
        done: false,
      },
      {
        id: "cwt-2",
        text: "Activate your starter Project Blueprint and copy its README.",
        targetTab: "projects",
        done: false,
      },
      {
        id: "cwt-3",
        text: "Pick 1 upcoming hackathon or sprint in Opportunities.",
        targetTab: "opportunities",
        done: false,
      },
    ],
    copilotMessages: [
      {
        id: "cc-1",
        role: "assistant",
        text: `Welcome, ${name}! I built a custom ${weeklyHours} hrs/week plan for your ${stage} stage focusing on ${interests.join(", ")}. Adjust your sliders on the Dashboard anytime or ask me what to tackle first today.`,
        timestamp: "Just now",
      },
    ],
    academicContext: (() => {
      const base = getAcademicContextForStage(stage, weeklyHours);
      if (input.currentTerm) base.currentTerm = input.currentTerm;
      if (input.currentSubjects && input.currentSubjects.length > 0) {
        base.coreSubjects = input.currentSubjects;
      }
      return base;
    })(),
  };
}

export function createEmptyOnboardingPersona(): PersonaProfile {
  return {
    id: "custom",
    name: "New Student",
    shortLabel: "Getting Started",
    stage: "1st Year College (Sem 1–2 / Foundations)",
    headline: "Fresh CareerOS Workspace",
    avatarUrl: "",
    goalSummary:
      "Workspace cleared. Create your personal profile or complete the 6-step diagnostic to generate your tailored career plan.",
    sliders: {
      coding: 50,
      building: 50,
      communication: 50,
      weeklyHours: 10,
    },
    diagnosticCompleted: false,
    diagnosticAnswers: {},
    recommendations: [
      {
        id: "starter-fullstack",
        title: "Full-Stack Cloud & AI Engineer",
        matchPercentage: 0,
        rationale:
          "Complete your 6-step career diagnostic or create your profile to rank career matches for your strengths.",
        demandIndex: "+40% Demand · 2026–2030",
        nextMilestone: "Complete diagnostic or create your profile.",
        branches: ["Frontend & AI UX Systems", "Backend & Distributed APIs"],
      },
      {
        id: "starter-ai",
        title: "Applied AI & Systems Engineer",
        matchPercentage: 0,
        rationale:
          "Complete your diagnostic to see personalized stream and project recommendations.",
        demandIndex: "+44% Demand · 2026–2030",
        nextMilestone: "Complete diagnostic or create your profile.",
        branches: ["AI Agents & RAG", "Data Pipelines"],
      },
      {
        id: "starter-design",
        title: "Product Engineer & AI UX Designer",
        matchPercentage: 0,
        rationale:
          "Complete your diagnostic to calibrate design vs. engineering paths.",
        demandIndex: "+33% Demand · 2026–2030",
        nextMilestone: "Complete diagnostic or create your profile.",
        branches: ["Design Systems & Frontend", "AI Product Strategy"],
      },
    ],
    selectedCareerId: "starter-fullstack",
    selectedBranch: "Frontend & AI UX Systems",
    milestones: [],
    skills: [
      {
        name: "Core Programming",
        current: 0,
        benchmark: 80,
        category: "Core",
      },
      {
        name: "Problem Solving & Logic",
        current: 0,
        benchmark: 75,
        category: "CS Core",
      },
      {
        name: "Git & Project Shipping",
        current: 0,
        benchmark: 75,
        category: "Engineering",
      },
    ],
    curriculum: [],
    dailyChallenge: {
      id: "dc-empty",
      topic: "Engineering Fundamentals",
      question:
        "Before pushing your first hackathon or portfolio repo to GitHub, what is the most important security habit?",
      options: [
        "Keep .env secrets out of git and hold API keys only on the backend server",
        "Paste your API key inside README.md so anyone can test it",
        "Commit node_modules/ so npm install is skipped",
        "Silence all network errors in client code",
      ],
      correctIndex: 0,
      explanation:
        "Keeping private credentials on the server protects your account and lets you share public portfolio repositories safely.",
      answeredIndex: null,
    },
    projects: [],
    opportunities: [],
    applications: [],
    resumeText: "",
    resumeScan: null,
    weeklyBriefing: [],
    weeklyTasks: [],
    copilotMessages: [
      {
        id: "empty-welcome",
        role: "assistant",
        text: "Your workspace has been reset cleanly. Click 'Create My Profile' or finish the 6-step diagnostic to build your plan from scratch.",
        timestamp: "Now",
      },
    ],
    academicContext: getAcademicContextForStage(
      "1st Year College (Sem 1–2 / Foundations)",
      10
    ),
  };
}
