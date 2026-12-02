import { BookOpen, Sparkles } from "lucide-react";
import { NextBestMove, WorkspaceTab } from "../types/career";

interface JourneyBarProps {
  activeTab: WorkspaceTab;
  nextMove: NextBestMove;
  simpleMode: boolean;
  onToggleSimpleMode: () => void;
  onNavigate: (tab: WorkspaceTab) => void;
}

const JOURNEY_STEPS: Array<{
  num: 1 | 2 | 3 | 4;
  title: string;
  simpleDesc: string;
  proDesc: string;
  tab: WorkspaceTab;
  matchTabs: WorkspaceTab[];
}> = [
  {
    num: 1,
    title: "Know Where You Stand",
    simpleDesc: "Quick quiz & strength sliders",
    proDesc: "Diagnostic & fit simulator",
    tab: "dashboard",
    matchTabs: ["dashboard"],
  },
  {
    num: 2,
    title: "Pick Path & Skills",
    simpleDesc: "Step-by-step plan & daily drills",
    proDesc: "4-phase roadmap & skill gaps",
    tab: "roadmap",
    matchTabs: ["roadmap"],
  },
  {
    num: 3,
    title: "Build & Ship",
    simpleDesc: "Starter projects & README check",
    proDesc: "Blueprints & ship checklist",
    tab: "projects",
    matchTabs: ["projects"],
  },
  {
    num: 4,
    title: "Land Opportunities",
    simpleDesc: "Hackathons, resume & mock Q&A",
    proDesc: "Radar, XYZ coach & interviews",
    tab: "opportunities",
    matchTabs: ["opportunities", "identity", "copilot"],
  },
];

export function JourneyBar({
  activeTab,
  nextMove,
  simpleMode,
  onToggleSimpleMode,
  onNavigate,
}: JourneyBarProps) {
  return (
    <section
      aria-label="4-step career journey"
      className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 space-y-3"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-800/80">
        <div className="flex items-center gap-2 text-xs text-zinc-300">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span>
            {simpleMode
              ? "Follow these 4 simple steps from zero clarity to ready-to-apply:"
              : "Connected 4-stage CareerOS pipeline — click any stage to jump directly:"}
          </span>
        </div>

        {/* Simple Mode / Pro Mode Switch */}
        <div
          className="inline-flex items-center gap-1 p-0.5 rounded-lg border border-zinc-800 bg-zinc-950 self-start sm:self-center shrink-0"
          role="group"
          aria-label="Explanation mode"
        >
          <span className="px-2 text-[11px] text-zinc-400 inline-flex items-center gap-1 whitespace-nowrap">
            <BookOpen className="w-3 h-3 text-indigo-400" />
            <span>Explain:</span>
          </span>
          <button
            type="button"
            onClick={() => {
              if (!simpleMode) onToggleSimpleMode();
            }}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              simpleMode
                ? "bg-indigo-600 text-white"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            Simple Mode
          </button>
          <button
            type="button"
            onClick={() => {
              if (simpleMode) onToggleSimpleMode();
            }}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !simpleMode
                ? "bg-indigo-600 text-white"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            Pro Mode
          </button>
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
              className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                isCurrentTab
                  ? "border-indigo-500/70 bg-indigo-500/10"
                  : isRecommendedNext
                    ? "border-emerald-500/40 bg-zinc-950/70 hover:border-emerald-400/70"
                    : "border-zinc-800/90 bg-zinc-950/40 hover:border-zinc-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                <span
                  className={
                    isCurrentTab
                      ? "text-indigo-300 font-semibold"
                      : "text-zinc-500"
                  }
                >
                  STEP 0{step.num}
                </span>
                {isRecommendedNext && (
                  <span className="text-emerald-400 font-medium">
                    Next Move
                  </span>
                )}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-zinc-100 truncate">
                {step.num}. {step.title}
              </div>
              <div className="text-xs text-zinc-400 truncate">
                {simpleMode ? step.simpleDesc : step.proDesc}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
