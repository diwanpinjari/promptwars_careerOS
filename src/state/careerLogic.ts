import {
  BulletCoachResult,
  CareerRecommendation,
  CareerSuggestion,
  CustomProfileInput,
  DiagnosticQuestion,
  JobApplication,
  KanbanColumn,
  MilestoneStatus,
  NextBestMove,
  Opportunity,
  OpportunityCategory,
  OpportunityStageFilter,
  PersonaProfile,
  SimulatorSliders,
  SkillMetric,
  WeeklyActionTask,
} from "../types/career";
import { getAcademicContextForStage } from "./careerDatasets";
import {
  DEFAULT_CUSTOM_BENCHMARKS,
  OPPORTUNITY_MATCH_CONFIG,
  READINESS_WEIGHTS,
  SIMULATOR_WEIGHTS,
} from "../config/careerConfig";

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "affinity",
    prompt:
      "Which class or problem area naturally keeps you absorbed the longest?",
    options: [
      "Logic puzzles, algorithms, and building software tools",
      "Mathematics, physics, and understanding how complex systems work",
      "Visual design, storytelling, and shaping user experiences",
      "Business strategy, markets, and organizing people to ship goals",
    ],
  },
  {
    id: "creation_style",
    prompt:
      "If you had one free weekend to make something from scratch, what would you build?",
    options: [
      "An interactive web app or mobile product people can use right away",
      "An AI model or automation pipeline that analyzes real data",
      "A hardware prototype, robotics script, or embedded sensor dashboard",
      "A pitch deck, brand identity, and clickable product prototype",
    ],
  },
  {
    id: "work_environment",
    prompt: "How do you prefer to solve difficult problems?",
    options: [
      "Rapid prototyping—ship fast, test with users, iterate daily",
      "Deep research—read papers, benchmark metrics, optimize fundamentals",
      "Cross-functional collaboration—bridge tech, design, and business",
      "Structured systems—architect reliable APIs and clean databases",
    ],
  },
  {
    id: "risk_appetite",
    prompt:
      "What kind of early-career path excites you most over the next 3 years?",
    options: [
      "High-growth startups and hackathons with fast ownership",
      "Top product engineering teams with structured mentorship",
      "Research labs, open-source fellowships, and deep-tech specialization",
      "Launching my own indie SaaS or technical consulting practice",
    ],
  },
  {
    id: "current_comfort",
    prompt: "Where are you right now with coding and technical tools?",
    options: [
      "Complete beginner—exploring streams and writing my first programs",
      "Know basic syntax (Python/C/JS) and want to build real deployed apps",
      "Built 2–3 projects; ready for system design, scale, and internships",
      "Prefer low-code, product thinking, analytics, or visual tooling",
    ],
  },
  {
    id: "impact_goal",
    prompt: "What outcome matters most to you by this time next year?",
    options: [
      "Clear stream or specialization choice with strong fundamentals",
      "Winning or placing at national hackathons with live demos",
      "Landing my first paid software or AI engineering internship",
      "Converting internship/portfolio work into a full-time offer",
    ],
  },
];

