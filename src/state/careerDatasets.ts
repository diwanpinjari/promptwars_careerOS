import {
  AcademicContext,
  AcademicTask,
  GroundingLink,
  Opportunity,
  PeerBenchmark,
  PracticeQuestion,
  PracticeTopic,
  RealtimeResourcesPayload,
  ResourceType,
  RoadmapMilestone,
  SkillMetric,
  StreamCategory,
  StreamOption,
  StudyBlock,
  StudyStreakState,
  SuggestedResource,
  WeekdayKey,
} from "../types/career";

export const STREAM_AND_BRANCH_OPTIONS: StreamOption[] = [
  {
    id: "mpc",
    category: "After Class 10",
    name: "MPC (Math, Physics, Chemistry)",
    fullName: "Class 11–12 Science with Mathematics & Computer Science",
    subjectsOrFocus:
      "Calculus, Mechanics, Chemistry + Optional Python/CS or IP",
    entranceExams: [
      "JEE Main / Advanced",
      "BITSAT",
      "KCET / MHT-CET / EAPCET",
      "SAT",
    ],
    duration: "2 yrs (11–12) + 4 yrs B.Tech / B.E.",
    difficulty: "High",
    careerOutcomes: [
      "Software & AI/ML Engineer",
      "Cloud & Robotics Architect",
      "Quantitative & Product Analyst",
    ],
    backupSwitch:
      "Keeps every path open: can switch into Economics, Design (UCEED), Finance, or BBA after Class 12.",
    idealFor:
      "Class 10 students who want maximum tech, engineering, AI, and research flexibility.",
    suggestedResources: [
      {
        title: "CS50x: Introduction to Computer Science",
        provider: "Harvard / edX",
        type: "Course",
        url: "https://cs50.harvard.edu/x/",
      },
      {
        title: "JEE Main Official Syllabus & Mock Tests",
        provider: "NTA Official",
        type: "Exam Portal",
        url: "https://jeemain.nta.nic.in/",
      },
    ],
  },
  {
    id: "mec",
    category: "After Class 10",
    name: "MEC (Math, Economics, Commerce)",
    fullName: "Class 11–12 Commerce with Core Mathematics",
    subjectsOrFocus:
      "Applied/Core Math, Microeconomics, Macroeconomics, Accountancy",
    entranceExams: ["CUET UG", "IPMAT (IIM)", "NPAT / Christ", "CA Foundation"],
    duration: "2 yrs (11–12) + 3–4 yrs B.Com / BBA / BCA",
    difficulty: "Moderate",
    careerOutcomes: [
      "FinTech & Business Analyst",
      "Product Manager",
      "Chartered Accountant / Quant Finance",
    ],
    backupSwitch:
      "With Core Math, you remain eligible for BCA, Data Analytics, and B.Sc. Computer Science.",
    idealFor:
      "Students excited by startups, product strategy, finance, and data-driven business.",
    suggestedResources: [
      {
        title: "Google Data Analytics Professional Certificate",
        provider: "Coursera",
        type: "Certification",
        url: "https://www.coursera.org/professional-certificates/google-data-analytics",
      },
      {
        title: "CUET UG Official Information & Syllabus",
        provider: "NTA CUET",
        type: "Exam Portal",
        url: "https://exams.nta.ac.in/CUET-UG/",
      },
    ],
  },
  {
    id: "bipc",
    category: "After Class 10",
    name: "BiPC (Biology, Physics, Chemistry)",
    fullName: "Class 11–12 Life Sciences & Health Track",
    subjectsOrFocus:
      "Botany, Zoology, Organic Chemistry, Physics (+ Optional Math/Biotech)",
    entranceExams: ["NEET UG", "IAT (IISER)", "CUET Biotech", "NEST"],
    duration: "2 yrs (11–12) + 4–5.5 yrs MBBS / B.Tech Biotech",
    difficulty: "High",
    careerOutcomes: [
      "Medicine & Clinical Practice",
      "Bioinformatics & Computational Biology",
      "Biomedical Research Scientist",
    ],
    backupSwitch:
      "Taking Math as a 5th subject unlocks B.Tech Biomedical Engineering & AI-Health programs.",
    idealFor:
      "Students drawn to healthcare, genetics, wet-lab science, or biotech innovation.",
    suggestedResources: [
      {
        title: "NEET UG & NCERT Biology Official Guide",
        provider: "NTA / NCERT",
        type: "Exam Portal",
        url: "https://neet.nta.nic.in/",
      },
      {
        title: "Bioinformatics Specialization (Foundations)",
        provider: "Coursera / UC San Diego",
        type: "Certification",
        url: "https://www.coursera.org/specializations/bioinformatics",
      },
    ],
  },
  {
    id: "cec-design",
    category: "After Class 10",
    name: "HEC / CEC + Design & Humanities",
    fullName: "Class 11–12 Humanities, Design & Digital Media",
    subjectsOrFocus:
      "Psychology, Economics, Fine Arts / Computer Applications, Writing",
    entranceExams: ["NID DAT", "UCEED (Design)", "CLAT", "CUET UG"],
    duration: "2 yrs (11–12) + 4 yrs B.Des / B.A. / LL.B",
    difficulty: "Moderate",
    careerOutcomes: [
      "UI/UX & Product Designer",
      "Brand Strategist & Technical Writer",
      "Corporate Tech Law / Policy",
    ],
    backupSwitch:
      "Pair with self-taught HTML/CSS/Figma or no-code tools to enter product design teams early.",
    idealFor:
      "Visual thinkers and communicators who prefer portfolio-based admissions over pure PCM.",
    suggestedResources: [
      {
        title: "UCEED Official Question Papers & Guide",
        provider: "IIT Bombay",
        type: "Exam Portal",
        url: "https://www.uceed.iitb.ac.in/",
      },
      {
        title: "Google UX Design Professional Certificate",
        provider: "Coursera",
        type: "Certification",
        url: "https://www.coursera.org/professional-certificates/google-ux-design",
      },
    ],
  },
  {
    id: "polytechnic",
    category: "After Class 10",
    name: "Polytechnic Diploma (CS / IT / Electronics)",
    fullName: "3-Year Hands-On Engineering Diploma + Lateral B.Tech",
    subjectsOrFocus:
      "C/Python Programming, Web Development, Databases, Computer Hardware",
    entranceExams: [
      "State Polytechnic CET",
      "Lateral Entry (ECET / LEET) to 2nd Yr B.Tech",
    ],
    duration: "3 yrs Diploma (+ 3 yrs Lateral B.Tech optional)",
    difficulty: "Moderate",
    careerOutcomes: [
      "Junior Web / App Developer",
      "IT Support & Cloud Technician",
      "Lateral Entry B.Tech Engineer",
    ],
    backupSwitch:
      "Earn job-ready coding skills in 3 years or enter 2nd-year B.Tech directly without JEE.",
    idealFor:
      "Hands-on builders who want practical coding labs immediately after Class 10.",
    suggestedResources: [
      {
        title: "Responsive Web Design & JavaScript Cert",
        provider: "freeCodeCamp",
        type: "Certification",
        url: "https://www.freecodecamp.org/learn",
      },
      {
        title: "SWAYAM / NPTEL Polytechnic CS Tracks",
        provider: "SWAYAM Govt. of India",
        type: "Course",
        url: "https://swayam.gov.in/",
      },
    ],
  },
  {
    id: "btech-cse",
    category: "College Branch",
    name: "B.Tech CSE (Computer Science & Engineering)",
    fullName: "Core Computer Science, Systems & Software Engineering",
    subjectsOrFocus:
      "DSA, Operating Systems, DBMS, Computer Networks, Compilers, Web/Cloud",
    entranceExams: [
      "JEE Main",
      "BITSAT",
      "VITEEE / SRMJEEE",
      "State CETs / GATE",
    ],
    duration: "4 Years Undergraduate",
    difficulty: "Selective",
    careerOutcomes: [
      "Full-Stack & Backend Engineer",
      "Systems / Cloud Architect",
      "AI Product Engineer",
    ],
    backupSwitch:
      "Broadest tech foundation; easiest branch for off-campus internships and MS/GATE prep.",
    idealFor:
      "Students aiming for top software product firms, startups, or global engineering roles.",
    suggestedResources: [
      {
        title: "Full Stack Open (React, Node, TypeScript)",
        provider: "University of Helsinki",
        type: "Course",
        url: "https://fullstackopen.com/en/",
      },
      {
        title: "AWS Certified Cloud Practitioner Prep",
        provider: "AWS Skill Builder",
        type: "Certification",
        url: "https://explore.skillbuilder.aws/",
      },
    ],
  },
  {
    id: "btech-aids",
    category: "College Branch",
    name: "B.Tech AI & Data Science",
    fullName:
      "Artificial Intelligence, Machine Learning & Statistical Computing",
    subjectsOrFocus:
      "Linear Algebra, Probability, Python ML, Deep Learning, NLP & Data Engineering",
    entranceExams: [
      "JEE Main",
      "State CETs",
      "CUET / University Entrance",
      "GATE DA",
    ],
    duration: "4 Years Undergraduate",
    difficulty: "High",
    careerOutcomes: [
      "Applied AI / LLM Engineer",
      "Data Scientist & ML Ops",
      "Research Engineer",
    ],
    backupSwitch:
      "Keep DSA + Backend APIs strong so you qualify for all general SDE interviews too.",
    idealFor:
      "Students who enjoy math, experimentation, Python, and building intelligent systems.",
    suggestedResources: [
      {
        title: "Generative AI & Prompt Engineering Track",
        provider: "DeepLearning.AI",
        type: "Course",
        url: "https://www.deeplearning.ai/short-courses/",
      },
      {
        title: "Machine Learning Specialization",
        provider: "Stanford / DeepLearning.AI",
        type: "Certification",
        url: "https://www.coursera.org/specializations/machine-learning-introduction",
      },
    ],
  },
  {
    id: "btech-ece",
    category: "College Branch",
    name: "B.Tech ECE (Electronics & Communication)",
    fullName: "Embedded Systems, VLSI, IoT & Signal Processing",
    subjectsOrFocus:
      "Digital Logic, Microcontrollers, VLSI, Embedded C, Networks (+ Coding Electives)",
    entranceExams: ["JEE Main", "BITSAT", "GATE EC", "State CETs"],
    duration: "4 Years Undergraduate",
    difficulty: "High",
    careerOutcomes: [
      "Embedded / Robotics / IoT Engineer",
      "Semiconductor / VLSI Engineer",
      "Software Engineer (via Coding Electives)",
    ],
    backupSwitch:
      "70%+ ECE students sit for software placements by pairing DSA + React/Node alongside core.",
    idealFor:
      "Students curious about hardware + software, robotics, chips, or IoT systems.",
    suggestedResources: [
      {
        title: "NPTEL Embedded Systems & VLSI Courses",
        provider: "IIT / NPTEL",
        type: "Course",
        url: "https://nptel.ac.in/",
      },
      {
        title: "NeetCode 150 & Software Placement Track",
        provider: "NeetCode",
        type: "Practice",
        url: "https://neetcode.io/practice",
      },
    ],
  },
  {
    id: "bdes-ux",
    category: "College Branch",
    name: "B.Des / HCI & Product Design",
    fullName: "Bachelor of Design in Interaction, UX & Digital Products",
    subjectsOrFocus:
      "Design Systems, User Research, Prototyping, Accessibility, Creative Coding",
    entranceExams: [
      "UCEED (IITs)",
      "NID DAT",
      "NIFT / MITID",
      "Portfolio Review",
    ],
    duration: "4 Years Undergraduate",
    difficulty: "Selective",
    careerOutcomes: [
      "Product Designer (UI/UX)",
      "Design Technologist (Figma + React)",
      "UX Researcher",
    ],
    backupSwitch:
      "Adding TypeScript & Tailwind makes you a rare hybrid Design Engineer.",
    idealFor:
      "Students who love visual craft, human psychology, and usable software interfaces.",
    suggestedResources: [
      {
        title: "Figma Official Learn & Design Systems",
        provider: "Figma",
        type: "Official Docs",
        url: "https://help.figma.com/hc/en-us",
      },
      {
        title: "Google UX Design Certificate",
        provider: "Coursera",
        type: "Certification",
        url: "https://www.coursera.org/professional-certificates/google-ux-design",
      },
    ],
  },
];

