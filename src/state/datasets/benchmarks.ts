import { PeerBenchmark, RoadmapMilestone } from "../../types/career";

export const PEER_BENCHMARKS: PeerBenchmark[] = [
  {
    id: "bench-school-1",
    alias: "Rohan V. · Illustrative (Class 10 -> IIIT Hyderabad CSE)",
    isIllustrative: true,
    startingPoint: "Unsure between MPC vs Commerce after Class 10 boards",
    targetRole: "Full-Stack AI Product Engineer",
    stageTag: "School -> College",
    firstBreak:
      "Built 2 Python + HTML study tools in Class 11 & won school hackathon",
    outcome:
      "Picked MPC + CS, cleared JEE Main (98.7%ile), interned after 1st year",
    timeline: [
      {
        period: "Class 10 Summer",
        action:
          "Chose Science MPC + CS; finished free CS50 Python basics in 4 weeks",
        proof: "3 small CLI scripts pushed to GitHub",
      },
      {
        period: "Class 11–12",
        action:
          "Focused 85% on PCM boards/JEE and 2 hrs every Sunday building mini web apps",
        proof: "Built a Pomodoro + revision tracker used by 40 classmates",
      },
      {
        period: "College Year 1",
        action:
          "Entered 2 weekend hackathons with React + Gemini structured JSON",
        proof: "Top-5 finalist -> first paid remote startup internship",
      },
    ],
    checkpointToAdopt: {
      title: "Build 1 Weekend Utility & Push Clean GitHub Repo",
      description:
        "Protect school/exam hours while shipping one real 48-hour weekend utility used by peers.",
      phase: "Foundations",
      targetDeadline: "Month 1",
    },
  },
  {
    id: "bench-college-1",
    alias: "Ananya K. · Illustrative (Tier-2 CSE -> Product Startup SDE)",
    isIllustrative: true,
    startingPoint: "1st Year CSE knowing only C syntax, intimidated by seniors",
    targetRole: "Full-Stack AI Product Engineer",
    stageTag: "College -> Internship",
    firstBreak:
      "Merged 2 documentation/UI fixes during Hacktoberfest -> won campus buildathon",
    outcome: "Landed ₹35,000/mo sophomore summer internship & ₹18 LPA PPO",
    timeline: [
      {
        period: "Sem 2",
        action:
          "Stopped tutorial hopping; rebuilt a clone + 1 original campus utility in TypeScript",
        proof: "Live Vercel demo + README with architecture diagram",
      },
      {
        period: "Sem 3–4",
        action:
          "Practiced 3 DSA problems/week + Express REST APIs & Postgres schemas",
        proof: "120 solved pattern problems + 2 deployed full-stack apps",
      },
      {
        period: "Sem 5",
        action:
          "Cold-emailed 18 startup founders with 60-second Loom demo + XYZ resume",
        proof: "4 interviews -> 2 internship offers",
      },
    ],
    checkpointToAdopt: {
      title: "Ship Deployed Full-Stack Demo + 60s Walkthrough",
      description:
        "Attach a live clickable demo URL and crisp 60-second walkthrough to every internship outreach.",
      phase: "Portfolio & Hackathons",
      targetDeadline: "Month 5",
    },
  },
  {
    id: "bench-ml-1",
    alias:
      "Karthik R. · Illustrative (ECE Branch -> Applied AI & Data Engineer)",
    isIllustrative: true,
    startingPoint: "2nd Year ECE worried non-CS branch would block AI roles",
    targetRole: "Applied AI & Data Engineer",
    stageTag: "College -> Internship",
    firstBreak:
      "Published an evaluation benchmark notebook for PDF RAG retrieval accuracy",
    outcome:
      "Cleared GSoC-style open-source fellowship & joined AI Systems team",
    timeline: [
      {
        period: "Sem 3",
        action:
          "Completed Probability, Linear Algebra & SQL alongside ECE labs",
        proof: "SQL + Pandas exploratory notebook on public transit dataset",
      },
      {
        period: "Sem 4–5",
        action:
          "Built a FastAPI + Gemini evaluation harness measuring groundedness & latency",
        proof: "GitHub repo with reproducible accuracy table in README",
      },
      {
        period: "Sem 6",
        action: "Contributed 4 PRs to an open-source Python evaluation toolkit",
        proof: "Maintainer endorsement + AI Engineer internship",
      },
    ],
    checkpointToAdopt: {
      title: "Add Automated Evaluation Metrics to AI/Data Project",
      description:
        "Benchmark accuracy and latency in a reproducible table inside your repository README.",
      phase: "Intermediate Mastery",
      targetDeadline: "Month 4",
    },
  },
  {
    id: "bench-final-1",
    alias:
      "Meera S. · Illustrative (Final Year -> Backend & Cloud Platform Engineer)",
    isIllustrative: true,
    startingPoint:
      "Solid DSA (180 problems) but weak system design & empty live demos",
    targetRole: "Cloud & Developer Platform Engineer",
    stageTag: "Final Year -> Offer",
    firstBreak:
      "Rewrote resume with Google XYZ numbers & Dockerized capstone API",
    outcome:
      "Converted 2 off-campus backend offers after 5 mock interview drills",
    timeline: [
      {
        period: "Sem 7 Start",
        action:
          "Containerized Express + Postgres app with rate limiting & automated tests",
        proof: "99.9% pass on integration suite + latency metrics",
      },
      {
        period: "Sem 7 Mid",
        action:
          "Ran 6 timed system design & mock Q&A sessions focusing on trade-offs",
        proof: "Improved mock rubric depth score from 61 to 88",
      },
      {
        period: "Sem 8",
        action:
          "Tracked 28 targeted roles in Kanban pipeline using JD gap analysis",
        proof: "5 final rounds -> 2 full-time platform offers",
      },
    ],
    checkpointToAdopt: {
      title: "Run Integration Tests & Latency Benchmarks on Capstone",
      description:
        "Measure p95 latency, add automated tests, and document trade-offs for backend interviews.",
      phase: "Industry Placements",
      targetDeadline: "Month 8",
    },
  },
];

export function adoptBenchmarkMilestone(
  milestones: RoadmapMilestone[],
  benchmark: PeerBenchmark
): { milestones: RoadmapMilestone[]; added: boolean } {
  const exists = milestones.some(
    (m) =>
      m.title.toLowerCase() === benchmark.checkpointToAdopt.title.toLowerCase()
  );
  if (exists) {
    return { milestones, added: false };
  }
  const newMilestone: RoadmapMilestone = {
    id: `bench-${benchmark.id}-${Date.now()}`,
    phase: benchmark.checkpointToAdopt.phase,
    title: benchmark.checkpointToAdopt.title,
    description: `${benchmark.checkpointToAdopt.description} (Adopted from peer benchmark: ${benchmark.alias})`,
    targetDeadline: benchmark.checkpointToAdopt.targetDeadline,
    status: "In Progress",
  };
  return {
    milestones: [newMilestone, ...milestones],
    added: true,
  };
}
