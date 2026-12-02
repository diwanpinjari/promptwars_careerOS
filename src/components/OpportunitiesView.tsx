import { useState } from "react";
import {
  Bookmark,
  Briefcase,
  Clock,
  Search,
  Sparkles,
} from "lucide-react";
import {
  Opportunity,
  OpportunityCategory,
  PersonaProfile,
} from "../types/career";
import {
  filterOpportunities,
  getCountdownLabel,
} from "../state/careerLogic";

interface OpportunitiesViewProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNotify: (message: string) => void;
}

const CATEGORIES: Array<OpportunityCategory | "All"> = [
  "All",
  "Hackathon",
  "Buildathon",
  "Open Source",
  "Internship",
];

export function OpportunitiesView({
  persona,
  onUpdatePersona,
  onNotify,
}: OpportunitiesViewProps) {
  const [category, setCategory] = useState<OpportunityCategory | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = filterOpportunities(persona.opportunities, category, query);

  function handleToggleBookmark(id: string) {
    onUpdatePersona((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === id ? { ...o, bookmarked: !o.bookmarked } : o
      ),
    }));
  }

  function handleAddToTracker(opp: Opportunity) {
    const alreadyExists = persona.applications.some(
      (a) => a.company.toLowerCase() === opp.title.toLowerCase()
    );
    if (alreadyExists) {
      onNotify(`${opp.title} is already in your Placement Tracker.`);
      return;
    }

    onUpdatePersona((prev) => ({
      ...prev,
      applications: [
        {
          id: `opp-app-${Date.now()}`,
          company: opp.title,
          role: `${opp.category} Candidate`,
          location: opp.organizer,
          compensation: opp.prizeOrStipend,
          column: "Saved",
          appliedDate: "Saved from Radar",
          matchScore: opp.matchScore,
        },
        ...prev.applications,
      ],
    }));
    onNotify(`Added "${opp.title}" to Placement Tracker (Saved).`);
  }

  return (
    <div className="space-y-8">
      {/* Header & Search/Filter Toolbar */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-zinc-400">
              Live Discovery Feed · Tailored for {persona.stage}
            </div>
            <h1 className="text-2xl font-bold text-zinc-50 mt-0.5">
              Hackathons, Buildathons & Internships Radar
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Eligibility-matched opportunities with live closing countdowns.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <label htmlFor="opp-search" className="sr-only">
              Search hackathons, organizers, or skills
            </label>
            <input
              id="opp-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search PromptWars, GSoC, TypeScript..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 pl-10 pr-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-zinc-950 rounded-lg border border-zinc-800">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? "bg-indigo-600 text-white"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunity Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-10 text-center space-y-3">
          <p className="text-sm text-zinc-300">
            No opportunities match your current filter or search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sm text-zinc-100 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((opp) => {
            const urgent = opp.daysLeft <= 5;
            return (
              <article
                key={opp.id}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <span className="font-medium text-indigo-400">
                        {opp.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{opp.organizer}</span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono tabular-nums font-medium ${
                        urgent ? "text-amber-400" : "text-emerald-400"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      {getCountdownLabel(opp.daysLeft)}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-zinc-100">
                    {opp.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-300 tabular-nums">
                    <span className="text-emerald-400 font-semibold">
                      {opp.matchScore}% Match
                    </span>
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                    <span>{opp.prizeOrStipend}</span>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {opp.eligibilityReason}
                  </p>

                  <div className="pt-2 text-xs text-zinc-400">
                    <span className="text-zinc-500">Skills Sharpened: </span>
                    <span className="text-zinc-200">
                      {opp.skillsSharpened.join(" · ")}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleBookmark(opp.id)}
                    className={`px-3 py-2 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      opp.bookmarked
                        ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                        : "border-zinc-800 hover:border-zinc-600 text-zinc-300"
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{opp.bookmarked ? "Saved" : "Bookmark"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAddToTracker(opp)}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Track Application</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Opportunity Readiness Callout */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
          <p className="text-sm text-zinc-300">
            Tracking opportunities automatically syncs them into your Kanban board inside <strong className="text-zinc-100">Identity & Resume</strong> so you never miss a submission window.
          </p>
        </div>
      </section>
    </div>
  );
}