export const PEER_BENCHMARKS: PeerBenchmark[] = [
  {
    id: "bench-school-1",
    alias: "Rohan V. · Illustrative (Class 10 -> IIIT Hyderabad CSE)",
    isIllustrative: true,
    startingPoint: "Unsure between MPC vs Commerce after Class 10 boards",
    targetRole: "Full-Stack AI Product Engineer",
    stageTag: "School -> College",
    firstBreak:
      "Built 2 Python + HTML study tools in Class 11 & won school hackathon",
    outcome:
      "Picked MPC + CS, cleared JEE Main (98.7%ile), interned after 1st year",
    timeline: [
      {
        period: "Class 10 Summer",
        action:
          "Chose Science MPC + CS; finished free CS50 Python basics in 4 weeks",
        proof: "3 small CLI scripts pushed to GitHub",
      },
      {
        period: "Class 11–12",
        action:
          "Focused 85% on PCM boards/JEE and 2 hrs every Sunday building mini web apps",
        proof: "Built a Pomodoro + revision tracker used by 40 classmates",
      },
      {
        period: "College Year 1",
        action:
          "Entered 2 weekend hackathons with React + Gemini structured JSON",
        proof: "Top-5 finalist -> first paid remote startup internship",
      },
    ],
    checkpointToAdopt: {
      title: "Build 1 Weekend Utility & Push Clean GitHub Repo",
      description:
        "Protect school/exam hours while shipping one real 48-hour weekend utility used by peers.",
      phase: "Foundations",
      targetDeadline: "Month 1",
    },
  },
  {
    id: "bench-college-1",
    alias: "Ananya K. · Illustrative (Tier-2 CSE -> Product Startup SDE)",
    isIllustrative: true,
    startingPoint: "1st Year CSE knowing only C syntax, intimidated by seniors",
    targetRole: "Full-Stack AI Product Engineer",
    stageTag: "College -> Internship",
    firstBreak:
      "Merged 2 documentation/UI fixes during Hacktoberfest -> won campus buildathon",
    outcome: "Landed ₹35,000/mo sophomore summer internship & ₹18 LPA PPO",
    timeline: [
      {
        period: "Sem 2",
        action:
          "Stopped tutorial hopping; rebuilt a clone + 1 original campus utility in TypeScript",
        proof: "Live Vercel demo + README with architecture diagram",
      },
      {
        period: "Sem 3–4",
        action:
          "Practiced 3 DSA problems/week + Express REST APIs & Postgres schemas",
        proof: "120 solved pattern problems + 2 deployed full-stack apps",
      },
      {
        period: "Sem 5",
        action:
          "Cold-emailed 18 startup founders with 60-second Loom demo + XYZ resume",
        proof: "4 interviews -> 2 internship offers",
      },
    ],
    checkpointToAdopt: {
      title: "Ship Deployed Full-Stack Demo + 60s Walkthrough",
      description:
        "Attach a live clickable demo URL and crisp 60-second walkthrough to every internship outreach.",
      phase: "Portfolio & Hackathons",
      targetDeadline: "Month 5",
    },
  },
  {
    id: "bench-ml-1",
    alias:
      "Karthik R. · Illustrative (ECE Branch -> Applied AI & Data Engineer)",
    isIllustrative: true,
    startingPoint: "2nd Year ECE worried non-CS branch would block AI roles",
    targetRole: "Applied AI & Data Engineer",
    stageTag: "College -> Internship",
    firstBreak:
      "Published an evaluation benchmark notebook for PDF RAG retrieval accuracy",
    outcome:
      "Cleared GSoC-style open-source fellowship & joined AI Systems team",
    timeline: [
      {
        period: "Sem 3",
        action:
          "Completed Probability, Linear Algebra & SQL alongside ECE labs",
        proof: "SQL + Pandas exploratory notebook on public transit dataset",
      },
      {
        period: "Sem 4–5",
        action:
          "Built a FastAPI + Gemini evaluation harness measuring groundedness & latency",
        proof: "GitHub repo with reproducible accuracy table in README",
      },
      {
        period: "Sem 6",
        action: "Contributed 4 PRs to an open-source Python evaluation toolkit",
        proof: "Maintainer endorsement + AI Engineer internship",
      },
    ],
    checkpointToAdopt: {
      title: "Add Automated Evaluation Metrics to AI/Data Project",
      description:
        "Benchmark accuracy and latency in a reproducible table inside your repository README.",
      phase: "Intermediate Mastery",
      targetDeadline: "Month 4",
    },
  },
  {
    id: "bench-final-1",
    alias:
      "Meera S. · Illustrative (Final Year -> Backend & Cloud Platform Engineer)",
    isIllustrative: true,
    startingPoint:
      "Solid DSA (180 problems) but weak system design & empty live demos",
    targetRole: "Cloud & Developer Platform Engineer",
    stageTag: "Final Year -> Offer",
    firstBreak:
      "Rewrote resume with Google XYZ numbers & Dockerized capstone API",
    outcome:
      "Converted 2 off-campus backend offers after 5 mock interview drills",
    timeline: [
      {
        period: "Sem 7 Start",
        action:
          "Containerized Express + Postgres app with rate limiting & automated tests",
        proof: "99.9% pass on integration suite + latency metrics",
      },
      {
        period: "Sem 7 Mid",
        action:
          "Ran 6 timed system design & mock Q&A sessions focusing on trade-offs",
        proof: "Improved mock rubric depth score from 61 to 88",
      },
      {
        period: "Sem 8",
        action:
          "Tracked 28 targeted roles in Kanban pipeline using JD gap analysis",
        proof: "5 final rounds -> 2 full-time platform offers",
      },
    ],
    checkpointToAdopt: {
      title: "Run Integration Tests & Latency Benchmarks on Capstone",
      description:
        "Measure p95 latency, add automated tests, and document trade-offs for backend interviews.",
      phase: "Industry Placements",
      targetDeadline: "Month 8",
    },
  },
];