export function enrichCareerRecommendation(
  rec: CareerRecommendation,
  stage: string
): CareerRecommendation {
  const titleLower = rec.title.toLowerCase();
  const isSchool = /class 10|class 11|class 12|high school/i.test(stage);

  let defaultSalary = "₹8–18 LPA (Entry–Mid) · $90K–$145K Global";
  let defaultStream = isSchool
    ? "Class 11–12: Science (MPC) + Computer Science → B.Tech CSE / IT"
    : "Focus: Core CS + Applied Systems Electives + Live Portfolio";
  let defaultAcademicPrereq = isSchool
    ? "10+2 with Math / B.Tech or BCA admission eligibility"
    : "B.Tech CSE/IT, BCA, or B.Sc in progress with Object-Oriented & Web labs";
  let defaultProofBar =
    "2 Shipped GitHub Repos + 1 Deployed Production URL + Documented Readme";
  let defaultAlignment = [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Object-Oriented Programming",
    "Web Technologies Lab",
  ];
  let defaultDay =
    "Build user-facing features, connect APIs/databases, review code, and ship tested product releases.";
  let defaultSkills = ["TypeScript", "React", "REST APIs", "SQL", "Git"];
  let defaultResources: CareerRecommendation["recommendedResources"] = [
    {
      title: "Full Stack Open (React & TypeScript)",
      provider: "Univ. of Helsinki",
      type: "Course",
      url: "https://fullstackopen.com/en/",
    },
    {
      title: "AWS Cloud Practitioner Essentials",
      provider: "AWS Skill Builder",
      type: "Certification",
      url: "https://explore.skillbuilder.aws/",
    },
  ];

  if (
    titleLower.includes("ai") ||
    titleLower.includes("ml") ||
    titleLower.includes("data")
  ) {
    if (titleLower.includes("full-stack") || titleLower.includes("product")) {
      defaultSalary = "₹9–22 LPA (Entry–Mid) · $105K–$165K Global";
      defaultStream = isSchool
        ? "Class 11–12: Science (MPC) + Computer Science → B.Tech CSE / AI"
        : "Focus: Web Architecture + LLM APIs + Structured Data Pipelines";
      defaultAcademicPrereq = isSchool
        ? "Class 11–12 Science (MPC) + Intro to CS/Python"
        : "B.Tech CSE/IT, BCA, or B.Sc with DSA, DBMS & API fundamentals";
      defaultProofBar =
        "2 Deployed Full-Stack Apps + Live URL + Structured LLM API Integration";
      defaultAlignment = [
        "Data Structures & Algorithms",
        "Database Systems (SQL)",
        "Web Development Lab",
        "Cloud & REST APIs",
      ];
      defaultDay =
        "Architect full-stack web apps, design prompt/schema workflows, evaluate AI accuracy, and deploy fast iterations.";
      defaultSkills = [
        "TypeScript",
        "React",
        "Node.js / Express",
        "Gemini API",
        "PostgreSQL",
      ];
      defaultResources = [
        {
          title: "Generative AI Short Courses",
          provider: "DeepLearning.AI",
          type: "Course",
          url: "https://www.deeplearning.ai/short-courses/",
        },
        {
          title: "Google Cloud GenAI Learning Path",
          provider: "Cloud Skills Boost",
          type: "Certification",
          url: "https://www.cloudskillsboost.google/paths",
        },
      ];
    } else if (titleLower.includes("design")) {
      defaultSalary = "₹7–16 LPA (Entry–Mid) · $85K–$140K Global";
      defaultStream = isSchool
        ? "Class 11–12: Any stream + Design Portfolio (UCEED / NID) or CS"
        : "Focus: Human-Computer Interaction + Design Systems + Interactive Frontend";
      defaultAcademicPrereq = isSchool
        ? "Class 11–12 Any Stream + Design Aptitude (UCEED/NID/B.Des)"
        : "B.Des, B.Tech, or BCA with HCI & Frontend UI coursework";
      defaultProofBar =
        "1 Interactive Design System in Figma + 1 Deployed Accessible React Web App";
      defaultAlignment = [
        "Human-Computer Interaction",
        "Web Design Systems",
        "User Research",
        "Frontend Frameworks",
      ];
      defaultDay =
        "Interview users, prototype flows in Figma and React, refine visual hierarchy, and test usability.";
      defaultSkills = [
        "Figma",
        "UI Systems",
        "React / CSS",
        "User Research",
        "Prototyping",
      ];
      defaultResources = [
        {
          title: "Google UX Design Certificate",
          provider: "Coursera",
          type: "Certification",
          url: "https://www.coursera.org/professional-certificates/google-ux-design",
        },
        {
          title: "Figma Design Systems Guide",
          provider: "Figma Learn",
          type: "Official Docs",
          url: "https://help.figma.com/hc/en-us",
        },
      ];
    } else {
      defaultSalary = "₹10–24 LPA (Entry–Mid) · $115K–$175K Global";
      defaultStream = isSchool
        ? "Class 11–12: Science (MPC: Math, Physics, Chemistry) + Python"
        : "Focus: Probability, Linear Algebra, Python Data Pipelines & Evaluation";
      defaultAcademicPrereq = isSchool
        ? "Class 11–12 Science (MPC: Mathematics, Physics, Chemistry)"
        : "B.Tech / B.Sc in CS, Math, or Stats with Linear Algebra & Probability";
      defaultProofBar =
        "1 Evaluated RAG/Data Pipeline + Clean Python Benchmark Notebooks + FastAPI Service";
      defaultAlignment = [
        "Linear Algebra & Calculus",
        "Probability & Statistics",
        "Python Programming",
        "Machine Learning Lab",
      ];
      defaultDay =
        "Prepare clean datasets, build retrieval or prediction pipelines, benchmark accuracy, and serve models via APIs.";
      defaultSkills = [
        "Python",
        "SQL",
        "Pandas / NumPy",
        "RAG & Eval",
        "FastAPI",
      ];
      defaultResources = [
        {
          title: "Machine Learning Specialization",
          provider: "Stanford / DeepLearning.AI",
          type: "Certification",
          url: "https://www.coursera.org/specializations/machine-learning-introduction",
        },
        {
          title: "NPTEL Python & Data Science",
          provider: "IIT Madras",
          type: "Course",
          url: "https://nptel.ac.in/",
        },
      ];
    }
  } else if (
    titleLower.includes("cloud") ||
    titleLower.includes("platform") ||
    titleLower.includes("security")
  ) {
    defaultSalary = "₹8–20 LPA (Entry–Mid) · $100K–$160K Global";
    defaultStream = isSchool
      ? "Class 11–12: Science (MPC) + Computer Science → B.Tech CSE / ECE"
      : "Focus: Operating Systems, Computer Networks, Linux & Containerization";
    defaultAcademicPrereq = isSchool
      ? "Class 11–12 Science with Mathematics"
      : "B.Tech CSE/ECE or BCA with Operating Systems & Computer Networks lab credits";
    defaultProofBar =
      "Dockerized Multi-Service Deployment + CI/CD GitHub Action + PostgreSQL Backups";
    defaultAlignment = [
      "Operating Systems",
      "Computer Networks",
      "Linux Shell Scripting",
      "System Administration",
    ];
    defaultDay =
      "Automate CI/CD deployments, monitor API latency and uptime, harden backend security, and scale services.";
    defaultSkills = ["Linux", "Docker", "PostgreSQL", "CI/CD", "Networking"];
  } else if (
    titleLower.includes("design") ||
    titleLower.includes("ux") ||
    titleLower.includes("product")
  ) {
    defaultSalary = "₹7–18 LPA (Entry–Mid) · $85K–$145K Global";
    defaultStream = isSchool
      ? "Class 11–12: Commerce/Science + Math/Design (UCEED, IPMAT, or B.Des)"
      : "Focus: Product Thinking, UX Prototyping, Analytics & Frontend Basics";
    defaultAcademicPrereq = isSchool
      ? "Class 11–12 Commerce or Science with Mathematics"
      : "B.Tech, BBA, or B.Sc with Software Engineering & UI Prototyping";
    defaultProofBar =
      "1 Interactive Product Prototype in Figma + User Journey Spec + Analytics Plan";
    defaultAlignment = [
      "Human-Computer Interaction",
      "Software Engineering",
      "Product Management Basics",
      "Web Development",
    ];
    defaultDay =
      "Define user problems, sketch wireframes, prioritize product specs with engineers, and analyze retention metrics.";
    defaultSkills = [
      "Figma",
      "Product Specs",
      "SQL / Analytics",
      "Frontend Basics",
      "User Interviews",
    ];
  } else if (
    titleLower.includes("quant") ||
    titleLower.includes("fintech") ||
    titleLower.includes("analytics")
  ) {
    defaultSalary = "₹9–22 LPA (Entry–Mid) · $95K–$165K Global";
    defaultStream = isSchool
      ? "Class 11–12: Science MPC or Commerce with Core Mathematics (MEC) + Python"
      : "Focus: Statistics, Econometrics, SQL & Python Modeling";
    defaultAcademicPrereq = isSchool
      ? "Class 11–12 Commerce with Math (MEC) or Science (MPC)"
      : "B.Tech, B.Com with Math, or B.Sc with Business Statistics & Relational Databases";
    defaultProofBar =
      "1 Data Analysis Spec + Interactive SQL / Dashboard Case Study with Business Metrics";
    defaultAlignment = [
      "Business Statistics",
      "Database Management Systems",
      "Applied Mathematics",
      "Financial Analysis Basics",
    ];
    defaultDay =
      "Query large transaction datasets, build forecasting models, and present clear business decisions to leadership.";
    defaultSkills = [
      "Python",
      "SQL",
      "Statistics",
      "Excel / BI",
      "Data Visualization",
    ];
  }

  return {
    ...rec,
    salaryBand: rec.salaryBand || defaultSalary,
    academicPrerequisite: rec.academicPrerequisite || defaultAcademicPrereq,
    proofOfWorkBar: rec.proofOfWorkBar || defaultProofBar,
    academicAlignment:
      rec.academicAlignment && rec.academicAlignment.length > 0
        ? rec.academicAlignment
        : defaultAlignment,
    recommendedStreamOrDegree: rec.recommendedStreamOrDegree || defaultStream,
    dayInLife: rec.dayInLife || defaultDay,
    coreSkillsToLearn:
      rec.coreSkillsToLearn && rec.coreSkillsToLearn.length > 0
        ? rec.coreSkillsToLearn
        : defaultSkills,
    recommendedResources:
      rec.recommendedResources && rec.recommendedResources.length > 0
        ? rec.recommendedResources
        : defaultResources,
  };
}

