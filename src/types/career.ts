export type PersonaId = "diwan" | "aarav" | "sneha" | "custom";

export type WorkspaceTab =
  | "dashboard"
  | "explorer"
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

export type AiSource = "gemini" | "fallback";

export interface SimulatorSliders {
  coding: number; // 0-100
  building: number; // 0-100
  communication: number; // 0-100
  weeklyHours: number; // 4-30
}

export interface CareerRecommendation {
  id: string;
  title: string;
  matchPercentage: number;
  rationale: string;
  whyRecommended?: string;
  demandIndex: string;
  salaryBand?: string;
  academicPrerequisite?: string;
  proofOfWorkBar?: string;
  academicAlignment?: string[];
  recommendedStreamOrDegree?: string;
  dayInLife?: string;
  coreSkillsToLearn?: string[];
  nextMilestone: string;
  branches: string[];
  recommendedResources?: Array<{
    title: string;
    provider: string;
    type: ResourceType;
    url: string;
  }>;
}

export interface CareerSuggestion {
  id: string;
  category:
    | "Stream & Degree"
    | "Skill Priority"
    | "Portfolio Proof"
    | "Opportunity Strategy";
  title: string;
  detail: string;
  actionLabel: string;
  targetTab: WorkspaceTab;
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
  resourceUrl?: string;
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

export interface ShipChecklist {
  publicRepo: boolean;
  noSecrets: boolean;
  liveDemo: boolean;
  readmeReady: boolean;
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
  shipChecklist?: ShipChecklist;
}

export type OpportunityCategory =
  | "Hackathon"
  | "Buildathon"
  | "Open Source"
  | "Internship";

export type OpportunityStageFilter =
  | "All Stages"
  | "High School"
  | "Early College"
  | "Final Year";

export interface Opportunity {
  id: string;
  title: string;
  organizer: string;
  category: OpportunityCategory;
  targetStage?: "High School" | "Early College" | "Final Year" | "All";
  daysLeft: number;
  prizeOrStipend: string;
  matchScore: number;
  eligibilityReason: string;
  skillsSharpened: string[];
  bookmarked?: boolean;
  addedToActionPlan?: boolean;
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
  source?: AiSource;
}

export interface BulletCoachResult {
  score: number;
  improved: string;
  explanation: string;
  source?: AiSource;
}

export interface EligibilityAnalysis {
  matchScore: number;
  verdict: string;
  matchedSkills: string[];
  missingGaps: string[];
  actionTips: string[];
  source?: AiSource;
}

export interface RubricScores {
  clarity: number;
  depth: number;
  practicality: number;
}

export interface InterviewTurn {
  role: "interviewer" | "candidate";
  text: string;
  score?: number;
  rubric?: RubricScores;
  feedback?: string;
  nextTip?: string;
  source?: AiSource;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
  source?: AiSource;
}

export interface DiagnosticQuestion {
  id: string;
  prompt: string;
  options: string[];
}

export interface WeeklyActionTask {
  id: string;
  text: string;
  targetTab: WorkspaceTab;
  done: boolean;
}

export interface NextBestMove {
  title: string;
  reason: string;
  ctaLabel: string;
  targetTab: WorkspaceTab;
  stepNumber: 1 | 2 | 3 | 4;
}

export interface AcademicTask {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  done: boolean;
}

export interface AcademicContext {
  stageId: string;
  stageName: string;
  currentTerm: string;
  examTarget: string;
  targetGpaOrMarks: string;
  coreSubjects: string[];
  syllabusHours: number;
  skillsHours: number;
  academicTasks: AcademicTask[];
}

export interface CustomProfileInput {
  name: string;
  stage: string;
  currentTerm?: string;
  currentSubjects?: string[];
  targetGpaOrMarks?: string;
  interests: string[];
  weeklyHours: number;
  goal: string;
}

export type StreamCategory = "After Class 10" | "College Branch";

export interface StreamOption {
  id: string;
  category: StreamCategory;
  name: string;
  fullName: string;
  subjectsOrFocus: string;
  entranceExams: string[];
  duration: string;
  difficulty: "Moderate" | "High" | "Selective";
  careerOutcomes: string[];
  backupSwitch: string;
  idealFor: string;
  suggestedResources?: Array<{
    title: string;
    provider: string;
    type: ResourceType;
    url: string;
  }>;
}

export type ResourceType =
  | "Course"
  | "Certification"
  | "Official Docs"
  | "Exam Portal"
  | "Practice";

export interface SuggestedResource {
  id: string;
  title: string;
  provider: string;
  type: ResourceType;
  cost: "Free" | "Free Audit / Paid Cert" | "Paid";
  duration: string;
  url: string;
  whyItFits: string;
}

export interface GroundingLink {
  title: string;
  uri: string;
}

export interface RealtimeResourcesPayload {
  query: string;
  resources: SuggestedResource[];
  groundingLinks: GroundingLink[];
  fetchedAt: string;
  source: "gemini-live-search" | "fallback";
}

export interface PeerBenchmark {
  id: string;
  alias: string;
  startingPoint: string;
  targetRole: string;
  stageTag: "School -> College" | "College -> Internship" | "Final Year -> Offer";
  firstBreak: string;
  outcome: string;
  timeline: Array<{
    period: string;
    action: string;
    proof: string;
  }>;
  checkpointToAdopt: {
    title: string;
    description: string;
    phase: RoadmapPhase;
    targetDeadline: string;
  };
}

export type WeekdayKey = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export interface StudyBlock {
  day: WeekdayKey;
  timeSlot: string;
  focus: string;
  hours: number;
  completed: boolean;
}

export interface StudyStreakState {
  count: number;
  lastLoggedDate: string | null;
  loggedDays: WeekdayKey[];
}

export type PracticeTopic =
  | "All Topics"
  | "DSA & Logic"
  | "Web & APIs"
  | "System Design"
  | "AI & Data"
  | "Product & SQL";

export interface PracticeQuestion {
  id: string;
  topic: Exclude<PracticeTopic, "All Topics">;
  difficulty: "Foundations" | "Intermediate" | "Interview";
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  skillBoostTarget: string;
}

export interface PersonaProfile {
  id: PersonaId;
  name: string;
  shortLabel: string;
  stage: string;
  headline: string;
  avatarUrl: string;
  goalSummary: string;
  sliders: SimulatorSliders;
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
  weeklyTasks: WeeklyActionTask[];
  copilotMessages: ChatMessage[];
  studySchedule?: StudyBlock[];
  studyStreak?: StudyStreakState;
  academicContext?: AcademicContext;
  practiceHistory?: {
    sessionsCompleted: number;
    totalCorrect: number;
    totalAnswered: number;
  };
}