export const PRACTICE_ARENA_BANK: PracticeQuestion[] = [
  {
    id: "pa-dsa-1",
    topic: "DSA & Logic",
    difficulty: "Foundations",
    prompt:
      "You need to check in O(n) time whether any two integers in an unsorted array sum to a target K. Which structure works best?",
    options: [
      "Nested for-loops checking every pair",
      "A Hash Set storing previously seen complements (K - num)",
      "Recursive depth-first search on indices",
      "A FIFO queue storing all negative numbers",
    ],
    correctIndex: 1,
    explanation:
      "A Hash Set supports O(1) average lookup, letting you check (K - num) in a single O(n) pass instead of O(n^2) nested loops.",
    skillBoostTarget: "DSA",
  },
  {
    id: "pa-dsa-2",
    topic: "DSA & Logic",
    difficulty: "Intermediate",
    prompt:
      "When sliding a fixed-size window of length k across an array of n items, what is the optimal time complexity to compute each window's sum?",
    options: [
      "O(n * k) by recomputing the full slice every step",
      "O(n log n) using binary search on each step",
      "O(n) by adding the entering element and subtracting the leaving element",
      "O(k^2) using prefix hashing",
    ],
    correctIndex: 2,
    explanation:
      "Sliding window reuses the previous window sum in O(1) per shift, keeping total runtime linear at O(n).",
    skillBoostTarget: "Problem Solving",
  },
  {
    id: "pa-dsa-3",
    topic: "DSA & Logic",
    difficulty: "Interview",
    prompt:
      "Why is BFS (Breadth-First Search) preferred over DFS when finding the shortest path in an unweighted graph?",
    options: [
      "BFS explores vertices in non-decreasing edge distance from the source",
      "BFS uses zero extra memory regardless of graph branching factor",
      "DFS cannot visit cyclic graphs even with a visited set",
      "BFS sorts edge weights automatically before traversal",
    ],
    correctIndex: 0,
    explanation:
      "Because BFS expands level by level, the very first time it reaches the target node is guaranteed to use the fewest edges.",
    skillBoostTarget: "DSA",
  },
  {
    id: "pa-web-1",
    topic: "Web & APIs",
    difficulty: "Foundations",
    prompt:
      "In a React + Express application, where should a private third-party API key (like GEMINI_API_KEY) be stored and used?",
    options: [
      "In a Vite client file prefixed with VITE_ so React can call the API directly",
      "Committed in .env inside the public GitHub repository",
      "Saved in window.localStorage on first page load",
      "In server-side environment variables accessed only inside Express /api/* routes",
    ],
    correctIndex: 3,
    explanation:
      "Anything bundled into frontend JavaScript or prefixed with VITE_ is visible to anyone inspecting network/source code. Keep private keys strictly on the backend.",
    skillBoostTarget: "Backend",
  },
  {
    id: "pa-web-2",
    topic: "Web & APIs",
    difficulty: "Intermediate",
    prompt:
      "Which HTTP status code and pattern is most appropriate when a client submits invalid JSON fields to a POST endpoint?",
    options: [
      "200 OK with an empty response body",
      "400 Bad Request with a structured JSON error message describing the invalid field",
      "500 Internal Server Error without logging",
      "301 Moved Permanently back to /",
    ],
    correctIndex: 1,
    explanation:
      "400 Bad Request clearly signals a client input validation issue, letting the UI show actionable feedback instead of failing silently.",
    skillBoostTarget: "TypeScript",
  },
  {
    id: "pa-web-3",
    topic: "Web & APIs",
    difficulty: "Interview",
    prompt:
      "Why should an external AI call in a web app include an AbortSignal timeout and deterministic fallback?",
    options: [
      "Because browsers reject every fetch call over 200ms without AbortSignal",
      "To bypass CORS restrictions on third-party APIs",
      "So upstream rate limits (429) or stalled connections never freeze the user's interface",
      "So responses are cached permanently in DNS",
    ],
    correctIndex: 2,
    explanation:
      "Bounded timeouts + graceful fallbacks protect UX under real-world network spikes or API quota limits.",
    skillBoostTarget: "TypeScript",
  },
  {
    id: "pa-sys-1",
    topic: "System Design",
    difficulty: "Foundations",
    prompt:
      "Your study portal API slows down because thousands of students fetch the same static course catalog every minute. What is the first practical fix?",
    options: [
      "Rewrite the frontend CSS framework",
      "Add an in-memory or Redis read-through cache with a short TTL + DB indexing",
      "Move all database rows into client-side cookies",
      "Disable HTTPS encryption to save CPU",
    ],
    correctIndex: 1,
    explanation:
      "Caching frequently read, rarely changing catalog data slashes database read load and improves p95 response latency dramatically.",
    skillBoostTarget: "System Design",
  },
  {
    id: "pa-sys-2",
    topic: "System Design",
    difficulty: "Intermediate",
    prompt:
      "How does rate limiting (e.g., Token Bucket per IP/user) protect a public API or AI endpoint?",
    options: [
      "It compresses JSON payloads by 90%",
      "It automatically translates SQL queries to NoSQL",
      "It caps burst abuse so a single noisy user cannot exhaust backend quota or crash the server",
      "It eliminates the need for authentication",
    ],
    correctIndex: 2,
    explanation:
      "Rate limiting enforces fair usage and protects downstream paid APIs and databases from traffic spikes or abusive scripts.",
    skillBoostTarget: "System Design",
  },
  {
    id: "pa-sys-3",
    topic: "System Design",
    difficulty: "Interview",
    prompt:
      "When designing a job/hackathon application webhook processor that might receive duplicate events, what property should the handler satisfy?",
    options: [
      "Idempotency — storing an event/idempotency key so retries never create duplicate records",
      "Random delay injection on every request",
      "Storing state only in local browser sessionStorage",
      "Accepting unverified GET query parameters",
    ],
    correctIndex: 0,
    explanation:
      "Networks retry failed/timed-out webhooks. Idempotency keys ensure reprocessing the same event produces the exact same safe state.",
    skillBoostTarget: "System Design",
  },
  {
    id: "pa-ai-1",
    topic: "AI & Data",
    difficulty: "Foundations",
    prompt:
      "When building an app that needs reliable JSON arrays from an LLM (e.g., 3 career cards), which technique prevents broken JSON parsing?",
    options: [
      "Ask nicely in ALL CAPS inside the prompt without validation",
      "Enforce structured JSON schema output (`responseSchema` / `responseMimeType: application/json`) + defensive parsing",
      "Increase temperature to 2.0 for creative formatting",
      "Parse the raw markdown with regex only",
    ],
    correctIndex: 1,
    explanation:
      "Schema-constrained decoding guarantees field names and types at generation time, eliminating fragile string splitting.",
    skillBoostTarget: "AI",
  },
  {
    id: "pa-ai-2",
    topic: "AI & Data",
    difficulty: "Intermediate",
    prompt:
      "In Retrieval-Augmented Generation (RAG), why do we chunk documents with slight overlap (e.g., 500 tokens with 80-token overlap)?",
    options: [
      "To double vector storage cost intentionally",
      "Because embedding models only accept even numbers of words",
      "To bypass prompt token counting",
      "So key sentences split across chunk boundaries still retain surrounding context",
    ],
    correctIndex: 3,
    explanation:
      "Overlap prevents losing meaning when an idea spans the end of one chunk and the start of the next.",
    skillBoostTarget: "AI",
  },
  {
    id: "pa-ai-3",
    topic: "AI & Data",
    difficulty: "Interview",
    prompt:
      "How do you evaluate whether a new prompt or model upgrade actually improved your AI career advisor?",
    options: [
      "Test it once manually with a single happy-path input",
      "Check if the response looks longer",
      "Run an automated eval suite over fixed test personas checking schema validity, relevance, and latency",
      "Only monitor CSS render times",
    ],
    correctIndex: 2,
    explanation:
      "Repeatable golden test cases catch silent regressions in accuracy, grounding, and format compliance.",
    skillBoostTarget: "AI",
  },
  {
    id: "pa-sql-1",
    topic: "Product & SQL",
    difficulty: "Foundations",
    prompt:
      "Which SQL clause aggregates rows per career track AFTER filtering out inactive rows?",
    options: [
      "GROUP BY career_track ... WHERE active = true",
      "WHERE active = true ... GROUP BY career_track",
      "ORDER BY career_track HAVING active = true",
      "DISTINCT career_track LIMIT 1",
    ],
    correctIndex: 1,
    explanation:
      "SQL executes WHERE before GROUP BY (filtering rows prior to grouping), whereas HAVING filters aggregated groups.",
    skillBoostTarget: "SQL",
  },
  {
    id: "pa-sql-2",
    topic: "Product & SQL",
    difficulty: "Intermediate",
    prompt:
      "For a student learning app, which metric best proves real user value rather than a vanity metric?",
    options: [
      "Weekly Returning Learners completing >= 2 roadmap milestones or drills",
      "Total cumulative page reloads",
      "Number of CSS gradients used on the landing page",
      "Total lines of un-tested JavaScript written",
    ],
    correctIndex: 0,
    explanation:
      "Retention tied to core value actions (completing milestones/drills) measures genuine impact for both users and recruiters.",
    skillBoostTarget: "Product",
  },
  {
    id: "pa-sql-3",
    topic: "Product & SQL",
    difficulty: "Interview",
    prompt:
      "You have `students(id, stage)` and `applications(id, student_id, status)`. Which join returns ALL students including those with zero applications?",
    options: [
      "INNER JOIN applications ON students.id = applications.student_id",
      "CROSS JOIN applications",
      "LEFT JOIN applications ON students.id = applications.student_id",
      "RIGHT JOIN students ON applications.id = students.id",
    ],
    correctIndex: 2,
    explanation:
      "LEFT JOIN preserves every row from the left table (`students`) even when there is no matching row in `applications`.",
    skillBoostTarget: "SQL",
  },
];