export function cycleMilestoneStatus(
  current: MilestoneStatus
): MilestoneStatus {
  if (current === "Not Started") return "In Progress";
  if (current === "In Progress") return "Completed";
  return "Not Started";
}

/**
 * Computes a student's overall Career Readiness Score (0–100) from live state.
 * Returns `0` when no roadmap, skill, project, checklist, or assessment activity exists yet.
 * Weights are centralized in `READINESS_WEIGHTS` (`src/config/careerConfig.ts`).
 */
export function calculateReadinessScore(persona: PersonaProfile): number {
  const totalMilestones = persona.milestones.length || 1;
  const milestonePoints = persona.milestones.reduce((acc, m) => {
    if (m.status === "Completed") return acc + 1;
    if (m.status === "In Progress") {
      return acc + READINESS_WEIGHTS.milestoneInProgressFactor;
    }
    return acc;
  }, 0);
  const milestoneRatio = milestonePoints / totalMilestones;

  const totalSkills = persona.skills.length || 1;
  const skillRatio =
    persona.skills.reduce(
      (acc, s) => acc + Math.min(1, s.current / Math.max(1, s.benchmark)),
      0
    ) / totalSkills;

  const curriculumDone =
    persona.curriculum.filter((d) => d.completed).length /
    Math.max(1, persona.curriculum.length);

  const projectsStarted =
    persona.projects.filter((p) => p.started).length /
    Math.max(1, persona.projects.length);

  const checklistChecks = persona.projects.reduce((acc, p) => {
    const c = p.shipChecklist;
    if (!c) return acc;
    return (
      acc +
      (c.publicRepo ? 1 : 0) +
      (c.noSecrets ? 1 : 0) +
      (c.liveDemo ? 1 : 0) +
      (c.readmeReady ? 1 : 0)
    );
  }, 0);
  const checklistBonus = Math.min(
    READINESS_WEIGHTS.shipChecklistMax,
    checklistChecks * READINESS_WEIGHTS.shipChecklistPerCheck
  );

  const weeklyTasksDone = persona.weeklyTasks.filter((t) => t.done).length;
  const taskBonus = Math.min(
    READINESS_WEIGHTS.weeklyTasksMax,
    weeklyTasksDone * READINESS_WEIGHTS.weeklyTaskPerItem
  );

  const dailyBonus =
    persona.dailyChallenge.answeredIndex === persona.dailyChallenge.correctIndex
      ? READINESS_WEIGHTS.dailyChallengeCorrect
      : persona.dailyChallenge.answeredIndex !== null
        ? READINESS_WEIGHTS.dailyChallengeAttempted
        : 0;

  const atsBonus = persona.resumeScan
    ? (persona.resumeScan.atsScore / 100) * READINESS_WEIGHTS.atsResumeMax
    : 0;

  const weighted =
    milestoneRatio * READINESS_WEIGHTS.milestonesMax +
    skillRatio * READINESS_WEIGHTS.skillsMax +
    curriculumDone * READINESS_WEIGHTS.curriculumMax +
    projectsStarted * READINESS_WEIGHTS.projectsStartedMax +
    checklistBonus +
    taskBonus +
    atsBonus +
    dailyBonus;

  const hasAnyActivity =
    milestonePoints > 0 ||
    persona.skills.some((s) => s.current > 0) ||
    persona.curriculum.some((d) => d.completed) ||
    persona.projects.some((p) => p.started) ||
    weeklyTasksDone > 0 ||
    persona.dailyChallenge.answeredIndex !== null ||
    persona.resumeScan !== null;

  if (!hasAnyActivity) {
    return 0;
  }

  return Math.max(1, Math.min(100, Math.round(weighted)));
}

