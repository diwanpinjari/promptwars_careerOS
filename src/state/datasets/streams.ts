import { StreamCategory, StreamOption } from "../../types/career";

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
