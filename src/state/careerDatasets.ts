import {
  Opportunity,
  PeerBenchmark,
  PracticeQuestion,
  PracticeTopic,
  RoadmapMilestone,
  SkillMetric,
  StreamCategory,
  StreamOption,
  StudyBlock,
  StudyStreakState,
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
    entranceExams: ["JEE Main / Advanced", "BITSAT", "KCET / MHT-CET / EAPCET", "SAT"],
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
  },
  {
    id: "polytechnic",
    category: "After Class 10",
    name: "Polytechnic Diploma (CS / IT / Electronics)",
    fullName: "3-Year Hands-On Engineering Diploma + Lateral B.Tech",
    subjectsOrFocus:
      "C/Python Programming, Web Development, Databases, Computer Hardware",
    entranceExams: ["State Polytechnic CET", "Lateral Entry (ECET / LEET) to 2nd Yr B.Tech"],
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
  },
  {
    id: "btech-cse",
    category: "College Branch",
    name: "B.Tech CSE (Computer Science & Engineering)",
    fullName: "Core Computer Science, Systems & Software Engineering",
    subjectsOrFocus:
      "DSA, Operating Systems, DBMS, Computer Networks, Compilers, Web/Cloud",
    entranceExams: ["JEE Main", "BITSAT", "VITEEE / SRMJEEE", "State CETs / GATE"],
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
  },
  {
    id: "btech-aids",
    category: "College Branch",
    name: "B.Tech AI & Data Science",
    fullName: "Artificial Intelligence, Machine Learning & Statistical Computing",
    subjectsOrFocus:
      "Linear Algebra, Probability, Python ML, Deep Learning, NLP & Data Engineering",
    entranceExams: ["JEE Main", "State CETs", "CUET / University Entrance", "GATE DA"],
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
  },
  {
    id: "bdes-ux",
    category: "College Branch",
    name: "B.Des / HCI & Product Design",
    fullName: "Bachelor of Design in Interaction, UX & Digital Products",
    subjectsOrFocus:
      "Design Systems, User Research, Prototyping, Accessibility, Creative Coding",
    entranceExams: ["UCEED (IITs)", "NID DAT", "NIFT / MITID", "Portfolio Review"],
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
  },
];