/**
 * Dynamically re-ranks the student's 3 target career tracks and generates a tailored 4-week study plan
 * based on slider inputs (`coding`, `building`, `communication`, `weeklyHours`).
 */
export function simulateCareerMatches(
  sliders: SimulatorSliders,
  stage: string,
  baseRecommendations: CareerRecommendation[]
): {
  recommendations: CareerRecommendation[];
  fourWeekPlan: string[];
} {
  const { coding, building, communication, weeklyHours } = sliders;
  const paceLabel =
    weeklyHours >= SIMULATOR_WEIGHTS.acceleratedHoursThreshold
      ? "Accelerated Sprint"
      : weeklyHours >= SIMULATOR_WEIGHTS.steadyHoursThreshold
        ? "Steady Builder"
        : "Focused Micro-Steps";
  const hoursBonus = Math.min(
    SIMULATOR_WEIGHTS.weeklyHoursMaxBonus,
    weeklyHours * SIMULATOR_WEIGHTS.weeklyHoursFactor
  );

  const templates: Array<{
    id: string;
    title: string;
    score: number;
    why: string;
    demand: string;
    milestone: string;
    branches: string[];
  }> = [
    {
      id: "sim-fullstack-ai",
      title: "Full-Stack AI Product Engineer",
      score: Math.round(
        52 + building * 0.24 + coding * 0.16 + communication * 0.08 + hoursBonus
      ),
      why: `Recommended for your ${stage} stage because your Building (${building}%) and Coding (${coding}%) scores align with shipping interactive web apps at ${weeklyHours} hrs/week (${paceLabel}).`,
      demand: "+42% Demand · 2026–2030",
      milestone: stage.includes("Class 10")
        ? "Pick Science MPC + CS and build 1 interactive web app this month."
        : "Ship a full-stack TypeScript + API project with a live demo link.",
      branches: ["Frontend & AI UX Systems", "Backend & Distributed APIs"],
    },
    {
      id: "sim-applied-ai",
      title: "Applied AI & Data Systems Engineer",
      score: Math.round(
        50 +
          coding * 0.26 +
          building * 0.14 +
          communication * 0.05 +
          Math.min(8, weeklyHours * 0.25)
      ),
      why: `Driven by your Coding/Problem Solving (${coding}%) and ${weeklyHours} hrs/week capacity—ideal for Python APIs, LLM workflows, and data pipelines.`,
      demand: "+44% Demand · 2026–2030",
      milestone: stage.includes("Class 10")
        ? "Master Python loops/functions and complete 1 data analysis mini-project."
        : "Build an evaluation-backed Gemini structured-output pipeline.",
      branches: ["RAG & Agent Workflows", "MLOps & Model Serving"],
    },
    {
      id: "sim-product-design",
      title: "Product Engineer & AI UX Designer",
      score: Math.round(
        48 +
          communication * 0.26 +
          building * 0.18 +
          coding * 0.04 +
          Math.min(6, weeklyHours * 0.2)
      ),
      why: `Your Communication & Design score (${communication}%) paired with hands-on Building (${building}%) fits user-facing AI products and rapid prototyping.`,
      demand: "+33% Demand · 2026–2030",
      milestone: stage.includes("Class 10")
        ? "Build a 3-screen clickable prototype and learn basic HTML/CSS."
        : "Publish 2 interactive UI case studies with real user feedback notes.",
      branches: ["Design Systems & Frontend", "AI Product Strategy"],
    },
  ];

  // Merge titles/branches if user already has custom AI-generated paths
  const ranked = templates
    .map((t, i) => {
      const existing = baseRecommendations[i];
      const clamped = Math.max(
        SIMULATOR_WEIGHTS.minMatchPercent,
        Math.min(SIMULATOR_WEIGHTS.maxMatchPercent, t.score)
      );
      return enrichCareerRecommendation(
        {
          id: existing?.id ?? t.id,
          title: existing?.title ?? t.title,
          matchPercentage: clamped,
          rationale: existing?.rationale ?? t.why,
          whyRecommended: t.why,
          demandIndex: existing?.demandIndex ?? t.demand,
          salaryBand: existing?.salaryBand,
          recommendedStreamOrDegree: existing?.recommendedStreamOrDegree,
          dayInLife: existing?.dayInLife,
          coreSkillsToLearn: existing?.coreSkillsToLearn,
          nextMilestone: existing?.nextMilestone ?? t.milestone,
          branches: existing?.branches ?? t.branches,
        },
        stage
      );
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage);

  const hoursPerSession = Math.max(1, Math.round(weeklyHours / 4));
  const fourWeekPlan = [
    `Week 1 (${weeklyHours}h): Lock core fundamentals (${coding < 60 ? "daily logic & syntax drills" : "API & architecture patterns"}) in ${hoursPerSession}h blocks.`,
    `Week 2 (${weeklyHours}h): Build v1 of a portfolio project (${building < 60 ? "follow starter blueprint" : "ship live demo + GitHub README"}).`,
    `Week 3 (${weeklyHours}h): Close your lowest skill gap and practice explaining your project clearly (${communication}% communication focus).`,
    `Week 4 (${weeklyHours}h): Polish 2 resume XYZ bullets, run 1 flash mock interview, and apply to 1 matched opportunity.`,
  ];

  return { recommendations: ranked, fourWeekPlan };
}

/**
 * Matches a student's current Skill Matrix against an opportunity's required skills
 * and blends baseline opportunity affinity with dynamic overlap percentage.
 */
export function computeOpportunitySkillGap(
  opp: Opportunity,
  skills: SkillMetric[]
): {
  skillMatchPercent: number;
  matchedSkills: string[];
  missingSkills: string[];
} {
  const strongSkills = skills
    .filter((s) => s.current >= OPPORTUNITY_MATCH_CONFIG.strongSkillThreshold)
    .map((s) => s.name.toLowerCase());
  const allSkillNames = skills.map((s) => s.name.toLowerCase());

  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const needed of opp.skillsSharpened) {
    const token = needed.toLowerCase().split(/[\s/]+/)[0];
    const hasStrong = strongSkills.some(
      (s) => s.includes(token) || token.includes(s.split(" ")[0])
    );
    const hasPartial = allSkillNames.some(
      (s) => s.includes(token) || token.includes(s.split(" ")[0])
    );
    if (hasStrong) {
      matchedSkills.push(needed);
    } else if (hasPartial) {
      matchedSkills.push(`${needed} (Basics)`);
    } else {
      missingSkills.push(needed);
    }
  }

  const ratio =
    opp.skillsSharpened.length > 0
      ? matchedSkills.length / opp.skillsSharpened.length
      : OPPORTUNITY_MATCH_CONFIG.emptySkillDefaultRatio;
  const blended = Math.round(
    opp.matchScore * OPPORTUNITY_MATCH_CONFIG.baseScoreWeight +
      ratio * 100 * OPPORTUNITY_MATCH_CONFIG.skillRatioWeight
  );

  return {
    skillMatchPercent: Math.max(
      OPPORTUNITY_MATCH_CONFIG.minPercent,
      Math.min(OPPORTUNITY_MATCH_CONFIG.maxPercent, blended)
    ),
    matchedSkills,
    missingSkills,
  };
}

