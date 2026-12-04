import test from "node:test";
import assert from "node:assert/strict";
import {
  adoptBenchmarkMilestone,
  applySkillDeltasToMatrix,
  buildIcsCalendar,
  buildWeeklySchedule,
  filterPracticeQuestions,
  filterStreams,
  getCuratedResourcesForContext,
  getCurriculumResourceUrl,
  logStudyStreakToday,
  parseGroundedResourcesPayload,
  PEER_BENCHMARKS,
  PRACTICE_ARENA_BANK,
  scorePracticeSession,
  STREAM_AND_BRANCH_OPTIONS,
  getAcademicContextForStage,
  calculateAcademicProgress,
  toggleAcademicTask,
  addAcademicTask,
} from "./careerDatasets";
import { PERSONA_SEED_DATA } from "./personas";

test("buildWeeklySchedule allocates 7 days summing accurately to target weeklyHours", () => {
  const blocks = buildWeeklySchedule(
    14,
    "Frontend & AI UX Systems",
    "System Design"
  );
  assert.equal(blocks.length, 7);
  const total = blocks.reduce((acc, b) => acc + b.hours, 0);
  assert.equal(total, 14);

  const highHours = buildWeeklySchedule(22, "Backend & APIs", "SQL");
  assert.equal(
    highHours.reduce((acc, b) => acc + b.hours, 0),
    22
  );
});

test("buildIcsCalendar produces valid RFC 5545 calendar with study blocks and deadlines", () => {
  const diwan = PERSONA_SEED_DATA.diwan;
  const blocks = buildWeeklySchedule(
    diwan.sliders.weeklyHours,
    diwan.selectedBranch,
    "System Design"
  );
  const ics = buildIcsCalendar(
    blocks,
    diwan.opportunities,
    diwan.name,
    new Date("2026-12-02T10:00:00Z")
  );

  assert.equal(ics.startsWith("BEGIN:VCALENDAR"), true);
  assert.equal(ics.endsWith("END:VCALENDAR"), true);
  assert.equal(ics.includes("BEGIN:VEVENT"), true);
  assert.equal(ics.includes("CareerOS Study"), true);
  assert.equal(ics.includes("Deadline: PromptWars"), true);
});

test("logStudyStreakToday increments streak once per day and blocks double counting", () => {
  const day = new Date("2026-12-02T12:00:00Z");
  const first = logStudyStreakToday(
    { count: 3, lastLoggedDate: "2026-12-01", loggedDays: ["Mon", "Tue"] },
    day
  );
  assert.equal(first.alreadyLoggedToday, false);
  assert.equal(first.streak.count, 4);
  assert.equal(first.streak.loggedDays.includes("Wed"), true);

  const second = logStudyStreakToday(first.streak, day);
  assert.equal(second.alreadyLoggedToday, true);
  assert.equal(second.streak.count, 4);
});

test("filterStreams filters by category and search keyword", () => {
  const after10 = filterStreams(
    STREAM_AND_BRANCH_OPTIONS,
    "After Class 10",
    ""
  );
  assert.equal(
    after10.every((o) => o.category === "After Class 10"),
    true
  );

  const jeeMatches = filterStreams(STREAM_AND_BRANCH_OPTIONS, "All", "UCEED");
  assert.equal(jeeMatches.length >= 2, true);
});

test("adoptBenchmarkMilestone appends checkpoint once without duplicating", () => {
  const base = PERSONA_SEED_DATA.diwan.milestones;
  const bench = PEER_BENCHMARKS[0];
  const first = adoptBenchmarkMilestone(base, bench);
  assert.equal(first.added, true);
  assert.equal(first.milestones.length, base.length + 1);

  const second = adoptBenchmarkMilestone(first.milestones, bench);
  assert.equal(second.added, false);
  assert.equal(second.milestones.length, base.length + 1);
});

test("Practice Arena filters by topic, scores session, and boosts matching skills", () => {
  const sysQuestions = filterPracticeQuestions(
    PRACTICE_ARENA_BANK,
    "System Design",
    5
  );
  assert.equal(sysQuestions.length, 3);
  assert.equal(
    sysQuestions.every((q) => q.topic === "System Design"),
    true
  );

  const answers: Record<string, number> = {};
  sysQuestions.forEach((q) => {
    answers[q.id] = q.correctIndex;
  });

  const result = scorePracticeSession(sysQuestions, answers);
  assert.equal(result.correctCount, 3);
  assert.equal(result.accuracyPercent, 100);
  assert.equal(result.skillDeltas["System Design"], 12);

  const updatedSkills = applySkillDeltasToMatrix(
    PERSONA_SEED_DATA.diwan.skills,
    result.skillDeltas
  );
  const sysBefore = PERSONA_SEED_DATA.diwan.skills.find((s) =>
    s.name.includes("System Design")
  )!;
  const sysAfter = updatedSkills.find((s) => s.name.includes("System Design"))!;
  assert.equal(sysAfter.current > sysBefore.current, true);
});

test("Curated & grounded resource helpers match context and deduplicate live URLs", () => {
  const curated = getCuratedResourcesForContext(
    "System Design",
    "Backend Engineer",
    "College"
  );
  assert.equal(curated.length, 4);
  assert.equal(curated[0].title.includes("System Design"), true);

  const rawText = `\`\`\`json
  {"resources":[{"id":"g1","title":"AWS Cloud Practitioner","provider":"AWS","type":"Certification","cost":"Free Audit / Paid Cert","duration":"6 hrs","url":"https://explore.skillbuilder.aws/","whyItFits":"Prepares for cloud foundations."}]}
  \`\`\``;
  const parsed = parseGroundedResourcesPayload(
    rawText,
    [
      { title: "AWS Skill Builder", uri: "https://explore.skillbuilder.aws/" },
      { title: "AWS Skill Builder", uri: "https://explore.skillbuilder.aws/" },
    ],
    curated,
    "AWS Cloud"
  );
  assert.equal(parsed.source, "gemini-live-search");
  assert.equal(parsed.resources.length, 1);
  assert.equal(parsed.groundingLinks.length, 1);
  assert.equal(
    getCurriculumResourceUrl("PostgreSQL Schema", "Official Docs").includes(
      "postgresql.org"
    ),
    true
  );
});

test("Academic progression helpers generate stage-appropriate context and manage coursework tasks", () => {
  const c10 = getAcademicContextForStage("Class 10 / High School", 14);
  assert.equal(c10.stageId, "class-10");
  assert.ok(c10.examTarget.includes("Board Exams"));
  assert.ok(c10.syllabusHours > c10.skillsHours); // High school prioritizes boards

  const col2 = getAcademicContextForStage("2nd Year College", 16);
  assert.equal(col2.stageId, "college-2nd-yr");
  assert.ok(col2.coreSubjects.some((s) => s.includes("Data Structures")));
  assert.equal(col2.syllabusHours + col2.skillsHours, 16);

  const initialProgress = calculateAcademicProgress(col2.academicTasks);
  const toggled = toggleAcademicTask(
    col2.academicTasks,
    col2.academicTasks[1].id
  );
  const updatedProgress = calculateAcademicProgress(toggled);
  assert.notEqual(initialProgress, updatedProgress);

  const added = addAcademicTask(
    toggled,
    "Complete Operating Systems mutex lab",
    "Operating Systems",
    "In 3 days"
  );
  assert.equal(added.length, toggled.length + 1);
  assert.equal(added[0].title, "Complete Operating Systems mutex lab");
});
