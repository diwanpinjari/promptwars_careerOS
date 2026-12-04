export function RouteSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading view"
      className="space-y-6 animate-pulse"
    >
      <div className="h-36 rounded-xl border border-zinc-800 bg-zinc-900/60" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="h-44 rounded-xl border border-zinc-800 bg-zinc-900/50" />
        <div className="h-44 rounded-xl border border-zinc-800 bg-zinc-900/50" />
        <div className="h-44 rounded-xl border border-zinc-800 bg-zinc-900/50" />
      </div>
      <div className="h-64 rounded-xl border border-zinc-800 bg-zinc-900/50" />
    </div>
  );
}