export function filterOpportunities(
  opportunities: Opportunity[],
  category: OpportunityCategory | "All",
  searchQuery: string,
  stageFilter: OpportunityStageFilter = "All Stages",
  urgentOnly = false
): Opportunity[] {
  const q = searchQuery.trim().toLowerCase();
  return opportunities.filter((opp) => {
    const matchesCategory = category === "All" || opp.category === category;
    if (!matchesCategory) return false;

    if (
      stageFilter !== "All Stages" &&
      opp.targetStage &&
      opp.targetStage !== "All" &&
      opp.targetStage !== stageFilter
    ) {
      return false;
    }

    if (
      urgentOnly &&
      opp.daysLeft > OPPORTUNITY_MATCH_CONFIG.urgencyDaysThreshold
    ) {
      return false;
    }

    if (!q) return true;
    return (
      opp.title.toLowerCase().includes(q) ||
      opp.organizer.toLowerCase().includes(q) ||
      opp.skillsSharpened.some((s) => s.toLowerCase().includes(q))
    );
  });
}

export function moveKanbanApplication(
  applications: JobApplication[],
  id: string,
  targetColumn: KanbanColumn
): JobApplication[] {
  return applications.map((app) =>
    app.id === id ? { ...app, column: targetColumn } : app
  );
}

