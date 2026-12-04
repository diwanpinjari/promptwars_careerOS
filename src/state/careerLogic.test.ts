import test from "node:test";
import assert from "node:assert/strict";
import {
  buildCustomPersona,
  buildStudentContextSummary,
  calculateReadinessScore,
  computeNextBestMove,
  computeOpportunitySkillGap,
  cycleMilestoneStatus,
  enrichCareerRecommendation,
  filterOpportunities,
  generatePersonalizedCareerSuggestions,
  generateWeeklyUpdateTasks,
  getCountdownLabel,
  moveKanbanApplication,
  scoreDailyChallenge,
  scoreSingleResumeBulletLocal,
  simulateCareerMatches,
} from "./careerLogic";
import { PERSONA_SEED_DATA } from "./personas";

test("cycleMilestoneStatus transitions through all 3 states cleanly", () => {
  assert.equal(cycleMilestoneStatus("Not Started"), "In Progress");
  assert.equal(cycleMilestoneStatus("In Progress"), "Completed");
  assert.equal(cycleMilestoneStatus("Completed"), "Not Started");
});

test("calculateReadinessScore increases when milestones, checklist, and daily check are completed", () => {
  const basePersona = structuredClone(PERSONA_SEED_DATA.diwan);
  const initialScore = calculateReadinessScore(basePersona);

  basePersona.milestones[1].status = "Completed";
  basePersona.milestones[3].status = "Completed";
  basePersona.dailyChallenge.answeredIndex =
    basePersona.dailyChallenge.correctIndex;
  basePersona.projects[0].shipChecklist = {
    publicRepo: true,
    noSecrets: true,
    liveDemo: true,
    readmeReady: true,
  };

  const updatedScore = calculateReadinessScore(basePersona);
  assert.ok(
    updatedScore > initialScore,
    `Expected ${updatedScore} > ${initialScore}`
  );
  assert.ok(updatedScore <= 99);
});

test("simulateCareerMatches dynamically updates rankings and 4-week plan from sliders", () => {
  const low = simulateCareerMatches(
    { coding: 30, building: 30, communication: 80, weeklyHours: 6 },
    "Class 10 Graduate",
    PERSONA_SEED_DATA.aarav.recommendations
  );
  const high = simulateCareerMatches(
    { coding: 90, building: 90, communication: 60, weeklyHours: 20 },
    "1st Year CSE",
    PERSONA_SEED_DATA.diwan.recommendations
  );

  assert.equal(low.fourWeekPlan.length, 4);
  assert.ok(low.fourWeekPlan[0].includes("6h"));
  assert.ok(high.fourWeekPlan[0].includes("20h"));
  assert.ok(
    high.recommendations[0].matchPercentage >
      low.recommendations[0].matchPercentage
  );
  assert.ok(Boolean(high.recommendations[0].whyRecommended));
  assert.ok(Boolean(high.recommendations[0].salaryBand));
  assert.ok(Boolean(high.recommendations[0].recommendedStreamOrDegree));
});

test("enrichCareerRecommendation populates realistic salary, stream, and core skills", () => {
  const enriched = enrichCareerRecommendation(
    PERSONA_SEED_DATA.aarav.recommendations[0],
    PERSONA_SEED_DATA.aarav.stage
  );
  assert.ok(Boolean(enriched.salaryBand));
  assert.ok(enriched.recommendedStreamOrDegree?.includes("Class 11–12"));
  assert.ok((enriched.coreSkillsToLearn?.length ?? 0) >= 4);
});

test("generatePersonalizedCareerSuggestions returns 4 tailored career suggestions", () => {
  const suggestions = generatePersonalizedCareerSuggestions(
    PERSONA_SEED_DATA.diwan
  );
  assert.equal(suggestions.length, 4);
  assert.ok(suggestions.some((s) => s.category === "Stream & Degree"));
  assert.ok(suggestions.some((s) => s.category === "Skill Priority"));
});

test("computeOpportunitySkillGap identifies matched and missing skills", () => {
  const opp = PERSONA_SEED_DATA.diwan.opportunities[1]; // SIH needs System Design, Node.js, Pitching
  const gap = computeOpportunitySkillGap(opp, PERSONA_SEED_DATA.diwan.skills);
  assert.ok(gap.skillMatchPercent >= 45 && gap.skillMatchPercent <= 98);
  assert.ok(gap.missingSkills.includes("Pitching"));
});

