import { AlertTriangle, Loader2, RotateCw, Sparkles } from "lucide-react";
import { AI_WARMING_NOTICE } from "../../lib/ai";

interface AiStatusBannerProps {
  loading?: boolean;
  source?: "gemini" | "fallback" | "gemini-live-search" | null;
  errorReason?: string | null;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export function AiStatusBanner({
  loading = false,
  source = null,
  errorReason = null,
  onRetry,
  retryLabel = "Retry",
  className = "",
}: AiStatusBannerProps) {
  if (loading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-lg border border-indigo-500/40 bg-indigo-950/30 px-3.5 py-2.5 text-xs text-indigo-200 flex items-center gap-2.5 ${className}`}
      >
        <Loader2
          className="w-4 h-4 text-indigo-400 animate-spin shrink-0"
          aria-hidden="true"
        />
        <span>{AI_WARMING_NOTICE}</span>
      </div>
    );
  }

  if (source === "fallback") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-lg border border-amber-500/40 bg-amber-950/25 px-3.5 py-2.5 text-xs text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${className}`}
      >
        <div className="flex items-start gap-2 min-w-0">
          <AlertTriangle
            className="w-4 h-4 text-amber-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-0.5 min-w-0">
            <div className="font-mono font-semibold text-amber-200">
              Source: Built-in Fallback
            </div>
            {errorReason && (
              <p className="text-zinc-300 leading-relaxed break-words">
                {errorReason}
              </p>
            )}
          </div>
        </div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="px-3 py-1.5 min-h-[36px] rounded-md border border-amber-400/50 bg-amber-500/15 hover:bg-amber-500/25 text-amber-100 font-medium inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{retryLabel}</span>
          </button>
        )}
      </div>
    );
  }

  if (source === "gemini" || source === "gemini-live-search") {
    return (
      <div
        className={`inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300 ${className}`}
      >
        <Sparkles className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
        <span>
          Source:{" "}
          {source === "gemini-live-search"
            ? "Live Gemini Web Search"
            : "Live Gemini"}
        </span>
      </div>
    );
  }

  return null;
}
