export { STREAM_AND_BRANCH_OPTIONS, filterStreams } from "./datasets/streams";
export {
  PEER_BENCHMARKS,
  adoptBenchmarkMilestone,
} from "./datasets/benchmarks";
export {
  PRACTICE_ARENA_BANK,
  filterPracticeQuestions,
  scorePracticeSession,
  applySkillDeltasToMatrix,
} from "./datasets/practiceArena";
export {
  buildWeeklySchedule,
  buildIcsCalendar,
  logStudyStreakToday,
} from "./datasets/planner";
export { CURATED_RESOURCE_CATALOG } from "./datasets/curatedCatalog";
export {
  getCuratedResourcesForContext,
  parseGroundedResourcesPayload,
  getCurriculumResourceUrl,
} from "./datasets/resources";
export {
  type AcademicStagePreset,
  ACADEMIC_STAGE_PRESETS,
  getAcademicContextForStage,
  calculateAcademicProgress,
  toggleAcademicTask,
  addAcademicTask,
} from "./datasets/academics";