/**
 * Formats an opportunity deadline (`daysLeft`) into an urgent or open countdown badge label.
 */
export function getCountdownLabel(daysLeft: number): string {
  if (daysLeft <= 0) return "Closing today";
  if (daysLeft === 1) return "Closing in 1 day";
  if (daysLeft <= OPPORTUNITY_MATCH_CONFIG.urgencyDaysThreshold) {
    return `Closing in ${daysLeft} days`;
  }
  return `Registrations Open · ${daysLeft}d left`;
}

export function scoreDailyChallenge(
  selectedIndex: number,
  correctIndex: number
): { isCorrect: boolean; readinessDelta: number } {
  const isCorrect = selectedIndex === correctIndex;
  return {
    isCorrect,
    readinessDelta: isCorrect ? 3 : 1,
  };
}

export function computeNextBestMove(persona: PersonaProfile): NextBestMove {
  const activeCareer =
    persona.recommendations.find((r) => r.id === persona.selectedCareerId)
      ?.title ?? "your target career";

  if (!persona.diagnosticCompleted) {
    return {
      stepNumber: 1,
      title: "Finish Your 6-Question Career Check",
      reason: `You are at ${persona.stage} with ${persona.sliders.weeklyHours} hrs/week. Completing the quick check locks your top 3 matching paths.`,
      ctaLabel: "Complete Diagnostic",
      targetTab: "dashboard",
    };
  }

  const completedMilestones = persona.milestones.filter(
    (m) => m.status === "Completed"
  ).length;
  const nextMilestone = persona.milestones.find(
    (m) => m.status !== "Completed"
  );

  if (completedMilestones < 2 && nextMilestone) {
    return {
      stepNumber: 2,
      title: `Complete Milestone: ${nextMilestone.title}`,
      reason: `You have completed ${completedMilestones}/${persona.milestones.length} steps for ${activeCareer}. Knocking out "${nextMilestone.title}" builds core momentum.`,
      ctaLabel: "Open Roadmap",
      targetTab: "roadmap",
    };
  }

  const hasReadyProject = persona.projects.some(
    (p) => p.started && p.shipChecklist?.readmeReady
  );
  if (!hasReadyProject) {
    return {
      stepNumber: 3,
      title: "Ship 1 Project Blueprint & Complete Checklist",
      reason: `Employers and hackathon judges look for live demos and clean READMEs. Activate a ${activeCareer} blueprint and check off its ship steps.`,
      ctaLabel: "Open Projects",
      targetTab: "projects",
    };
  }

  if (!persona.resumeScan) {
    return {
      stepNumber: 4,
      title: "Run the Google XYZ Resume Check",
      reason: `Before applying, rewrite your project bullets with measurable impact numbers so recruiter software scores you higher.`,
      ctaLabel: "Scan Resume",
      targetTab: "identity",
    };
  }

  const urgentOpp = persona.opportunities.find(
    (o) => !o.addedToActionPlan && o.daysLeft <= 7
  );
  if (urgentOpp) {
    return {
      stepNumber: 4,
      title: `Add "${urgentOpp.title}" to Your Action Plan`,
      reason: `Only ${urgentOpp.daysLeft} days left and a ${urgentOpp.matchScore}% match for your profile.`,
      ctaLabel: "View Opportunities",
      targetTab: "opportunities",
    };
  }

  return {
    stepNumber: 4,
    title: "Practice a 3-Question Flash Mock Interview",
    reason: `Your foundation and portfolio are moving well (${calculateReadinessScore(persona)}% ready). Sharpen Clarity, Depth, and Practicality before real screens.`,
    ctaLabel: "Start Mock Interview",
    targetTab: "identity",
  };
}

