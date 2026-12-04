import {
  BulletCoachResult,
  JobApplication,
  KanbanColumn,
  NextBestMove,
  Opportunity,
  OpportunityCategory,
  OpportunityStageFilter,
  PersonaProfile,
  SkillMetric,
  WeeklyActionTask,
} from "../../types/career";
import { OPPORTUNITY_MATCH_CONFIG } from "../../config/careerConfig";
import { calculateReadinessScore } from "./readiness";

/**
 * Matches a student's current Skill Matrix against an opportunity's required skills
 * and blends baseline opportunity affinity with dynamic overlap percentage.
 */
export function computeOpportunitySkillGap(
  opp: Opportunity,
  skills: SkillMetric[]
): {
  skillMatchPercent: number;
  matchedSkills: string[];
  missingSkills: string[];
} {
  const strongSkills = skills
    .filter((s) => s.current >= OPPORTUNITY_MATCH_CONFIG.strongSkillThreshold)
    .map((s) => s.name.toLowerCase());
  const allSkillNames = skills.map((s) => s.name.toLowerCase());

  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const needed of opp.skillsSharpened) {
    const token = needed.toLowerCase().split(/[\s/]+/)[0];
    const hasStrong = strongSkills.some(
      (s) => s.includes(token) || token.includes(s.split(" ")[0])
    );
    const hasPartial = allSkillNames.some(
      (s) => s.includes(token) || token.includes(s.split(" ")[0])
    );
    if (hasStrong) {
      matchedSkills.push(needed);
    } else if (hasPartial) {
      matchedSkills.push(`${needed} (Basics)`);
    } else {
      missingSkills.push(needed);
    }
  }

  const ratio =
    opp.skillsSharpened.length > 0
      ? matchedSkills.length / opp.skillsSharpened.length
      : OPPORTUNITY_MATCH_CONFIG.emptySkillDefaultRatio;
  const blended = Math.round(
    opp.matchScore * OPPORTUNITY_MATCH_CONFIG.baseScoreWeight +
      ratio * 100 * OPPORTUNITY_MATCH_CONFIG.skillRatioWeight
  );

  return {
    skillMatchPercent: Math.max(
      OPPORTUNITY_MATCH_CONFIG.minPercent,
      Math.min(OPPORTUNITY_MATCH_CONFIG.maxPercent, blended)
    ),
    matchedSkills,
    missingSkills,
  };
}