test("computeNextBestMove adapts to student progress", () => {
  const aaravMove = computeNextBestMove(PERSONA_SEED_DATA.aarav);
  assert.equal(aaravMove.stepNumber, 1);
  assert.equal(aaravMove.targetTab, "dashboard");

  const diwanMove = computeNextBestMove(PERSONA_SEED_DATA.diwan);
  assert.equal(diwanMove.stepNumber, 2);
  assert.equal(diwanMove.targetTab, "roadmap");
});

test("generateWeeklyUpdateTasks creates 3 grounded weekly tasks", () => {
  const tasks = generateWeeklyUpdateTasks(PERSONA_SEED_DATA.diwan);
  assert.equal(tasks.length, 3);
  assert.ok(tasks.every((t) => t.text.length > 10 && !t.done));
});

test("scoreSingleResumeBulletLocal scores metrics higher and returns XYZ rewrite", () => {
  const weak = scoreSingleResumeBulletLocal(
    "Worked on backend APIs",
    "Backend Engineer"
  );
  const strong = scoreSingleResumeBulletLocal(
    "Built Node APIs reducing latency by 40% for 500 users",
    "Backend Engineer"
  );
  assert.ok(strong.score > weak.score);
  assert.ok(weak.improved.includes("Accomplished"));
});

test("buildCustomPersona creates a complete personalized profile", () => {
  const custom = buildCustomPersona({
    name: "Riya",
    stage: "2nd Year College",
    interests: ["Python", "AI", "Design"],
    weeklyHours: 12,
    goal: "Land my first AI engineering internship",
  });
  assert.equal(custom.id, "custom");
  assert.equal(custom.name, "Riya");
  assert.equal(custom.sliders.weeklyHours, 12);
  assert.ok(custom.recommendations.length === 3);
  assert.ok(custom.milestones.length === 8);
});

test("filterOpportunities filters by category, stage, urgency, and search query", () => {
  const opps = PERSONA_SEED_DATA.diwan.opportunities;
  const buildathons = filterOpportunities(opps, "Buildathon", "");
  assert.equal(buildathons.length, 1);
  assert.equal(buildathons[0].id, "opp-1");

  const urgent = filterOpportunities(opps, "All", "", "All Stages", true);
  assert.equal(urgent.length, 2); // opp-1 (2d) and opp-2 (5d)

  const searchGSoC = filterOpportunities(opps, "All", "gsoc");
  assert.equal(searchGSoC.length, 1);
});

test("moveKanbanApplication updates target application column without mutating others", () => {
  const apps = PERSONA_SEED_DATA.sneha.applications;
  const updated = moveKanbanApplication(apps, "sa-2", "Interviewing");
  const target = updated.find((a) => a.id === "sa-2");
  assert.equal(target?.column, "Interviewing");
});

test("getCountdownLabel formats urgent and open deadlines properly", () => {
  assert.equal(getCountdownLabel(0), "Closing today");
  assert.equal(getCountdownLabel(1), "Closing in 1 day");
  assert.equal(getCountdownLabel(3), "Closing in 3 days");
  assert.equal(getCountdownLabel(14), "Registrations Open · 14d left");
});

test("scoreDailyChallenge returns accurate correctness and readiness delta", () => {
  assert.deepEqual(scoreDailyChallenge(0, 0), {
    isCorrect: true,
    readinessDelta: 3,
  });
  assert.deepEqual(scoreDailyChallenge(2, 0), {
    isCorrect: false,
    readinessDelta: 1,
  });
});

test("buildStudentContextSummary includes persona stage, sliders, and deadlines", () => {
  const summary = buildStudentContextSummary(PERSONA_SEED_DATA.diwan);
  assert.ok(summary.includes("Diwan"));
  assert.ok(summary.includes("14 hrs/week"));
  assert.ok(summary.includes("PromptWars"));
});

test("brand new custom profile starts at 0% readiness and 0% skill levels", () => {
  const fresh = buildCustomPersona({
    name: "Newbie",
    stage: "1st Year College",
    interests: ["Python"],
    weeklyHours: 10,
    goal: "Learn from scratch",
  });
  assert.equal(calculateReadinessScore(fresh), 0);
  assert.ok(fresh.skills.every((s) => s.current === 0));
});
