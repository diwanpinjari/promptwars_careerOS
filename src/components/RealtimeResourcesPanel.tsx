import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Globe,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import {
  PersonaProfile,
  RealtimeResourcesPayload,
  SuggestedResource,
  WorkspaceTab,
} from "../types/career";
import { fetchRealtimeResources } from "../services/aiService";
import { getCuratedResourcesForContext } from "../state/careerDatasets";
import { AiStatusBanner } from "./ui/AiStatusBanner";

interface RealtimeResourcesPanelProps {
  persona: PersonaProfile;
  initialQuery?: string;
  focusType?: string;
  quickTopics?: string[];
  targetTabForPlan?: WorkspaceTab;
  heading?: string;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNotify: (message: string) => void;
}

export function RealtimeResourcesPanel({
  persona,
  initialQuery,
  focusType = "Courses, Certifications & Official Docs",
  quickTopics,
  targetTabForPlan = "roadmap",
  heading = "Suggested Courses, Certifications & Live Resources",
  onUpdatePersona,
  onNotify,
}: RealtimeResourcesPanelProps) {
  const activeCareer =
    persona.recommendations.find((r) => r.id === persona.selectedCareerId) ??
    persona.recommendations[0];
  const careerTitle = activeCareer?.title ?? "Software Engineer";

  const topGapSkill = [...persona.skills].sort(
    (a, b) => a.current / a.benchmark - b.current / b.benchmark
  )[0]?.name;

  const defaultQuery =
    initialQuery || topGapSkill || persona.selectedBranch || careerTitle;

  const derivedTopics =
    quickTopics && quickTopics.length > 0
      ? quickTopics
      : Array.from(
          new Set(
            [
              topGapSkill,
              persona.selectedBranch,
              ...persona.skills
                .filter((s) => s.current < s.benchmark)
                .slice(0, 2)
                .map((s) => s.name),
              "Cloud Certifications",
            ].filter(Boolean) as string[]
          )
        ).slice(0, 4);

  const contextKey = `${initialQuery ?? ""}|${persona.id}|${careerTitle}|${persona.stage}|${topGapSkill ?? ""}|${persona.selectedBranch}`;
  const [prevContextKey, setPrevContextKey] = useState(contextKey);

  const [query, setQuery] = useState(defaultQuery);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [payload, setPayload] = useState<
    RealtimeResourcesPayload & { errorReason?: string }
  >(() => ({
    query: defaultQuery,
    resources: getCuratedResourcesForContext(
      defaultQuery,
      careerTitle,
      persona.stage
    ),
    groundingLinks: [],
    fetchedAt: "",
    source: "fallback",
  }));

  if (contextKey !== prevContextKey) {
    setPrevContextKey(contextKey);
    setQuery(defaultQuery);
    setPayload({
      query: defaultQuery,
      resources: getCuratedResourcesForContext(
        defaultQuery,
        careerTitle,
        persona.stage
      ),
      groundingLinks: [],
      fetchedAt: "",
      source: "fallback",
    });
  }

  async function runLiveSearch(searchTopic: string) {
    const clean = searchTopic.trim();
    if (!clean) {
      onNotify("Enter a skill, course, or certification topic first.");
      return;
    }
    setQuery(clean);
    setIsLoading(true);
    setHasSearched(true);
    const result = await fetchRealtimeResources({
      query: clean,
      careerTitle,
      stage: persona.stage,
      focusType,
    });
    setPayload(result);
    setIsLoading(false);
    onNotify(
      result.source === "gemini-live-search"
        ? `Fetched ${result.resources.length} live grounded resources for "${clean}".`
        : `Matched verified courses & certifications for "${clean}".`
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runLiveSearch(query);
  }

  function handleAddResourceToPlan(res: SuggestedResource) {
    const taskText = `${res.type}: ${res.title} (${res.provider})`;
    const alreadyExists = persona.weeklyTasks.some(
      (t) => t.text.toLowerCase() === taskText.toLowerCase()
    );
    if (alreadyExists) {
      onNotify(`"${res.title}" is already in your Weekly Action Checklist.`);
      return;
    }

    onUpdatePersona((prev) => ({
      ...prev,
      weeklyTasks: [
        {
          id: `res-task-${Date.now()}`,
          text: taskText,
          targetTab: targetTabForPlan,
          done: false,
        },
        ...prev.weeklyTasks,
      ],
    }));
    onNotify(`Added "${res.title}" to your Weekly Action Plan.`);
  }

  return (
    <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-indigo-400 font-medium">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Courses, Certifications &amp; Verified Prep Portals</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="font-mono text-zinc-400">
              {payload.source === "gemini-live-search"
                ? "Live Web Search (Gemini Grounding)"
                : hasSearched
                  ? "Verified Catalog Match (Live API Quota/Offline Fallback)"
                  : "Curated Catalog (Click Search for Live Web Results)"}
            </span>
          </div>
          <h2 className="text-lg font-semibold text-zinc-100">{heading}</h2>
          <p className="text-xs text-zinc-400">
            Matched to {persona.stage} · {careerTitle}. Search any topic or
            click a gap below for real-time courses and certifications.
          </p>
        </div>

        {payload.fetchedAt && (
          <span className="text-xs font-mono text-emerald-400 shrink-0">
            {payload.source === "gemini-live-search"
              ? "Live synced"
              : "Matched"}{" "}
            {new Date(payload.fetchedAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        )}
      </div>

      {/* Live Search Form + Smart Quick Topics */}
      <div className="space-y-3">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="live-resource-search" className="sr-only">
              Search real-time courses, certifications, or prep resources
            </label>
            <input
              id="live-resource-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topic (e.g., AWS Cloud Practitioner, System Design, JEE Physics, React)..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 pl-10 pr-3.5 py-2 text-xs text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {isLoading ? "Searching Live Web..." : "Find Live Resources"}
            </span>
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-zinc-400">Quick topics:</span>
          {derivedTopics.map((topic) => (
            <button
              key={topic}
              type="button"
              disabled={isLoading}
              onClick={() => runLiveSearch(topic)}
              className={`min-h-[34px] px-2.5 py-1 rounded-md border text-xs transition-colors cursor-pointer ${
                query.toLowerCase() === topic.toLowerCase()
                  ? "border-indigo-500/60 bg-indigo-500/15 text-indigo-200"
                  : "border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      <AiStatusBanner
        loading={isLoading}
        source={hasSearched ? payload.source : null}
        errorReason={payload.errorReason ?? null}
        onRetry={() => runLiveSearch(query)}
      />

      {/* Resource Cards */}
      <div
        aria-busy={isLoading}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {payload.resources.map((res) => {
          const added = persona.weeklyTasks.some(
            (t) =>
              t.text.toLowerCase() ===
              `${res.type}: ${res.title} (${res.provider})`.toLowerCase()
          );

          return (
            <article
              key={res.id}
              className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-4 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                  <span className="font-mono text-indigo-400 font-medium">
                    {res.type} · {res.provider}
                  </span>
                  <span className="font-mono text-emerald-400">
                    {res.cost} · {res.duration}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-zinc-100 leading-snug">
                  {res.title}
                </h3>

                <p className="text-xs text-zinc-300 leading-relaxed">
                  {res.whyItFits}
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-800/70 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${res.title} on ${res.provider} (opens in new tab)`}
                  className="text-xs font-medium text-indigo-300 hover:text-indigo-200 inline-flex items-center gap-1"
                >
                  <span>Open {res.title}</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={() => handleAddResourceToPlan(res)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1 cursor-pointer ${
                    added
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40"
                      : "border border-zinc-700 hover:border-indigo-500 text-zinc-200"
                  }`}
                >
                  {added ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>In Weekly Plan</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to Weekly Plan</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Live Google Search Grounding URLs */}
      {payload.groundingLinks.length > 0 && (
        <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/40 p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-300">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified Live Web Grounding Sources</span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {payload.groundingLinks.map((link) => (
              <a
                key={link.uri}
                href={link.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-emerald-300 hover:text-emerald-200 underline underline-offset-2 inline-flex items-center gap-1"
              >
                <span>{link.title}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