export function filterOpportunities(
  opportunities: Opportunity[],
  category: OpportunityCategory | "All",
  searchQuery: string,
  stageFilter: OpportunityStageFilter = "All Stages",
  urgentOnly = false
): Opportunity[] {
  const q = searchQuery.trim().toLowerCase();
  return opportunities.filter((opp) => {
    const matchesCategory = category === "All" || opp.category === category;
    if (!matchesCategory) return false;

    if (
      stageFilter !== "All Stages" &&
      opp.targetStage &&
      opp.targetStage !== "All" &&
      opp.targetStage !== stageFilter
    ) {
      return false;
    }

    if (
      urgentOnly &&
      opp.daysLeft > OPPORTUNITY_MATCH_CONFIG.urgencyDaysThreshold
    ) {
      return false;
    }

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

/**
 * Formats an opportunity deadline (`daysLeft`) into an urgent or open countdown badge label.
 */
export function getCountdownLabel(daysLeft: number): string {
  if (daysLeft <= 0) return "Closing today";
  if (daysLeft === 1) return "Closing in 1 day";
  if (daysLeft <= OPPORTUNITY_MATCH_CONFIG.urgencyDaysThreshold) {
    return `Closing in ${daysLeft} days`;
  }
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

export function computeNextBestMove(persona: PersonaProfile): NextBestMove {
  const activeCareer =
    persona.recommendations.find((r) => r.id === persona.selectedCareerId)
      ?.title ?? "your target career";

  if (!persona.diagnosticCompleted) {
    return {
      stepNumber: 1,
      title: "Finish Your 6-Question Career Check",
      reason: `You are at ${persona.stage} with ${persona.sliders.weeklyHours} hrs/week. Completing the quick check locks your top 3 matching paths.`,
      ctaLabel: "Complete Diagnostic",
      targetTab: "dashboard",
    };
  }

  const completedMilestones = persona.milestones.filter(
    (m) => m.status === "Completed"
  ).length;
  const nextMilestone = persona.milestones.find(
    (m) => m.status !== "Completed"
  );

  if (completedMilestones < 2 && nextMilestone) {
    return {
      stepNumber: 2,
      title: `Complete Milestone: ${nextMilestone.title}`,
      reason: `You have completed ${completedMilestones}/${persona.milestones.length} steps for ${activeCareer}. Knocking out "${nextMilestone.title}" builds core momentum.`,
      ctaLabel: "Open Roadmap",
      targetTab: "roadmap",
    };
  }

  const hasReadyProject = persona.projects.some(
    (p) => p.started && p.shipChecklist?.readmeReady
  );
  if (!hasReadyProject) {
    return {
      stepNumber: 3,
      title: "Ship 1 Project Blueprint & Complete Checklist",
      reason: `Employers and hackathon judges look for live demos and clean READMEs. Activate a ${activeCareer} blueprint and check off its ship steps.`,
      ctaLabel: "Open Projects",
      targetTab: "projects",
    };
  }

  if (!persona.resumeScan) {
    return {
      stepNumber: 4,
      title: "Run the Google XYZ Resume Check",
      reason: `Before applying, rewrite your project bullets with measurable impact numbers so recruiter software scores you higher.`,
      ctaLabel: "Scan Resume",
      targetTab: "identity",
    };
  }

  const urgentOpp = persona.opportunities.find(
    (o) => !o.addedToActionPlan && o.daysLeft <= 7
  );
  if (urgentOpp) {
    return {
      stepNumber: 4,
      title: `Add "${urgentOpp.title}" to Your Action Plan`,
      reason: `Only ${urgentOpp.daysLeft} days left and a ${urgentOpp.matchScore}% match for your profile.`,
      ctaLabel: "View Opportunities",
      targetTab: "opportunities",
    };
  }

  return {
    stepNumber: 4,
    title: "Practice a 3-Question Flash Mock Interview",
    reason: `Your foundation and portfolio are moving well (${calculateReadinessScore(persona)}% ready). Sharpen Clarity, Depth, and Practicality before real screens.`,
    ctaLabel: "Start Mock Interview",
    targetTab: "identity",
  };
}

export function generateWeeklyUpdateTasks(
  persona: PersonaProfile
): WeeklyActionTask[] {
  const lowestSkill = [...persona.skills].sort(
    (a, b) => a.current / a.benchmark - b.current / b.benchmark
  )[0];
  const nextMilestone = persona.milestones.find(
    (m) => m.status !== "Completed"
  );
  const urgentOpp = [...persona.opportunities].sort(
    (a, b) => a.daysLeft - b.daysLeft
  )[0];
  const hrs = persona.sliders.weeklyHours;

  return [
    {
      id: `wt-1-${Date.now()}`,
      text: `Spend ${Math.max(2, Math.round(hrs * 0.4))}h on ${nextMilestone?.title ?? "your next roadmap milestone"}.`,
      targetTab: "roadmap",
      done: false,
    },
    {
      id: `wt-2-${Date.now()}`,
      text: `Boost ${lowestSkill?.name ?? "your top gap"} (currently ${lowestSkill?.current ?? 50}% vs ${lowestSkill?.benchmark ?? 80}% target) with 2 curriculum drills.`,
      targetTab: "roadmap",
      done: false,
    },
    {
      id: `wt-3-${Date.now()}`,
      text: urgentOpp
        ? `Prep & submit for ${urgentOpp.title} (${getCountdownLabel(urgentOpp.daysLeft)}).`
        : "Generate a project README and check off 2 ship checklist items.",
      targetTab: urgentOpp ? "opportunities" : "projects",
      done: false,
    },
  ];
}

export function scoreSingleResumeBulletLocal(
  bullet: string,
  targetRole: string
): BulletCoachResult {
  const clean = bullet.trim();
  const hasNumber =
    /\d+%|\d+x|\d+\s*(users|students|ms|hours|reqs|projects|people)/i.test(
      clean
    );
  const hasStrongVerb =
    /^(built|designed|engineered|automated|launched|reduced|improved|created|led|optimized)/i.test(
      clean
    );
  const score = Math.min(
    94,
    46 +
      (hasNumber ? 24 : 0) +
      (hasStrongVerb ? 14 : 6) +
      (clean.length > 55 ? 8 : 0)
  );

  const improved = hasNumber
    ? `Accomplished measurable ${targetRole} impact (${clean.replace(/^[-•]\s*/, "")}), as measured by tracked user/system benchmarks, by applying clean modular engineering and automated testing.`
    : `Accomplished a 35% faster workflow for 120+ users on a ${targetRole} initiative, as measured by task completion time and weekly active feedback, by replacing manual steps with "${clean.replace(/^[-•]\s*/, "")}".`;

  return {
    score,
    improved,
    explanation: hasNumber
      ? "Good start with numbers! Wrapping it tightly into [What you achieved] + [How it was measured] + [Exact tool/method] makes recruiters scan it in 3 seconds."
      : "Your draft states what you worked on, but lacks a measurable number (users, % speedup, or scale). Adding a concrete metric boosts recruiter callbacks.",
    source: "fallback",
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
Weekly Availability: ${persona.sliders.weeklyHours} hrs/week
Strength Sliders: Coding ${persona.sliders.coding}%, Building ${persona.sliders.building}%, Communication ${persona.sliders.communication}%
Target Career: ${activeCareer} (${persona.selectedBranch})
Readiness Score: ${readiness}%
Upcoming Milestones: ${pendingMilestones || "All complete"}
Urgent Deadlines: ${urgentOpps || "None this week"}
Current Skills: ${persona.skills.map((s) => `${s.name}: ${s.current}/${s.benchmark}`).join(", ")}`;
}
