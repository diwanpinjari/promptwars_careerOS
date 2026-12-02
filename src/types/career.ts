export type PersonaId = "diwan" | "aarav" | "sneha";

export type WorkspaceTab =
  | "dashboard"
  | "roadmap"
  | "projects"
  | "opportunities"
  | "identity"
  | "copilot";

export type MilestoneStatus = "Not Started" | "In Progress" | "Completed";

export type RoadmapPhase =
  | "Foundations"
  | "Intermediate Mastery"
  | "Portfolio & Hackathons"
  | "Industry Placements";

export interface CareerRecommendation {
  id: string;
  title: string;
  matchPercentage: number;
  rationale: string;
  demandIndex: string;
  nextMilestone: string;
  branches: string[];
}

export interface RoadmapMilestone {
  id: string;
  phase: RoadmapPhase;
  title: string;
  description: string;
  targetDeadline: string;
  status: MilestoneStatus;
}

export interface SkillMetric {
  name: string;
  current: number;
  benchmark: number;
  category: string;
}

export interface MicroCurriculumDay {
  day: number;
  topic: string;
  resourceTitle: string;
  resourceType: "Docs" | "Video" | "Interactive" | "Practice";
  drill: string;
  completed?: boolean;
}

export interface DailyChallenge {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  answeredIndex: number | null;
}

export interface ProjectBlueprint {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Capstone";
  summary: string;
  techStack: string[];
  repoStructure: string;
  sampleReadme: string;
  goodFirstIssues: string[];
  showcaseTags: string[];
  started?: boolean;
}

export type OpportunityCategory =
  | "Hackathon"
  | "Buildathon"
  | "Open Source"
  | "Internship";

export interface Opportunity {
  id: string;
  title: string;
  organizer: string;
  category: OpportunityCategory;
  daysLeft: number;
  prizeOrStipend: string;
  matchScore: number;
  eligibilityReason: string;
  skillsSharpened: string[];
  bookmarked?: boolean;
}

export type KanbanColumn = "Saved" | "Applied" | "Interviewing" | "Offers";

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  compensation: string;
  column: KanbanColumn;
  appliedDate: string;
  matchScore: number;
}

export interface ResumeScanResult {
  atsScore: number;
  summary: string;
  missingKeywords: string[];
  xyzRewrites: Array<{
    original: string;
    improved: string;
  }>;
}

export interface EligibilityAnalysis {
  matchScore: number;
  verdict: string;
  matchedSkills: string[];
  missingGaps: string[];
  actionTips: string[];
}

export interface InterviewTurn {
  role: "interviewer" | "candidate";
  text: string;
  score?: number;
  feedback?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface DiagnosticQuestion {
  id: string;
  prompt: string;
  options: string[];
}

export interface PersonaProfile {
  id: PersonaId;
  name: string;
  shortLabel: string;
  stage: string;
  headline: string;
  avatarUrl: string;
  goalSummary: string;
  diagnosticCompleted: boolean;
  diagnosticAnswers: Record<string, string>;
  recommendations: CareerRecommendation[];
  selectedCareerId: string;
  selectedBranch: string;
  milestones: RoadmapMilestone[];
  skills: SkillMetric[];
  curriculum: MicroCurriculumDay[];
  dailyChallenge: DailyChallenge;
  projects: ProjectBlueprint[];
  opportunities: Opportunity[];
  applications: JobApplication[];
  resumeText: string;
  resumeScan: ResumeScanResult | null;
  weeklyBriefing: string[];
  copilotMessages: ChatMessage[];
}
