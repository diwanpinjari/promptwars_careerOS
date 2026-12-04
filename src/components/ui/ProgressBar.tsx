interface ProgressBarProps {
  value: number;
  max?: number;
  label: string;
  benchmark?: number;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  benchmark,
}: ProgressBarProps) {
  const clampedValue = Math.max(0, Math.min(max, value));
  const widthPct = Math.round((clampedValue / Math.max(1, max)) * 100);
  const reachedBenchmark =
    typeof benchmark === "number" ? clampedValue >= benchmark : false;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={max}
      className="relative h-2.5 rounded-full bg-zinc-950 border border-zinc-800 overflow-hidden"
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${
          reachedBenchmark ? "bg-emerald-500" : "bg-indigo-500"
        }`}
        style={{ width: `${widthPct}%` }}
      />
      {typeof benchmark === "number" && (
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-zinc-200/90"
          style={{ left: `${Math.min(100, Math.max(0, benchmark))}%` }}
          title={`Benchmark: ${benchmark}%`}
        />
      )}
    </div>
  );
}
