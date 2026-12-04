import { Sliders, Sparkles } from "lucide-react";
import { AiSource, SimulatorSliders } from "../../types/career";

interface PaceSimulatorSectionProps {
  sliders: SimulatorSliders;
  fourWeekPlan: string[];
  isDiagnosing: boolean;
  diagSource: AiSource | null;
  onSliderChange: (key: keyof SimulatorSliders, value: number) => void;
  onRefreshWithGemini: () => void;
}

const SLIDER_FIELDS = [
  {
    key: "coding" as const,
    label: "Coding & Algorithmic Problem Solving",
    min: 0,
    max: 100,
    suffix: "%",
  },
  {
    key: "building" as const,
    label: "Building Projects & Real Applications",
    min: 0,
    max: 100,
    suffix: "%",
  },
  {
    key: "communication" as const,
    label: "Communication, Design & Teamwork",
    min: 0,
    max: 100,
    suffix: "%",
  },
  {
    key: "weeklyHours" as const,
    label: "Weekly Study Hours Available",
    min: 4,
    max: 30,
    suffix: " hrs/wk",
  },
];

export function PaceSimulatorSection({
  sliders,
  fourWeekPlan,
  isDiagnosing,
  diagSource,
  onSliderChange,
  onRefreshWithGemini,
}: PaceSimulatorSectionProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-zinc-100">
              Career Fit &amp; Weekly Pace Simulator
            </h2>
          </div>
          <p className="text-xs text-zinc-400 mt-0.5">
            Adjust your coding comfort, hands-on building focus, communication,
            and weekly study hours to test how your fit rankings and 4-week plan
            adapt.
          </p>
        </div>
        <button
          type="button"
          disabled={isDiagnosing}
          onClick={onRefreshWithGemini}
          className="min-h-[40px] px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-indigo-500 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Sparkles
            className="w-3.5 h-3.5 text-indigo-400"
            aria-hidden="true"
          />
          <span>
            {isDiagnosing ? "Syncing..." : "Refresh Paths with Gemini"}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4">
          {SLIDER_FIELDS.map((item) => (
            <div key={item.key} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor={`sim-${item.key}`}
                  className="font-medium text-zinc-200"
                >
                  {item.label}
                </label>
                <span className="font-mono tabular-nums text-indigo-300 font-semibold">
                  {sliders[item.key]}
                  {item.suffix}
                </span>
              </div>
              <input
                id={`sim-${item.key}`}
                type="range"
                min={item.min}
                max={item.max}
                value={sliders[item.key]}
                aria-valuetext={`${sliders[item.key]}${item.suffix}`}
                onChange={(e) =>
                  onSliderChange(item.key, Number(e.target.value))
                }
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>
          ))}
        </div>

        <div className="lg:col-span-6 rounded-lg border border-zinc-800 bg-zinc-950/60 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-zinc-200">
              4-Week Execution Plan ({sliders.weeklyHours} hrs/week)
            </span>
            {diagSource && (
              <span className="font-mono text-zinc-300">
                Source:{" "}
                {diagSource === "gemini" ? "Live Gemini" : "Built-in Fallback"}
              </span>
            )}
          </div>
          <ul className="space-y-2.5 text-xs text-zinc-300 leading-relaxed">
            {fourWeekPlan.map((line, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-mono text-indigo-300 shrink-0">
                  W{i + 1}
                </span>
                <span>{line.replace(/^Week \d+ \([^)]+\):\s*/, "")}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
