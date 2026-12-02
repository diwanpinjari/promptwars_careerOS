import test from "node:test";
import assert from "node:assert/strict";
import {
  buildStudentContextSummary,
  calculateReadinessScore,
  cycleMilestoneStatus,
  filterOpportunities,
  getCountdownLabel,
  moveKanbanApplication,
  scoreDailyChallenge,
} from "./careerLogic";
import { PERSONA_SEED_DATA } from "./personas";

test("cycleMilestoneStatus transitions through all 3 states cleanly", () => {
  assert.equal(cycleMilestoneStatus("Not Started"), "In Progress");
  assert.equal(cycleMilestoneStatus("In Progress"), "Completed");
  assert.equal(cycleMilestoneStatus("Completed"), "Not Started");
});

test("calculateReadinessScore increases when milestones and daily challenge are completed", () => {
  const basePersona = structuredClone(PERSONA_SEED_DATA.diwan);
  const initialScore = calculateReadinessScore(basePersona);

  basePersona.milestones[1].status = "Completed";
  basePersona.milestones[3].status = "Completed";
  basePersona.dailyChallenge.answeredIndex = basePersona.dailyChallenge.correctIndex;

  const updatedScore = calculateReadinessScore(basePersona);
  assert.ok(updatedScore > initialScore, `Expected ${updatedScore} > ${initialScore}`);
  assert.ok(updatedScore <= 99);
});

test("filterOpportunities filters by category and search query", () => {
  const opps = PERSONA_SEED_DATA.diwan.opportunities;
  const buildathons = filterOpportunities(opps, "Buildathon", "");
  assert.equal(buildathons.length, 1);
  assert.equal(buildathons[0].id, "opp-1");

  const searchGSoC = filterOpportunities(opps, "All", "gsoc");
  assert.equal(searchGSoC.length, 1);
  assert.equal(searchGSoC[0].category, "Open Source");

  const searchMissing = filterOpportunities(opps, "All", "nonexistent-xyz");
  assert.equal(searchMissing.length, 0);
});

test("moveKanbanApplication updates target application column without mutating others", () => {
  const apps = PERSONA_SEED_DATA.sneha.applications;
  const updated = moveKanbanApplication(apps, "sa-2", "Interviewing");
  const target = updated.find((a) => a.id === "sa-2");
  const untouched = updated.find((a) => a.id === "sa-1");

  assert.equal(target?.column, "Interviewing");
  assert.equal(untouched?.column, "Interviewing");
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

test("buildStudentContextSummary includes persona stage, readiness, and deadlines", () => {
  const summary = buildStudentContextSummary(PERSONA_SEED_DATA.diwan);
  assert.ok(summary.includes("Diwan"));
  assert.ok(summary.includes("1st Year B.Tech CSE"));
  assert.ok(summary.includes("PromptWars"));
});
