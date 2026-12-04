import { PersonaProfile } from "../../types/career";

export const AARAV_PERSONA: PersonaProfile = {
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
      drill: "Build a 3-card subject comparison grid without overlapping text.",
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
      drill: "Ask Nexus 2 follow-up questions about Class 11 workload balance.",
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
};
