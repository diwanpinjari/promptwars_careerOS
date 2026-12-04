import { AcademicContext, AcademicTask } from "../../types/career";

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
    examTarget: "CBSE/State Board Exams & Curriculum",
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
    examTarget: "Core Theory & Lab Practicals",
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
          "Review Linear Algebra Matrix Eigenvalues & Diagonalization problem sets",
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
    examTarget: "Core Coursework & Lab Practicals",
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