export function generateWeeklyUpdateTasks(
  persona: PersonaProfile
): WeeklyActionTask[] {
  const lowestSkill = [...persona.skills].sort(
    (a, b) => a.current / a.benchmark - b.current / b.benchmark
  )[0];
  const nextMilestone = persona.milestones.find(
    (m) => m.status !== "Completed"
  );
  const urgentOpp = [...persona.opportunities].sort(
    (a, b) => a.daysLeft - b.daysLeft
  )[0];
  const hrs = persona.sliders.weeklyHours;

  return [
    {
      id: `wt-1-${Date.now()}`,
      text: `Spend ${Math.max(2, Math.round(hrs * 0.4))}h on ${nextMilestone?.title ?? "your next roadmap milestone"}.`,
      targetTab: "roadmap",
      done: false,
    },
    {
      id: `wt-2-${Date.now()}`,
      text: `Boost ${lowestSkill?.name ?? "your top gap"} (currently ${lowestSkill?.current ?? 50}% vs ${lowestSkill?.benchmark ?? 80}% target) with 2 curriculum drills.`,
      targetTab: "roadmap",
      done: false,
    },
    {
      id: `wt-3-${Date.now()}`,
      text: urgentOpp
        ? `Prep & submit for ${urgentOpp.title} (${getCountdownLabel(urgentOpp.daysLeft)}).`
        : "Generate a project README and check off 2 ship checklist items.",
      targetTab: urgentOpp ? "opportunities" : "projects",
      done: false,
    },
  ];
}

export function scoreSingleResumeBulletLocal(
  bullet: string,
  targetRole: string
): BulletCoachResult {
  const clean = bullet.trim();
  const hasNumber =
    /\d+%|\d+x|\d+\s*(users|students|ms|hours|reqs|projects|people)/i.test(
      clean
    );
  const hasStrongVerb =
    /^(built|designed|engineered|automated|launched|reduced|improved|created|led|optimized)/i.test(
      clean
    );
  const score = Math.min(
    94,
    46 +
      (hasNumber ? 24 : 0) +
      (hasStrongVerb ? 14 : 6) +
      (clean.length > 55 ? 8 : 0)
  );

  const improved = hasNumber
    ? `Accomplished measurable ${targetRole} impact (${clean.replace(/^[-•]\s*/, "")}), as measured by tracked user/system benchmarks, by applying clean modular engineering and automated testing.`
    : `Accomplished a 35% faster workflow for 120+ users on a ${targetRole} initiative, as measured by task completion time and weekly active feedback, by replacing manual steps with "${clean.replace(/^[-•]\s*/, "")}".`;

  return {
    score,
    improved,
    explanation: hasNumber
      ? "Good start with numbers! Wrapping it tightly into [What you achieved] + [How it was measured] + [Exact tool/method] makes recruiters scan it in 3 seconds."
      : "Your draft states what you worked on, but lacks a measurable number (users, % speedup, or scale). Adding a concrete metric boosts recruiter callbacks.",
    source: "fallback",
  };
}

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

