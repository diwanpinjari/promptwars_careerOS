import { Compass } from "lucide-react";
import { NextBestMove, WorkspaceTab } from "../types/career";

interface JourneyBarProps {
  activeTab: WorkspaceTab;
  nextMove: NextBestMove;
  activeCareerTitle: string;
  weeklyHours: number;
  onNavigate: (tab: WorkspaceTab) => void;
}

const JOURNEY_STEPS: Array<{
  num: 1 | 2 | 3 | 4;
  title: string;
  desc: string;
  tab: WorkspaceTab;
  matchTabs: WorkspaceTab[];
}> = [
  {
    num: 1,
    title: "Discover Career Fit",
    desc: "Diagnostic, path compare & simulator",
    tab: "dashboard",
    matchTabs: ["dashboard", "explorer"],
  },
  {
    num: 2,
    title: "Plan Skills & Stream",
    desc: "4-phase roadmap, gaps & drills",
    tab: "roadmap",
    matchTabs: ["roadmap"],
  },
  {
    num: 3,
    title: "Build Real Portfolio",
    desc: "Blueprints, README & ship checks",
    tab: "projects",
    matchTabs: ["projects"],
  },
  {
    num: 4,
    title: "Apply & Interview",
    desc: "Hackathons, resume & mock Q&A",
    tab: "opportunities",
    matchTabs: ["opportunities", "identity", "copilot"],
  },
];

export function JourneyBar({
  activeTab,
  nextMove,
  activeCareerTitle,
  weeklyHours,
  onNavigate,
}: JourneyBarProps) {
  return (
    <section
      aria-label="4-step career journey"
      className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 space-y-3"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-800/80">
        <div className="flex items-center gap-2 text-xs text-zinc-300">
          <Compass className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span>
            Your Career Progression — jump to any stage to explore paths, build
            proof, or prepare applications:
          </span>
        </div>

        <div className="text-xs text-zinc-400 font-mono tabular-nums sm:whitespace-nowrap sm:shrink-0 leading-relaxed">
          Target: <span className="text-zinc-200">{activeCareerTitle}</span> ·{" "}
          <span className="text-indigo-300">{weeklyHours} hrs/wk</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
        {JOURNEY_STEPS.map((step) => {
          const isCurrentTab = step.matchTabs.includes(activeTab);
          const isRecommendedNext = nextMove.stepNumber === step.num;
          return (
            <button
              key={step.num}
              type="button"
              onClick={() => onNavigate(step.tab)}
              className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                isCurrentTab
                  ? "border-indigo-500/70 bg-indigo-500/10"
                  : isRecommendedNext
                    ? "border-emerald-500/40 bg-zinc-950/70 hover:border-emerald-400/70"
                    : "border-zinc-800/90 bg-zinc-950/40 hover:border-zinc-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span
                  className={
                    isCurrentTab
                      ? "text-indigo-300 font-semibold"
                      : "text-zinc-400"
                  }
                >
                  STAGE 0{step.num}
                </span>
                {isRecommendedNext && (
                  <span className="text-emerald-400 font-medium">
                    Recommended Next
                  </span>
                )}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-zinc-100 truncate">
                {step.num}. {step.title}
              </div>
              <div className="text-xs text-zinc-400 truncate">{step.desc}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