const WEEKDAYS: WeekdayKey[] = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

export function buildWeeklySchedule(
  weeklyHours: number,
  branch: string,
  topGapSkill: string
): StudyBlock[] {
  const clampedHours = Math.max(4, Math.min(30, Math.round(weeklyHours)));
  // Distribute cleanly across 5 study days + 1 weekend build + 1 light review/rest or 7 balanced slots
  const weights = [0.14, 0.14, 0.14, 0.12, 0.12, 0.22, 0.12];
  const raw = weights.map((w) =>
    Math.max(0.5, Math.round(clampedHours * w * 2) / 2)
  );
  let diff =
    Math.round((clampedHours - raw.reduce((a, b) => a + b, 0)) * 2) / 2;
  let idx = 5; // adjust Saturday project sprint first
  while (Math.abs(diff) >= 0.5) {
    const step = diff > 0 ? 0.5 : -0.5;
    if (raw[idx] + step >= 0.5) {
      raw[idx] += step;
      diff = Math.round((diff - step) * 2) / 2;
    }
    idx = (idx + 1) % 7;
  }

  const focusTemplates = [
    `Core fundamentals & ${branch} reading`,
    `Skill-gap drill: ${topGapSkill}`,
    `Hands-on coding / DSA pattern practice`,
    `Micro-curriculum drill & notes`,
    `Practice Arena timed check + weak area fix`,
    `Weekend portfolio project build sprint`,
    `Weekly review, README polish & opportunity prep`,
  ];

  const defaultSlots = [
    "19:00–20:30",
    "19:00–20:30",
    "19:00–20:30",
    "19:30–21:00",
    "19:00–20:30",
    "10:00–13:00",
    "17:00–18:30",
  ];

  return WEEKDAYS.map((day, i) => ({
    day,
    timeSlot: defaultSlots[i],
    focus: focusTemplates[i],
    hours: raw[i],
    completed: false,
  }));
}