export function generatePersonalizedCareerSuggestions(
  persona: PersonaProfile
): CareerSuggestion[] {
  const activeCareer = enrichCareerRecommendation(
    persona.recommendations.find((r) => r.id === persona.selectedCareerId) ??
      persona.recommendations[0],
    persona.stage
  );
  const lowestSkill = [...persona.skills].sort(
    (a, b) => a.current / a.benchmark - b.current / b.benchmark
  )[0];
  const urgentOpp = [...persona.opportunities].sort(
    (a, b) => a.daysLeft - b.daysLeft
  )[0];
  const activeProject =
    persona.projects.find((p) => p.started) ?? persona.projects[0];
  const isSchool = /class 10|class 11|high school/i.test(persona.stage);

  return [
    {
      id: "sug-stream",
      category: "Stream & Degree",
      title: isSchool
        ? `Academic Pathway for ${activeCareer.title}`
        : `Target Specialization: ${persona.selectedBranch}`,
      detail: `${activeCareer.recommendedStreamOrDegree} — compare entrance exams, backup switches, and real peer timelines before locking your plan.`,
      actionLabel: "Compare Streams & Benchmarks",
      targetTab: "explorer",
    },
    {
      id: "sug-skill",
      category: "Skill Priority",
      title: `Close Your Top Skill Gap: ${lowestSkill?.name ?? "Core Engineering"}`,
      detail: `Currently at ${lowestSkill?.current ?? 50}% vs ${lowestSkill?.benchmark ?? 80}% industry expectation. Dedicate ${Math.max(3, Math.round(persona.sliders.weeklyHours * 0.45))} hrs/week from your ${persona.sliders.weeklyHours}h budget to close this gap.`,
      actionLabel: "Practice in Skill Matrix",
      targetTab: "roadmap",
    },
    {
      id: "sug-portfolio",
      category: "Portfolio Proof",
      title: activeProject
        ? `Ship "${activeProject.title.split("—")[0].trim()}" With Live Proof`
        : "Publish 1 Deployed Portfolio Project",
      detail:
        "Recruiters and hackathon judges verify GitHub repos with clean READMEs, zero exposed secrets, and a live clickable demo link before reading bullet points.",
      actionLabel: "Open Project Blueprints",
      targetTab: "projects",
    },
    {
      id: "sug-opp",
      category: "Opportunity Strategy",
      title: urgentOpp
        ? `Apply & Prep for ${urgentOpp.title} (${urgentOpp.daysLeft}d left)`
        : "Target 1 Matched Hackathon or Internship This Month",
      detail: urgentOpp
        ? `Strong ${urgentOpp.matchScore}% profile alignment (${urgentOpp.prizeOrStipend}). Focus on ${urgentOpp.skillsSharpened.slice(0, 2).join(" and ")} before submitting.`
        : "Use the Role Eligibility Analyzer and Google XYZ bullet coach before submitting applications.",
      actionLabel: urgentOpp ? "Inspect Opportunity" : "Optimize Resume",
      targetTab: urgentOpp ? "opportunities" : "identity",
    },
  ];
}

export function buildStudentContextSummary(persona: PersonaProfile): string {
  const activeCareer =
    persona.recommendations.find((r) => r.id === persona.selectedCareerId)
      ?.title ?? "Undecided";
  const pendingMilestones = persona.milestones
    .filter((m) => m.status !== "Completed")
    .slice(0, 3)
    .map((m) => `${m.title} (${m.status}, due ${m.targetDeadline})`)
    .join("; ");
  const urgentOpps = persona.opportunities
    .filter((o) => o.daysLeft <= 7)
    .map((o) => `${o.title} (${o.daysLeft}d left)`)
    .join("; ");
  const readiness = calculateReadinessScore(persona);

  return `Name: ${persona.name}
Stage: ${persona.stage}
Weekly Availability: ${persona.sliders.weeklyHours} hrs/week
Strength Sliders: Coding ${persona.sliders.coding}%, Building ${persona.sliders.building}%, Communication ${persona.sliders.communication}%
Target Career: ${activeCareer} (${persona.selectedBranch})
Readiness Score: ${readiness}%
Upcoming Milestones: ${pendingMilestones || "All complete"}
Urgent Deadlines: ${urgentOpps || "None this week"}
Current Skills: ${persona.skills.map((s) => `${s.name}: ${s.current}/${s.benchmark}`).join(", ")}`;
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