export const PEER_BENCHMARKS: PeerBenchmark[] = [
  {
    id: "bench-school-1",
    alias: "Rohan V. (Started Class 10 -> IIIT Hyderabad CSE)",
    startingPoint: "Unsure between MPC vs Commerce after Class 10 boards",
    targetRole: "Full-Stack AI Product Engineer",
    stageTag: "School -> College",
    firstBreak: "Built 2 Python + HTML study tools in Class 11 & won school hackathon",
    outcome: "Picked MPC + CS, cleared JEE Main (98.7%ile), interned after 1st year",
    timeline: [
      {
        period: "Class 10 Summer",
        action: "Chose Science MPC + CS; finished free CS50 Python basics in 4 weeks",
        proof: "3 small CLI scripts pushed to GitHub",
      },
      {
        period: "Class 11–12",
        action: "Focused 85% on PCM boards/JEE and 2 hrs every Sunday building mini web apps",
        proof: "Built a Pomodoro + revision tracker used by 40 classmates",
      },
      {
        period: "College Year 1",
        action: "Entered 2 weekend hackathons with React + Gemini structured JSON",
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
    alias: "Ananya K. (Tier-2 College CSE -> Product Startup SDE)",
    startingPoint: "1st Year CSE knowing only C syntax, intimidated by seniors",
    targetRole: "Full-Stack AI Product Engineer",
    stageTag: "College -> Internship",
    firstBreak: "Merged 2 documentation/UI fixes during Hacktoberfest -> won campus buildathon",
    outcome: "Landed ₹35,000/mo sophomore summer internship & ₹18 LPA PPO",
    timeline: [
      {
        period: "Sem 2",
        action: "Stopped tutorial hopping; rebuilt a clone + 1 original campus utility in TypeScript",
        proof: "Live Vercel demo + README with architecture diagram",
      },
      {
        period: "Sem 3–4",
        action: "Practiced 3 DSA problems/week + Express REST APIs & Postgres schemas",
        proof: "120 solved pattern problems + 2 deployed full-stack apps",
      },
      {
        period: "Sem 5",
        action: "Cold-emailed 18 startup founders with 60-second Loom demo + XYZ resume",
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
    alias: "Karthik R. (ECE Branch -> Applied AI & Data Engineer)",
    startingPoint: "2nd Year ECE worried non-CS branch would block AI roles",
    targetRole: "Applied AI & Data Engineer",
    stageTag: "College -> Internship",
    firstBreak: "Published an evaluation benchmark notebook for PDF RAG retrieval accuracy",
    outcome: "Cleared GSoC-style open-source fellowship & joined AI Systems team",
    timeline: [
      {
        period: "Sem 3",
        action: "Completed Probability, Linear Algebra & SQL alongside ECE labs",
        proof: "SQL + Pandas exploratory notebook on public transit dataset",
      },
      {
        period: "Sem 4–5",
        action: "Built a FastAPI + Gemini evaluation harness measuring groundedness & latency",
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
    alias: "Meera S. (Final Year -> Backend & Cloud Platform Engineer)",
    startingPoint: "Solid DSA (180 problems) but weak system design & empty live demos",
    targetRole: "Cloud & Developer Platform Engineer",
    stageTag: "Final Year -> Offer",
    firstBreak: "Rewrote resume with Google XYZ numbers & Dockerized capstone API",
    outcome: "Converted 2 off-campus backend offers after 5 mock interview drills",
    timeline: [
      {
        period: "Sem 7 Start",
        action: "Containerized Express + Postgres app with rate limiting & automated tests",
        proof: "99.9% pass on integration suite + latency metrics",
      },
      {
        period: "Sem 7 Mid",
        action: "Ran 6 timed system design & mock Q&A sessions focusing on trade-offs",
        proof: "Improved mock rubric depth score from 61 to 88",
      },
      {
        period: "Sem 8",
        action: "Tracked 28 targeted roles in Kanban pipeline using JD gap analysis",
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

const WEEKDAYS: WeekdayKey[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function buildWeeklySchedule(
  weeklyHours: number,
  branch: string,
  topGapSkill: string
): StudyBlock[] {
  const clampedHours = Math.max(4, Math.min(30, Math.round(weeklyHours)));
  // Distribute cleanly across 5 study days + 1 weekend build + 1 light review/rest or 7 balanced slots
  const weights = [0.14, 0.14, 0.14, 0.12, 0.12, 0.22, 0.12];
  const raw = weights.map((w) => Math.max(0.5, Math.round(clampedHours * w * 2) / 2));
  let diff = Math.round((clampedHours - raw.reduce((a, b) => a + b, 0)) * 2) / 2;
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
    t.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");

  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CareerOS//Study & Opportunity Planner//EN",
    "CALSCALE:GREGORIAN",
    `X-WR-CALNAME:${escapeText(studentName)} CareerOS Plan`,
  ];

  const currentDow = referenceDate.getUTCDay();
  const mondayBase = new Date(referenceDate);
  const daysToNextMonday = ((1 - currentDow + 7) % 7) || 7;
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

    const end = new Date(start.getTime() + Math.max(30, Math.round(b.hours * 60)) * 60000);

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
  const dowNames: WeekdayKey[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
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
    (m) => m.title.toLowerCase() === benchmark.checkpointToAdopt.title.toLowerCase()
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
    topic === "All Topics"
      ? bank
      : bank.filter((q) => q.topic === topic);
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
      skillDeltas[q.skillBoostTarget] = (skillDeltas[q.skillBoostTarget] ?? 0) + 4;
    } else if (typeof picked === "number") {
      skillDeltas[q.skillBoostTarget] = (skillDeltas[q.skillBoostTarget] ?? 0) + 1;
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
        (token === "dsa" && (lowerName.includes("data structures") || lowerName.includes("algorithm"))) ||
        (token === "ai" && (lowerName.includes("ai") || lowerName.includes("llm") || lowerName.includes("python"))) ||
        (token === "backend" && (lowerName.includes("api") || lowerName.includes("backend") || lowerName.includes("express"))) ||
        (token === "product" && (lowerName.includes("communication") || lowerName.includes("product") || lowerName.includes("pitch")))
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