export function buildIcsCalendar(
  blocks: StudyBlock[],
  opportunities: Opportunity[],
  studentName: string,
  referenceDate = new Date()
): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const formatIcsDate = (d: Date) =>
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
      d.getUTCHours()
    )}${pad(d.getUTCMinutes())}00Z`;

  const dayToOffset: Record<WeekdayKey, number> = {
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
    Sun: 0,
  };

  const escapeText = (t: string) =>
    t
      .replace(/\\/g, "\\\\")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;")
      .replace(/\n/g, "\\n");

  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CareerOS//Study & Opportunity Planner//EN",
    "CALSCALE:GREGORIAN",
    `X-WR-CALNAME:${escapeText(studentName)} CareerOS Plan`,
  ];

  const currentDow = referenceDate.getUTCDay();
  const mondayBase = new Date(referenceDate);
  const daysToNextMonday = (1 - currentDow + 7) % 7 || 7;
  mondayBase.setUTCDate(referenceDate.getUTCDate() + daysToNextMonday);
  mondayBase.setUTCHours(0, 0, 0, 0);

  blocks.forEach((b, i) => {
    const offset = b.day === "Sun" ? 6 : dayToOffset[b.day] - 1;
    const start = new Date(mondayBase);
    start.setUTCDate(mondayBase.getUTCDate() + offset);
    const startHourMatch = b.timeSlot.match(/(\d{1,2}):(\d{2})/);
    const sh = startHourMatch ? Number(startHourMatch[1]) : 19;
    const sm = startHourMatch ? Number(startHourMatch[2]) : 0;
    start.setUTCHours(sh, sm, 0, 0);

    const end = new Date(
      start.getTime() + Math.max(30, Math.round(b.hours * 60)) * 60000
    );

    lines.push(
      "BEGIN:VEVENT",
      `UID:careeros-study-${b.day}-${i}@careeros.local`,
      `DTSTAMP:${formatIcsDate(referenceDate)}`,
      `DTSTART:${formatIcsDate(start)}`,
      `DTEND:${formatIcsDate(end)}`,
      `SUMMARY:${escapeText(`CareerOS Study (${b.hours}h): ${b.focus}`)}`,
      `DESCRIPTION:${escapeText(`Scheduled ${b.day} block (${b.timeSlot}) for ${studentName}.`)}`,
      "END:VEVENT"
    );
  });

  opportunities
    .filter((o) => o.daysLeft <= 21)
    .slice(0, 5)
    .forEach((opp, idx) => {
      const due = new Date(referenceDate);
      due.setUTCDate(referenceDate.getUTCDate() + Math.max(0, opp.daysLeft));
      due.setUTCHours(17, 0, 0, 0);
      const dueEnd = new Date(due.getTime() + 60 * 60000);

      lines.push(
        "BEGIN:VEVENT",
        `UID:careeros-opp-${opp.id}-${idx}@careeros.local`,
        `DTSTAMP:${formatIcsDate(referenceDate)}`,
        `DTSTART:${formatIcsDate(due)}`,
        `DTEND:${formatIcsDate(dueEnd)}`,
        `SUMMARY:${escapeText(`Deadline: ${opp.title} (${opp.category})`)}`,
        `DESCRIPTION:${escapeText(`${opp.organizer} · ${opp.prizeOrStipend} · Skills: ${opp.skillsSharpened.join(", ")}`)}`,
        "END:VEVENT"
      );
    });

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function logStudyStreakToday(
  current: StudyStreakState | undefined,
  todayDate = new Date()
): { streak: StudyStreakState; alreadyLoggedToday: boolean } {
  const isoDay = todayDate.toISOString().slice(0, 10);
  const dowNames: WeekdayKey[] = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];
  const todayKey = dowNames[todayDate.getDay()];

  const base: StudyStreakState = current ?? {
    count: 2,
    lastLoggedDate: null,
    loggedDays: ["Mon", "Tue"],
  };

  if (base.lastLoggedDate === isoDay) {
    return { streak: base, alreadyLoggedToday: true };
  }

  const nextLoggedDays = base.loggedDays.includes(todayKey)
    ? base.loggedDays
    : [...base.loggedDays, todayKey];

  return {
    alreadyLoggedToday: false,
    streak: {
      count: base.count + 1,
      lastLoggedDate: isoDay,
      loggedDays: nextLoggedDays,
    },
  };
}

export function filterStreams(
  options: StreamOption[],
  category: StreamCategory | "All",
  searchQuery: string
): StreamOption[] {
  const q = searchQuery.trim().toLowerCase();
  return options.filter((opt) => {
    if (category !== "All" && opt.category !== category) return false;
    if (!q) return true;
    return (
      opt.name.toLowerCase().includes(q) ||
      opt.fullName.toLowerCase().includes(q) ||
      opt.subjectsOrFocus.toLowerCase().includes(q) ||
      opt.careerOutcomes.some((c) => c.toLowerCase().includes(q)) ||
      opt.entranceExams.some((e) => e.toLowerCase().includes(q))
    );
  });
}

export function adoptBenchmarkMilestone(
  milestones: RoadmapMilestone[],
  benchmark: PeerBenchmark
): { milestones: RoadmapMilestone[]; added: boolean } {
  const exists = milestones.some(
    (m) =>
      m.title.toLowerCase() === benchmark.checkpointToAdopt.title.toLowerCase()
  );
  if (exists) {
    return { milestones, added: false };
  }
  const newMilestone: RoadmapMilestone = {
    id: `bench-${benchmark.id}-${Date.now()}`,
    phase: benchmark.checkpointToAdopt.phase,
    title: benchmark.checkpointToAdopt.title,
    description: `${benchmark.checkpointToAdopt.description} (Adopted from peer benchmark: ${benchmark.alias})`,
    targetDeadline: benchmark.checkpointToAdopt.targetDeadline,
    status: "In Progress",
  };
  return {
    milestones: [newMilestone, ...milestones],
    added: true,
  };
}

export function filterPracticeQuestions(
  bank: PracticeQuestion[],
  topic: PracticeTopic,
  limit = 5
): PracticeQuestion[] {
  const pool =
    topic === "All Topics" ? bank : bank.filter((q) => q.topic === topic);
  return pool.slice(0, limit);
}

export function scorePracticeSession(
  questions: PracticeQuestion[],
  answers: Record<string, number>
): {
  correctCount: number;
  total: number;
  accuracyPercent: number;
  skillDeltas: Record<string, number>;
} {
  let correctCount = 0;
  const skillDeltas: Record<string, number> = {};

  for (const q of questions) {
    const picked = answers[q.id];
    if (picked === q.correctIndex) {
      correctCount += 1;
      skillDeltas[q.skillBoostTarget] =
        (skillDeltas[q.skillBoostTarget] ?? 0) + 4;
    } else if (typeof picked === "number") {
      skillDeltas[q.skillBoostTarget] =
        (skillDeltas[q.skillBoostTarget] ?? 0) + 1;
    }
  }

  const total = questions.length || 1;
  return {
    correctCount,
    total: questions.length,
    accuracyPercent: Math.round((correctCount / total) * 100),
    skillDeltas,
  };
}

export function applySkillDeltasToMatrix(
  skills: SkillMetric[],
  skillDeltas: Record<string, number>
): SkillMetric[] {
  return skills.map((skill) => {
    const lowerName = skill.name.toLowerCase();
    let boost = 0;
    for (const [target, pts] of Object.entries(skillDeltas)) {
      const token = target.toLowerCase();
      if (
        lowerName.includes(token) ||
        (token === "dsa" &&
          (lowerName.includes("data structures") ||
            lowerName.includes("algorithm"))) ||
        (token === "ai" &&
          (lowerName.includes("ai") ||
            lowerName.includes("llm") ||
            lowerName.includes("python"))) ||
        (token === "backend" &&
          (lowerName.includes("api") ||
            lowerName.includes("backend") ||
            lowerName.includes("express"))) ||
        (token === "product" &&
          (lowerName.includes("communication") ||
            lowerName.includes("product") ||
            lowerName.includes("pitch")))
      ) {
        boost += pts;
      }
    }
    if (boost === 0) return skill;
    return {
      ...skill,
      current: Math.min(100, skill.current + Math.min(10, boost)),
    };
  });
}

export const CURATED_RESOURCE_CATALOG: Array<
  SuggestedResource & { keywords: string[] }
> = [
  {
    id: "res-fullstack-open",
    title: "Full Stack Open (React, TypeScript, Node & GraphQL)",
    provider: "University of Helsinki",
    type: "Course",
    cost: "Free",
    duration: "6–10 weeks (self-paced)",
    url: "https://fullstackopen.com/en/",
    whyItFits:
      "Deep, production-grade TypeScript, React, REST API, and testing curriculum with free completion certificate.",
    keywords: [
      "react",
      "typescript",
      "full-stack",
      "fullstack",
      "web",
      "frontend",
      "backend",
      "node",
      "api",
      "javascript",
    ],
  },
  {
    id: "res-meta-frontend",
    title: "Meta Front-End Developer Professional Certificate",
    provider: "Coursera / Meta",
    type: "Certification",
    cost: "Free Audit / Paid Cert",
    duration: "4–8 weeks",
    url: "https://www.coursera.org/professional-certificates/meta-front-end-developer",
    whyItFits:
      "Industry certificate covering React, UI architecture, version control, and interview coding assignments.",
    keywords: [
      "react",
      "frontend",
      "css",
      "javascript",
      "certification",
      "certificate",
      "meta",
      "ui",
      "web",
    ],
  },
  {
    id: "res-deeplearning-ai",
    title: "Generative AI & Structured LLM Engineering Short Courses",
    provider: "DeepLearning.AI",
    type: "Course",
    cost: "Free",
    duration: "1–3 hrs per course",
    url: "https://www.deeplearning.ai/short-courses/",
    whyItFits:
      "Hands-on short courses on RAG, structured JSON outputs, evaluation, and AI agents directly applicable to projects.",
    keywords: [
      "ai",
      "ml",
      "llm",
      "rag",
      "gemini",
      "python",
      "data",
      "agent",
      "genai",
      "prompt",
    ],
  },
  {
    id: "res-ml-spec",
    title: "Machine Learning Specialization",
    provider: "Stanford / DeepLearning.AI",
    type: "Certification",
    cost: "Free Audit / Paid Cert",
    duration: "8–12 weeks",
    url: "https://www.coursera.org/specializations/machine-learning-introduction",
    whyItFits:
      "Gold-standard foundational ML certification taught by Andrew Ng covering supervised learning and neural networks.",
    keywords: [
      "ml",
      "machine learning",
      "ai",
      "data",
      "python",
      "certification",
      "certificate",
      "stanford",
    ],
  },
  {
    id: "res-google-cloud-ai",
    title: "Generative AI & Cloud Learning Path + Skill Badges",
    provider: "Google Cloud Skills Boost",
    type: "Certification",
    cost: "Free Audit / Paid Cert",
    duration: "8–15 hrs",
    url: "https://www.cloudskillsboost.google/paths",
    whyItFits:
      "Verifiable Google Cloud skill badges covering Gemini API, cloud deployment, and Vertex/container workflows.",
    keywords: [
      "ai",
      "gemini",
      "cloud",
      "google",
      "gcp",
      "devops",
      "platform",
      "certification",
      "badges",
    ],
  },
  {
    id: "res-aws-ccp",
    title: "AWS Certified Cloud Practitioner Essentials",
    provider: "AWS Skill Builder",
    type: "Certification",
    cost: "Free Audit / Paid Cert",
    duration: "6–8 hrs",
    url: "https://explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-cloud-practitioner-essentials",
    whyItFits:
      "Official AWS certification prep covering IAM, compute, networking, pricing, and cloud architecture trade-offs.",
    keywords: [
      "aws",
      "cloud",
      "practitioner",
      "certification",
      "certificate",
      "docker",
      "platform",
      "devops",
      "linux",
    ],
  },
  {
    id: "res-docker-k8s",
    title: "Docker Official Getting Started & Containers Guide",
    provider: "Docker Official Docs",
    type: "Official Docs",
    cost: "Free",
    duration: "3–5 hrs",
    url: "https://docs.docker.com/get-started/",
    whyItFits:
      "Practical walkthrough on Dockerfiles, multi-container Compose stacks, and production deployment readiness.",
    keywords: [
      "docker",
      "kubernetes",
      "k8s",
      "container",
      "devops",
      "cloud",
      "platform",
      "backend",
      "ci/cd",
    ],
  },
  {
    id: "res-sys-design-primer",
    title: "System Design Primer & Architecture Reference",
    provider: "GitHub Open Source",
    type: "Official Docs",
    cost: "Free",
    duration: "10–14 hrs",
    url: "https://github.com/donnemartin/system-design-primer",
    whyItFits:
      "Directly closes system design interview gaps: caching, rate limiting, sharding, and load balancing.",
    keywords: [
      "system design",
      "system",
      "design",
      "backend",
      "architecture",
      "cloud",
      "distributed",
      "interview",
      "scalable",
    ],
  },
  {
    id: "res-neetcode-dsa",
    title: "NeetCode 150 Roadmap & Pattern Explanations",
    provider: "NeetCode",
    type: "Practice",
    cost: "Free",
    duration: "4–8 weeks",
    url: "https://neetcode.io/roadmap",
    whyItFits:
      "Structured pattern-by-pattern DSA practice (arrays, sliding window, graphs) aligned with placement screens.",
    keywords: [
      "dsa",
      "algorithm",
      "algorithms",
      "coding",
      "problem solving",
      "interview",
      "python",
      "java",
      "c++",
    ],
  },
  {
    id: "res-freecodecamp",
    title: "freeCodeCamp Verified Developer Certifications",
    provider: "freeCodeCamp",
    type: "Certification",
    cost: "Free",
    duration: "Self-paced",
    url: "https://www.freecodecamp.org/learn",
    whyItFits:
      "100% free project-verified certifications across Responsive Web, JavaScript, Backend APIs, and Relational DBs.",
    keywords: [
      "web",
      "freecodecamp",
      "javascript",
      "backend",
      "api",
      "certification",
      "free",
      "polytechnic",
      "beginner",
    ],
  },
  {
    id: "res-cs50x",
    title: "CS50x: Introduction to Computer Science",
    provider: "Harvard / edX",
    type: "Course",
    cost: "Free Audit / Paid Cert",
    duration: "10–12 weeks",
    url: "https://cs50.harvard.edu/x/",
    whyItFits:
      "World-class programming and computer science foundations ideal for Class 10–12 and 1st-year builders.",
    keywords: [
      "class 10",
      "beginner",
      "mpc",
      "cs50",
      "cs50x",
      "c",
      "python",
      "foundations",
      "school",
      "programming",
    ],
  },
  {
    id: "res-nptel-swayam",
    title: "NPTEL / SWAYAM IIT Certified CS, Math & ECE Courses",
    provider: "IIT Madras / Govt. of India",
    type: "Certification",
    cost: "Free Audit / Paid Cert",
    duration: "4–12 weeks",
    url: "https://nptel.ac.in/",
    whyItFits:
      "Proctored IIT-backed certificates in Python, DBMS, Computer Networks, Calculus, and VLSI accepted by Indian recruiters.",
    keywords: [
      "nptel",
      "swayam",
      "iit",
      "dbms",
      "sql",
      "ece",
      "vlsi",
      "mpc",
      "btech",
      "india",
      "certification",
    ],
  },
  {
    id: "res-postgres-tutorial",
    title: "PostgreSQL Interactive Tutorial & Query Docs",
    provider: "PostgreSQL Official",
    type: "Official Docs",
    cost: "Free",
    duration: "4 hrs",
    url: "https://www.postgresql.org/docs/current/tutorial.html",
    whyItFits:
      "Fast, authoritative hands-on guide to joins, aggregations, indexes, and relational schemas.",
    keywords: [
      "sql",
      "postgres",
      "postgresql",
      "database",
      "analytics",
      "backend",
      "data",
    ],
  },
  {
    id: "res-google-ux",
    title: "Google UX Design & Figma Official Systems Guide",
    provider: "Coursera / Figma",
    type: "Certification",
    cost: "Free Audit / Paid Cert",
    duration: "4–8 weeks",
    url: "https://www.coursera.org/professional-certificates/google-ux-design",
    whyItFits:
      "Portfolio-focused UX certification teaching user research, wireframing, and design systems.",
    keywords: [
      "design",
      "ux",
      "ui",
      "figma",
      "uceed",
      "nid",
      "bdes",
      "product",
      "certification",
    ],
  },
  {
    id: "res-google-cyber",
    title: "Google Cybersecurity Professional Certificate",
    provider: "Coursera / Google",
    type: "Certification",
    cost: "Free Audit / Paid Cert",
    duration: "4–8 weeks",
    url: "https://www.coursera.org/professional-certificates/google-cybersecurity",
    whyItFits:
      "Hands-on Linux, networking, SIEM, and AppSec fundamentals preparation for security and cloud tracks.",
    keywords: [
      "security",
      "cybersecurity",
      "linux",
      "networking",
      "certification",
      "cloud",
    ],
  },
  {
    id: "res-nta-jee-uceed",
    title: "NTA JEE Main / CUET & IIT UCEED Official Portal",
    provider: "NTA & IIT Bombay",
    type: "Exam Portal",
    cost: "Free",
    duration: "Ongoing Prep",
    url: "https://jeemain.nta.nic.in/",
    whyItFits:
      "Official exam calendars, mock tests, and past papers for post-10th and Class 12 stream planning.",
    keywords: [
      "jee",
      "mpc",
      "mec",
      "cuet",
      "uceed",
      "exam",
      "class 10",
      "class 12",
      "stream",
    ],
  },
];

export function getCuratedResourcesForContext(
  query: string,
  careerTitle: string,
  stage: string
): SuggestedResource[] {
  const queryLower = query.toLowerCase();
  const queryTokens = queryLower
    .split(/[^a-z0-9+/]+/)
    .filter((t) => t.length >= 2);
  const combined = `${queryLower} ${careerTitle} ${stage}`.toLowerCase();

  const scored = CURATED_RESOURCE_CATALOG.map((item) => {
    let score = 0;
    const titleAndProvider = `${item.title} ${item.provider}`.toLowerCase();
    for (const token of queryTokens) {
      if (titleAndProvider.includes(token)) score += 6;
      if (item.keywords.some((kw) => kw === token || kw.includes(token))) {
        score += 4;
      }
    }
    for (const kw of item.keywords) {
      if (queryLower.includes(kw)) score += 5;
      else if (combined.includes(kw)) score += 1;
    }
    return { item, score };
  }).sort((a, b) => b.score - a.score);

  return scored.slice(0, 4).map(({ item }) => ({
    id: item.id,
    title: item.title,
    provider: item.provider,
    type: item.type,
    cost: item.cost,
    duration: item.duration,
    url: item.url,
    whyItFits: item.whyItFits,
  }));
}

export function parseGroundedResourcesPayload(
  rawText: string,
  groundingLinks: GroundingLink[],
  fallbackItems: SuggestedResource[],
  query: string,
  fetchedAt = new Date().toISOString()
): RealtimeResourcesPayload {
  let parsedResources: SuggestedResource[] = [];

  const jsonMatch =
    rawText.match(/```json\s*([\s\S]*?)```/i) ?? rawText.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      const candidate = jsonMatch[1] ?? jsonMatch[0];
      const parsed = JSON.parse(candidate) as {
        resources?: Array<Partial<SuggestedResource>>;
      };
      if (Array.isArray(parsed.resources)) {
        const validTypes: ResourceType[] = [
          "Course",
          "Certification",
          "Official Docs",
          "Exam Portal",
          "Practice",
        ];
        parsedResources = parsed.resources
          .filter((r) =>
            Boolean(r.title && r.url && /^https?:\/\//i.test(r.url))
          )
          .slice(0, 5)
          .map((r, i) => ({
            id: r.id || `live-res-${i}-${Date.now()}`,
            title: String(r.title),
            provider: String(r.provider || "Verified Web Source"),
            type: validTypes.includes(r.type as ResourceType)
              ? (r.type as ResourceType)
              : "Course",
            cost:
              r.cost === "Free" ||
              r.cost === "Free Audit / Paid Cert" ||
              r.cost === "Paid"
                ? r.cost
                : "Free Audit / Paid Cert",
            duration: String(r.duration || "Self-paced"),
            url: String(r.url),
            whyItFits: String(
              r.whyItFits || `Recommended live match for "${query}".`
            ),
          }));
      }
    } catch {
      // Fall back cleanly if model returned prose instead of valid JSON
    }
  }

  // Deduplicate verified Google Search grounding links
  const seenUrls = new Set<string>();
  const uniqueGrounding: GroundingLink[] = [];
  for (const link of groundingLinks) {
    if (
      !link.uri ||
      !/^https?:\/\//i.test(link.uri) ||
      seenUrls.has(link.uri)
    ) {
      continue;
    }
    seenUrls.add(link.uri);
    uniqueGrounding.push(link);
  }

  // If JSON parsing returned nothing, promote verified Google Search chunks into structured cards
  if (parsedResources.length === 0 && uniqueGrounding.length > 0) {
    parsedResources = uniqueGrounding.slice(0, 4).map((link, idx) => ({
      id: `chunk-res-${idx}-${Date.now()}`,
      title: link.title || `Resource for ${query}`,
      provider: new URL(link.uri).hostname.replace(/^www\./, ""),
      type: "Course",
      cost: "Free Audit / Paid Cert",
      duration: "Self-paced",
      url: link.uri,
      whyItFits: `Live web result grounded for ${query}.`,
    }));
  }

  const finalResources =
    parsedResources.length > 0 ? parsedResources : fallbackItems;

  return {
    query,
    resources: finalResources,
    groundingLinks: uniqueGrounding.slice(0, 6),
    fetchedAt,
    source: parsedResources.length > 0 ? "gemini-live-search" : "fallback",
  };
}

export function getCurriculumResourceUrl(
  topic: string,
  resourceTitle: string
): string {
  const combined = `${topic} ${resourceTitle}`.toLowerCase();
  if (
    combined.includes("narrowing") ||
    combined.includes("typescript handbook")
  ) {
    return "https://www.typescriptlang.org/docs/handbook/2/narrowing.html";
  }
  if (combined.includes("custom hooks") || combined.includes("react.dev")) {
    return "https://react.dev/learn/reusing-logic-with-custom-hooks";
  }
  if (
    combined.includes("express production") ||
    combined.includes("best practices")
  ) {
    return "https://expressjs.com/en/advanced/best-practice-performance.html";
  }
  if (
    combined.includes("structured output") ||
    combined.includes("google ai for developers")
  ) {
    return "https://ai.google.dev/gemini-api/docs/structured-output";
  }
  if (combined.includes("neetcode") || combined.includes("blind 75")) {
    return "https://neetcode.io/practice";
  }
  if (
    combined.includes("test runner") ||
    combined.includes("node:test") ||
    combined.includes("node.js built-in")
  ) {
    return "https://nodejs.org/api/test.html";
  }
  if (combined.includes("yc startup") || combined.includes("storytelling")) {
    return "https://www.ycombinator.com/library";
  }
  if (
    combined.includes("react") ||
    combined.includes("typescript") ||
    combined.includes("express") ||
    combined.includes("api")
  ) {
    return "https://fullstackopen.com/en/";
  }
  if (
    combined.includes("gemini") ||
    combined.includes("ai") ||
    combined.includes("llm") ||
    combined.includes("rag")
  ) {
    return "https://www.deeplearning.ai/short-courses/";
  }
  if (
    combined.includes("sql") ||
    combined.includes("postgres") ||
    combined.includes("database")
  ) {
    return "https://www.postgresql.org/docs/current/tutorial.html";
  }
  if (
    combined.includes("system design") ||
    combined.includes("docker") ||
    combined.includes("cloud")
  ) {
    return "https://github.com/donnemartin/system-design-primer";
  }
  if (
    combined.includes("dsa") ||
    combined.includes("algorithm") ||
    combined.includes("python")
  ) {
    return "https://neetcode.io/roadmap";
  }
  if (
    combined.includes("figma") ||
    combined.includes("ux") ||
    combined.includes("design")
  ) {
    return "https://help.figma.com/hc/en-us";
  }
  return "https://roadmap.sh/";
}

export interface AcademicStagePreset {
  id: string;
  label: string;
  stageName: string;
  currentTerm: string;
  examTarget: string;
  coreSubjects: string[];
  syllabusSplitPercent: number; // e.g. 60%
  academicTasks: AcademicTask[];
}

export const ACADEMIC_STAGE_PRESETS: AcademicStagePreset[] = [
  {
    id: "class-10",
    label: "Class 10 (Secondary / Board Exams)",
    stageName: "Class 10 / High School",
    currentTerm: "Term 2 / Pre-Boards & Final Board Exam",
    examTarget: "CBSE/State Board Exams in 45 days · 90%+ Target",
    coreSubjects: [
      "Mathematics (Trigonometry & Quadratic Equations)",
      "Science (Physics Mechanics, Chemistry Reactions, Biology)",
      "Social Sciences & History",
      "Foundation IT / Algorithmic Logic",
    ],
    syllabusSplitPercent: 70,
    academicTasks: [
      {
        id: "c10-1",
        title:
          "Solve Class 10 Previous 5-Year Board Math Papers (Trigonometry & Geometry)",
        subject: "Mathematics",
        deadline: "In 8 days",
        done: true,
      },
      {
        id: "c10-2",
        title: "Revise Physics Light & Electricity numerical problem sets",
        subject: "Science",
        deadline: "In 14 days",
        done: false,
      },
      {
        id: "c10-3",
        title: "Complete Python Scratch logic problem set 1 for IT elective",
        subject: "IT / Logic",
        deadline: "This weekend",
        done: false,
      },
    ],
  },
  {
    id: "class-11",
    label: "Class 11 (Science MPC / Commerce with Math)",
    stageName: "Class 11 (MPC / MEC)",
    currentTerm: "Semester 2 / Annual School Exams & Foundation JEE",
    examTarget: "Class 11 Annual Exams + Foundation Entrance Mocks",
    coreSubjects: [
      "Physics (Mechanics, Gravitation & Thermodynamics)",
      "Chemistry (Atomic Structure & Chemical Bonding)",
      "Mathematics (Calculus Limits, Derivatives & Vectors)",
      "Computer Science (Python Syntax & Algorithms)",
    ],
    syllabusSplitPercent: 65,
    academicTasks: [
      {
        id: "c11-1",
        title: "Master Calculus Limits & Derivatives problem set",
        subject: "Mathematics",
        deadline: "In 7 days",
        done: true,
      },
      {
        id: "c11-2",
        title: "Complete Physics Rotational Dynamics and Momentum problems",
        subject: "Physics",
        deadline: "In 12 days",
        done: false,
      },
      {
        id: "c11-3",
        title:
          "Submit Python File Handling and List manipulation school lab record",
        subject: "Computer Science",
        deadline: "Friday",
        done: false,
      },
    ],
  },
  {
    id: "class-12",
    label: "Class 12 (Board Exams & National Entrances)",
    stageName: "Class 12 (Boards & Entrances)",
    currentTerm: "Pre-Boards & National Entrance Season",
    examTarget: "Class 12 Boards (Feb) & JEE Main / CUET (Apr)",
    coreSubjects: [
      "Mathematics (Integrals, Differential Equations & Probability)",
      "Physics (Electromagnetism, Optics & Modern Physics)",
      "Chemistry (Organic Reactions & Electrochemistry)",
      "Computer Science (SQL, Stacks, Queues & Networks)",
    ],
    syllabusSplitPercent: 75,
    academicTasks: [
      {
        id: "c12-1",
        title:
          "Submit Class 12 Physics & Chemistry Practical Record Books for External Viva",
        subject: "Board Practicals",
        deadline: "In 5 days",
        done: true,
      },
      {
        id: "c12-2",
        title:
          "Take full-length JEE Main / CUET timed mock test & analyze error log",
        subject: "Entrance Mocks",
        deadline: "This Sunday",
        done: false,
      },
      {
        id: "c12-3",
        title:
          "Revise SQL Table joins and Python Stack implementations for CS practical",
        subject: "Computer Science",
        deadline: "In 9 days",
        done: false,
      },
    ],
  },
  {
    id: "college-1st-yr",
    label: "1st Year College (Sem 1–2 / CS & Engg Basics)",
    stageName: "1st Year B.Tech / BCA",
    currentTerm: "Semester 2 (Foundations & Programming Basics)",
    examTarget: "Midterm Assessments in 20 days · Lab Practicals",
    coreSubjects: [
      "Engineering Mathematics (Linear Algebra & Multivariable Calculus)",
      "Problem Solving & Programming in C / Python",
      "Basic Electrical & Digital Electronics",
      "Engineering Physics & Programming Lab",
    ],
    syllabusSplitPercent: 55,
    academicTasks: [
      {
        id: "col1-1",
        title:
          "Complete C/Python Dynamic Memory Allocation & Pointer Lab Assignment",
        subject: "Programming Lab",
        deadline: "In 6 days",
        done: true,
      },
      {
        id: "col1-2",
        title:
          "Review Linear Algebra Matrix Eigenvalues & Diagonalization for Midterms",
        subject: "Mathematics",
        deadline: "In 12 days",
        done: false,
      },
      {
        id: "col1-3",
        title: "Build and push first command-line Python utility to GitHub",
        subject: "Skill / Portfolio",
        deadline: "This weekend",
        done: false,
      },
    ],
  },
  {
    id: "college-2nd-yr",
    label: "2nd Year College (Sem 3–4 / Core Subjects & DSA)",
    stageName: "2nd Year B.Tech / BCA",
    currentTerm: "Semester 3 (Data Structures & DBMS Focus)",
    examTarget: "Semester Midterms in 18 days · DSA & SQL Lab Viva",
    coreSubjects: [
      "Data Structures & Algorithms (Trees, Graphs & Dynamic Programming)",
      "Database Management Systems (SQL, Normalization & ACID)",
      "Object-Oriented Programming (Java / C++)",
      "Discrete Mathematical Structures",
    ],
    syllabusSplitPercent: 50,
    academicTasks: [
      {
        id: "col2-1",
        title:
          "Implement Binary Search Trees & Graph BFS/DFS for College DSA Lab",
        subject: "DSA Lab",
        deadline: "In 4 days",
        done: true,
      },
      {
        id: "col2-2",
        title:
          "Design 3NF Relational Database Schema & SQL Queries for DBMS Course Project",
        subject: "DBMS Course",
        deadline: "In 10 days",
        done: false,
      },
      {
        id: "col2-3",
        title:
          "Solve 15 LeetCode Medium questions on HashMaps, Heaps, and Two Pointers",
        subject: "DSA Practice",
        deadline: "This Sunday",
        done: false,
      },
    ],
  },
  {
    id: "college-3rd-yr",
    label: "3rd Year College (Sem 5–6 / Systems & Internships)",
    stageName: "3rd Year B.Tech / BCA",
    currentTerm: "Semester 5 (Systems & On-Campus Internship Drive)",
    examTarget: "Internship Assessment Tests + Semester End Finals",
    coreSubjects: [
      "Operating Systems (Process Scheduling, Concurrency & Virtual Memory)",
      "Computer Networks (TCP/IP, Routing & Socket Programming)",
      "Software Engineering & Agile Methodologies",
      "Minor Academic Project & Systems Lab",
    ],
    syllabusSplitPercent: 45,
    academicTasks: [
      {
        id: "col3-1",
        title:
          "Complete OS CPU Scheduling and Mutex Concurrency lab assignment",
        subject: "Operating Systems",
        deadline: "In 8 days",
        done: true,
      },
      {
        id: "col3-2",
        title:
          "Submit Minor Academic Project Synopsis with System Architecture diagram",
        subject: "Minor Project",
        deadline: "In 14 days",
        done: false,
      },
      {
        id: "col3-3",
        title:
          "Complete 2 timed System Design and API architecture practice drills",
        subject: "Internship Prep",
        deadline: "This weekend",
        done: false,
      },
    ],
  },
  {
    id: "college-final-yr",
    label: "Final Year College (Sem 7–8 / Capstone & Placements)",
    stageName: "Final Year B.Tech / BCA",
    currentTerm: "Semester 7 (Major Project Phase 1 & Campus Placements)",
    examTarget: "Campus Placement Drives & Major Capstone Project Viva",
    coreSubjects: [
      "Major Capstone Project (Architecture, Deployment & Viva)",
      "Distributed Systems & Cloud Computing Architectures",
      "Information Security & Applied Cryptography",
      "Technical Viva Voce & Technical Aptitude",
    ],
    syllabusSplitPercent: 35,
    academicTasks: [
      {
        id: "col4-1",
        title:
          "Deploy Major Capstone Project Phase 1 to Cloud with live URL and Docs",
        subject: "Major Project",
        deadline: "In 7 days",
        done: true,
      },
      {
        id: "col4-2",
        title:
          "Complete 5 Company-Specific Coding & Technical Assessment mocks",
        subject: "Placements",
        deadline: "In 12 days",
        done: false,
      },
      {
        id: "col4-3",
        title:
          "Refine Google XYZ Resume bullet points and LinkedIn portfolio link",
        subject: "Career / Resume",
        deadline: "Friday",
        done: false,
      },
    ],
  },
  {
    id: "recent-grad",
    label: "Recent Graduate / Early Career",
    stageName: "Recent Graduate",
    currentTerm: "Post-Graduation Industry Onboarding",
    examTarget: "Off-Campus Technical Interviews & Open-Source PRs",
    coreSubjects: [
      "Production Systems Architecture & Clean Code",
      "Microservices, Docker & CI/CD Pipelines",
      "High-Concurrency Database Optimization",
      "API Security & Observability",
    ],
    syllabusSplitPercent: 20,
    academicTasks: [
      {
        id: "rg-1",
        title: "Ship production capstone app with CI/CD and tests on GitHub",
        subject: "Proof of Work",
        deadline: "In 5 days",
        done: true,
      },
      {
        id: "rg-2",
        title:
          "Reach out to 5 engineering alumni for resume feedback / referrals",
        subject: "Networking",
        deadline: "In 10 days",
        done: false,
      },
      {
        id: "rg-3",
        title: "Complete 45-minute timed System Design drill in Practice Arena",
        subject: "Interview Arena",
        deadline: "This Sunday",
        done: false,
      },
    ],
  },
];

export function getAcademicContextForStage(
  stage: string,
  weeklyHours: number = 14
): AcademicContext {
  const normalized = stage.toLowerCase();
  let matched = ACADEMIC_STAGE_PRESETS.find((p) => p.id === "college-2nd-yr")!;

  if (
    normalized.includes("10") ||
    normalized.includes("secondary") ||
    normalized.includes("high school")
  ) {
    matched = ACADEMIC_STAGE_PRESETS.find((p) => p.id === "class-10")!;
  } else if (normalized.includes("11")) {
    matched = ACADEMIC_STAGE_PRESETS.find((p) => p.id === "class-11")!;
  } else if (normalized.includes("12") || normalized.includes("entrance")) {
    matched = ACADEMIC_STAGE_PRESETS.find((p) => p.id === "class-12")!;
  } else if (normalized.includes("1st") || normalized.includes("first")) {
    matched = ACADEMIC_STAGE_PRESETS.find((p) => p.id === "college-1st-yr")!;
  } else if (
    normalized.includes("3rd") ||
    normalized.includes("third") ||
    normalized.includes("junior")
  ) {
    matched = ACADEMIC_STAGE_PRESETS.find((p) => p.id === "college-3rd-yr")!;
  } else if (
    normalized.includes("final") ||
    normalized.includes("4th") ||
    normalized.includes("fourth") ||
    normalized.includes("senior")
  ) {
    matched = ACADEMIC_STAGE_PRESETS.find((p) => p.id === "college-final-yr")!;
  } else if (normalized.includes("grad") || normalized.includes("alumni")) {
    matched = ACADEMIC_STAGE_PRESETS.find((p) => p.id === "recent-grad")!;
  }

  const hours = Math.max(4, weeklyHours);
  const syllabusHours = Math.max(
    2,
    Math.round((hours * matched.syllabusSplitPercent) / 100)
  );
  const skillsHours = Math.max(2, hours - syllabusHours);

  return {
    stageId: matched.id,
    stageName: matched.stageName,
    currentTerm: matched.currentTerm,
    examTarget: matched.examTarget,
    coreSubjects: [...matched.coreSubjects],
    syllabusHours,
    skillsHours,
    academicTasks: matched.academicTasks.map((t) => ({ ...t })),
  };
}

export function calculateAcademicProgress(tasks: AcademicTask[]): number {
  if (!tasks || tasks.length === 0) return 0;
  const done = tasks.filter((t) => t.done).length;
  return Math.round((done / tasks.length) * 100);
}

export function toggleAcademicTask(
  tasks: AcademicTask[],
  taskId: string
): AcademicTask[] {
  return tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
}

export function addAcademicTask(
  tasks: AcademicTask[],
  title: string,
  subject: string,
  deadline: string
): AcademicTask[] {
  const newTask: AcademicTask = {
    id: `acad-task-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    title: title.trim(),
    subject: subject.trim() || "Coursework",
    deadline: deadline.trim() || "Upcoming",
    done: false,
  };
  return [newTask, ...tasks];
}
