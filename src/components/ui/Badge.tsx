import { ReactNode } from "react";

type BadgeTone = "neutral" | "indigo" | "emerald" | "amber" | "rose";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "border-zinc-700 bg-zinc-900 text-zinc-200",
  indigo: "border-indigo-500/40 bg-indigo-500/15 text-indigo-200",
  emerald: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  amber: "border-amber-500/40 bg-amber-500/15 text-amber-200",
  rose: "border-rose-500/40 bg-rose-500/15 text-rose-200",
};

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

export function Badge({
  tone = "neutral",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-xs font-medium ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
