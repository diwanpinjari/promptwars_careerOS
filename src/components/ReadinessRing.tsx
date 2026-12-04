interface ReadinessRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export function ReadinessRing({
  score,
  size = 64,
  strokeWidth = 5,
  label,
}: ReadinessRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const offset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    clamped >= 75
      ? "stroke-emerald-400"
      : clamped >= 50
        ? "stroke-indigo-400"
        : "stroke-amber-400";

  return (
    <div className="inline-flex items-center gap-3 shrink-0">
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative inline-flex items-center justify-center shrink-0"
        style={{ width: size, height: size }}
        aria-label={`Career Readiness Score ${clamped} percent`}
      >
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            className="stroke-zinc-800"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={`${strokeColor} transition-all duration-300`}
          />
        </svg>
        <span className="absolute font-mono text-xs font-semibold text-zinc-100 tabular-nums">
          {clamped}%
        </span>
      </div>
      {label && (
        <div className="min-w-0">
          <div className="text-xs text-zinc-400">{label}</div>
          <div className="text-sm font-medium text-zinc-100 tabular-nums">
            {clamped >= 75
              ? "Interview Ready"
              : clamped >= 50
                ? "Building Momentum"
                : "Foundation Phase"}
          </div>
        </div>
      )}
    </div>
  );
}
