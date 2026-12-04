import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <section className="max-w-md w-full rounded-xl border border-zinc-800 bg-zinc-900/60 p-8 text-center space-y-5">
        <div className="w-12 h-12 mx-auto rounded-xl border border-indigo-500/40 bg-indigo-500/10 flex items-center justify-center">
          <Compass className="w-6 h-6 text-indigo-400" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <div className="text-xs font-mono text-indigo-300">
            404 · ROUTE NOT FOUND
          </div>
          <h1 className="text-2xl font-bold text-zinc-50">
            This CareerOS page does not exist.
          </h1>
          <p className="text-sm text-zinc-300 leading-relaxed">
            The link may have moved or contains a typo. Jump back to your
            workspace dashboard or home overview.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/dashboard"
            className="min-h-[44px] px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open Dashboard</span>
          </Link>
          <Link
            to="/"
            className="min-h-[44px] px-4 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-xs font-medium inline-flex items-center"
          >
            Go to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
