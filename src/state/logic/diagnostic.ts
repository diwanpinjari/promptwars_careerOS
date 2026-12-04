import {
  CareerRecommendation,
  CareerSuggestion,
  DiagnosticQuestion,
  PersonaProfile,
} from "../../types/career";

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
