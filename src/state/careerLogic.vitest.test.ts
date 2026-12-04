import { describe, expect, it } from "vitest";
import { PERSONA_SEED_DATA } from "./personas";
import {
  buildCustomPersona,
  calculateReadinessScore,
  computeOpportunitySkillGap,
  filterOpportunities,
  getCountdownLabel,
  moveKanbanApplication,
  scoreSingleResumeBulletLocal,
} from "./careerLogic";

describe("careerLogic core scoring & matching", () => {
  it("starts Readiness Score at 0 for a brand-new profile with zero activity", () => {
    const blank = buildCustomPersona({
      name: "Test Student",
      stage: "1st–2nd Year College",
      weeklyHours: 10,
      interests: ["TypeScript", "React"],
      goal: "Land first internship",
    });

    expect(calculateReadinessScore(blank)).toBe(0);

    // Completing 1 daily challenge moves score above 0
    blank.dailyChallenge.answeredIndex = blank.dailyChallenge.correctIndex;
    expect(calculateReadinessScore(blank)).toBeGreaterThan(0);
  });

  it("formats opportunity countdown labels accurately across urgency boundaries", () => {
    expect(getCountdownLabel(0)).toBe("Closing today");
    expect(getCountdownLabel(1)).toBe("Closing in 1 day");
    expect(getCountdownLabel(5)).toBe("Closing in 5 days");
    expect(getCountdownLabel(14)).toBe("Registrations Open · 14d left");
  });

  it("computes matched and missing skills for opportunities accurately", () => {
    const opp = PERSONA_SEED_DATA.diwan.opportunities[0];
    const gap = computeOpportunitySkillGap(opp, PERSONA_SEED_DATA.diwan.skills);

    expect(gap.skillMatchPercent).toBeGreaterThanOrEqual(45);
    expect(gap.skillMatchPercent).toBeLessThanOrEqual(99);
    expect(gap.matchedSkills.length + gap.missingSkills.length).toBe(
      opp.skillsSharpened.length
    );
  });

  it("filters opportunities by category, stage, urgency, and search query", () => {
    const opps = PERSONA_SEED_DATA.diwan.opportunities;
    const urgent = filterOpportunities(opps, "All", "", "All Stages", true);
    expect(urgent.every((o) => o.daysLeft <= 7)).toBe(true);

    const bySearch = filterOpportunities(
      opps,
      "All",
      opps[0].title.split(" ")[0],
      "All Stages",
      false
    );
    expect(bySearch.length).toBeGreaterThanOrEqual(1);
  });

  it("moves Kanban application cards between columns cleanly", () => {
    const apps = PERSONA_SEED_DATA.diwan.applications;
    const targetId = apps[0].id;
    const moved = moveKanbanApplication(apps, targetId, "Interviewing");
    expect(moved.find((a) => a.id === targetId)?.column).toBe("Interviewing");
  });

  it("scores quantified bullets higher than vague bullets in local XYZ coach", () => {
    const vague = scoreSingleResumeBulletLocal(
      "Worked on web app",
      "Frontend Engineer"
    );
    const strong = scoreSingleResumeBulletLocal(
      "Reduced dashboard load latency by 42% for 1200 users using React lazy splitting.",
      "Frontend Engineer"
    );
    expect(strong.score).toBeGreaterThan(vague.score);
  });
});
