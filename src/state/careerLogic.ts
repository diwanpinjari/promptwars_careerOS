import {
  DiagnosticQuestion,
  JobApplication,
  KanbanColumn,
  MilestoneStatus,
  Opportunity,
  OpportunityCategory,
  PersonaProfile,
} from "../types/career";

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "affinity",
    prompt: "Which class or problem area naturally keeps you absorbed the longest?",
    options: [
      "Logic puzzles, algorithms, and building software tools",
      "Mathematics, physics, and understanding how complex systems work",
      "Visual design, storytelling, and shaping user experiences",
      "Business strategy, markets, and organizing people to ship goals",
    ],
  },
  {
    id: "creation_style",
    prompt: "If you had one free weekend to make something from scratch, what would you build?",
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
    prompt: "What kind of early-career path excites you most over the next 3 years?",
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

export function cycleMilestoneStatus(current: MilestoneStatus): MilestoneStatus {
  if (current === "Not Started") return "In Progress";
  if (current === "In Progress") return "Completed";
  return "Not Started";
}

export function calculateReadinessScore(persona: PersonaProfile): number {
  const totalMilestones = persona.milestones.length || 1;
  const milestonePoints = persona.milestones.reduce((acc, m) => {
    if (m.status === "Completed") return acc + 1;
    if (m.status === "In Progress") return acc + 0.45;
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

  const dailyBonus =
    persona.dailyChallenge.answeredIndex === persona.dailyChallenge.correctIndex
      ? 5
      : persona.dailyChallenge.answeredIndex !== null
        ? 2
        : 0;

  const atsBonus = persona.resumeScan
    ? (persona.resumeScan.atsScore / 100) * 15
    : 4;

  const weighted =
    milestoneRatio * 34 +
    skillRatio * 32 +
    curriculumDone * 7 +
    projectsStarted * 7 +
    atsBonus +
    dailyBonus;

  return Math.max(12, Math.min(99, Math.round(weighted)));
}

export function filterOpportunities(
  opportunities: Opportunity[],
  category: OpportunityCategory | "All",
  searchQuery: string
): Opportunity[] {
  const q = searchQuery.trim().toLowerCase();
  return opportunities.filter((opp) => {
    const matchesCategory = category === "All" || opp.category === category;
    if (!matchesCategory) return false;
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

export function getCountdownLabel(daysLeft: number): string {
  if (daysLeft <= 0) return "Closing today";
  if (daysLeft === 1) return "Closing in 1 day";
  if (daysLeft <= 5) return `Closing in ${daysLeft} days`;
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
Target Career: ${activeCareer} (${persona.selectedBranch})
Readiness Score: ${readiness}%
Upcoming Milestones: ${pendingMilestones || "All complete"}
Urgent Deadlines: ${urgentOpps || "None this week"}
Current Skills: ${persona.skills.map((s) => `${s.name}: ${s.current}/${s.benchmark}`).join(", ")}`;
}
