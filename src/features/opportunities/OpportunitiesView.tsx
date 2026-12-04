import { useMemo, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import {
  Opportunity,
  OpportunityCategory,
  OpportunityStageFilter,
  PersonaProfile,
} from "../../types/career";
import {
  computeOpportunitySkillGap,
  filterOpportunities,
  getCountdownLabel,
} from "../../state/careerLogic";
import { OPPORTUNITY_MATCH_CONFIG } from "../../config/careerConfig";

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

const STAGES: OpportunityStageFilter[] = [
  "All Stages",
  "High School",
  "Early College",
  "Final Year",
];

export function OpportunitiesView({
  persona,
  onUpdatePersona,
  onNotify,
}: OpportunitiesViewProps) {
  const [category, setCategory] = useState<OpportunityCategory | "All">("All");
  const [stageFilter, setStageFilter] =
    useState<OpportunityStageFilter>("All Stages");
  const [urgentOnly, setUrgentOnly] = useState(false);
  const [query, setQuery] = useState("");

  const [showAddCustom, setShowAddCustom] = useState(false);
  const [customTitle, setCustomTitle] = useState("");
  const [customOrganizer, setCustomOrganizer] = useState("");
  const [customCategory, setCustomCategory] =
    useState<OpportunityCategory>("Hackathon");
  const [customDaysLeft, setCustomDaysLeft] = useState("10");
  const [customSkills, setCustomSkills] = useState(
    "React, TypeScript, REST APIs"
  );
  const [customReward, setCustomReward] = useState("Certificate + Cash Prize");

  const filtered = useMemo(
    () =>
      filterOpportunities(
        persona.opportunities,
        category,
        query,
        stageFilter,
        urgentOnly
      ),
    [persona.opportunities, category, query, stageFilter, urgentOnly]
  );

  function handleToggleBookmark(id: string) {
    onUpdatePersona((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === id ? { ...o, bookmarked: !o.bookmarked } : o
      ),
    }));
  }

  function handleAddCustomOpportunity(e: React.FormEvent) {
    e.preventDefault();
    const title = customTitle.trim();
    const organizer = customOrganizer.trim() || "External Listing";
    if (!title) {
      onNotify("Enter an opportunity or event title first.");
      return;
    }
    const parsedDays = Math.max(1, Math.min(365, Number(customDaysLeft) || 10));
    const skills = customSkills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const newOpp: Opportunity = {
      id: `custom-opp-${Date.now()}`,
      title,
      organizer,
      category: customCategory,
      targetStage: "All",
      daysLeft: parsedDays,
      prizeOrStipend: customReward.trim() || "Portfolio & Career Experience",
      matchScore: 85,
      eligibilityReason: `Custom deadline tracked for ${persona.stage}.`,
      skillsSharpened: skills.length > 0 ? skills : ["Problem Solving"],
      bookmarked: true,
      addedToActionPlan: false,
    };

    onUpdatePersona((prev) => ({
      ...prev,
      opportunities: [newOpp, ...prev.opportunities],
    }));
    setCustomTitle("");
    setCustomOrganizer("");
    setShowAddCustom(false);
    onNotify(
      `Added "${newOpp.title}" (${getCountdownLabel(parsedDays)}) to Opportunity Radar.`
    );
  }

  function handleAddToActionPlan(opp: Opportunity, missingSkills: string[]) {
    if (opp.addedToActionPlan) {
      onNotify(`"${opp.title}" is already in your weekly Action Plan.`);
      return;
    }

    const prepHint =
      missingSkills.length > 0
        ? `Brush up ${missingSkills[0]} and prep for ${opp.title}`
        : `Prepare submission & team pitch for ${opp.title}`;

    onUpdatePersona((prev) => {
      const alreadyTracked = prev.applications.some(
        (a) => a.company.toLowerCase() === opp.title.toLowerCase()
      );
      const nextApplications = alreadyTracked
        ? prev.applications
        : [
            {
              id: `opp-app-${Date.now()}`,
              company: opp.title,
              role: `${opp.category} Candidate`,
              location: opp.organizer,
              compensation: opp.prizeOrStipend,
              column: "Saved" as const,
              appliedDate: "Saved from Radar",
              matchScore: opp.matchScore,
            },
            ...prev.applications,
          ];

      return {
        ...prev,
        opportunities: prev.opportunities.map((o) =>
          o.id === opp.id
            ? { ...o, addedToActionPlan: true, bookmarked: true }
            : o
        ),
        weeklyTasks: [
          {
            id: `opp-task-${opp.id}-${Date.now()}`,
            text: `${prepHint} (${getCountdownLabel(opp.daysLeft)}).`,
            targetTab: "opportunities",
            done: false,
          },
          ...prev.weeklyTasks,
        ],
        applications: nextApplications,
      };
    });
    onNotify(
      `Added "${opp.title}" to your weekly Action Plan & Placement Tracker.`
    );
  }

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-zinc-400">
              Live Discovery Feed · Tailored for {persona.stage}
            </div>
            <h1 className="text-2xl font-bold text-zinc-50 mt-0.5">
              Opportunity Matcher &amp; Deadline Tracker
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Compare how your current skills match each hackathon, fellowship,
              or internship, spot missing prerequisites, and schedule prep tasks
              in 1 click.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddCustom((v) => !v)}
            className="min-h-[40px] px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-indigo-500 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 self-start lg:self-center whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showAddCustom ? "Cancel" : "Track Custom Opportunity"}</span>
          </button>
        </div>

        {showAddCustom && (
          <form
            onSubmit={handleAddCustomOpportunity}
            className="rounded-lg border border-indigo-500/40 bg-zinc-950/80 p-4 space-y-3"
          >
            <div className="text-xs font-semibold text-indigo-300">
              Add External Hackathon, Scholarship, or Internship Deadline
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="Event or role title (e.g., Smart India Hackathon)"
                aria-label="Custom opportunity title"
                className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
              />
              <input
                type="text"
                value={customOrganizer}
                onChange={(e) => setCustomOrganizer(e.target.value)}
                placeholder="Organizer / Company"
                aria-label="Custom organizer"
                className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
              />
              <select
                value={customCategory}
                onChange={(e) =>
                  setCustomCategory(e.target.value as OpportunityCategory)
                }
                aria-label="Custom category"
                className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500"
              >
                <option value="Hackathon">Hackathon</option>
                <option value="Buildathon">Buildathon</option>
                <option value="Open Source">Open Source</option>
                <option value="Internship">Internship</option>
              </select>
              <input
                type="number"
                min={1}
                max={365}
                value={customDaysLeft}
                onChange={(e) => setCustomDaysLeft(e.target.value)}
                placeholder="Days left"
                aria-label="Days remaining until deadline"
                className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
              <input
                type="text"
                value={customReward}
                onChange={(e) => setCustomReward(e.target.value)}
                placeholder="Stipend / Prize (e.g., ₹25,000/mo)"
                aria-label="Prize or stipend"
                className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
              />
              <input
                type="text"
                value={customSkills}
                onChange={(e) => setCustomSkills(e.target.value)}
                placeholder="Skills comma-separated (e.g., Python, SQL)"
                aria-label="Required skills"
                className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="min-h-[40px] px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer"
              >
                Save to Opportunity Radar
              </button>
            </div>
          </form>
        )}

        <div className="pt-4 border-t border-zinc-800 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="opp-search" className="sr-only">
                Search hackathons, organizers, or skills
              </label>
              <input
                id="opp-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search PromptWars, GSoC, Python, TypeScript..."
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 pl-10 pr-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-zinc-950 rounded-lg border border-zinc-800">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    category === cat
                      ? "bg-indigo-600 text-white"
                      : "text-zinc-300 hover:text-zinc-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-zinc-950 rounded-lg border border-zinc-800">
              {STAGES.map((st) => (
                <button
                  key={st}
                  type="button"
                  aria-pressed={stageFilter === st}
                  onClick={() => setStageFilter(st)}
                  className={`min-h-[36px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    stageFilter === st
                      ? "bg-zinc-800 text-zinc-100"
                      : "text-zinc-300 hover:text-zinc-100"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-pressed={urgentOnly}
              onClick={() => setUrgentOnly((u) => !u)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                urgentOnly
                  ? "border-amber-500/60 bg-amber-500/15 text-amber-300"
                  : "border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-zinc-100"
              }`}
            >
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Closing Soon (&le;
                {OPPORTUNITY_MATCH_CONFIG.urgencyDaysThreshold} days)
              </span>
            </button>
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-10 text-center space-y-3">
          <p className="text-sm text-zinc-300">
            No opportunities match your current filters or search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setStageFilter("All Stages");
              setUrgentOnly(false);
              setQuery("");
            }}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sm text-zinc-100 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 cv-auto">
          {filtered.map((opp) => {
            const urgent =
              opp.daysLeft <= OPPORTUNITY_MATCH_CONFIG.urgencyDaysThreshold;
            const gap = computeOpportunitySkillGap(opp, persona.skills);
            const prepSuggestion =
              gap.missingSkills.length > 0
                ? `Spend 2 hours covering ${gap.missingSkills[0]} and prepare 1 working demo or proof-of-work link before applying.`
                : `You already meet the core skill bar — polish a 3-sentence pitch and submit early.`;

            return (
              <article
                key={opp.id}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <span className="font-medium text-indigo-300">
                        {opp.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{opp.organizer}</span>
                      {opp.targetStage && opp.targetStage !== "All" && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{opp.targetStage}</span>
                        </>
                      )}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono tabular-nums font-medium ${
                        urgent ? "text-amber-300" : "text-emerald-400"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {getCountdownLabel(opp.daysLeft)}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-zinc-100">
                    {opp.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-300 tabular-nums">
                    <span className="text-emerald-400 font-semibold">
                      {gap.skillMatchPercent}% Skill Match
                    </span>
                    <span aria-hidden="true" className="text-zinc-500">
                      ·
                    </span>
                    <span>{opp.prizeOrStipend}</span>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {opp.eligibilityReason}
                  </p>

                  <div className="rounded-lg border border-zinc-800/90 bg-zinc-950/60 p-3 space-y-1.5 text-xs">
                    <div>
                      <span className="text-zinc-400">Matched Skills: </span>
                      <span className="font-mono text-emerald-300">
                        {gap.matchedSkills.length > 0
                          ? gap.matchedSkills.join(" · ")
                          : "General Problem Solving"}
                      </span>
                    </div>
                    <div>
                      <span className="text-zinc-400">Missing Gaps: </span>
                      <span className="font-mono text-amber-300">
                        {gap.missingSkills.length > 0
                          ? gap.missingSkills.join(" · ")
                          : "None — Ready to Enter"}
                      </span>
                    </div>
                    <div className="pt-1 border-t border-zinc-800/70 text-zinc-300">
                      <span className="text-zinc-400">
                        Suggested Prep Focus:{" "}
                      </span>
                      {prepSuggestion}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    aria-pressed={Boolean(opp.bookmarked)}
                    onClick={() => handleToggleBookmark(opp.id)}
                    className={`min-h-[40px] px-3 py-2 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      opp.bookmarked
                        ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                        : "border-zinc-800 hover:border-zinc-600 text-zinc-300"
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{opp.bookmarked ? "Saved" : "Bookmark"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleAddToActionPlan(opp, gap.missingSkills)
                    }
                    className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                      opp.addedToActionPlan
                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40"
                        : "bg-indigo-600 hover:bg-indigo-500 text-white"
                    }`}
                  >
                    {opp.addedToActionPlan ? (
                      <>
                        <CheckCircle2
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                        <span>In My Action Plan</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add to My Action Plan</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <section className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Sparkles
            className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p className="text-sm text-zinc-300">
            Clicking{" "}
            <strong className="text-zinc-100">Add to My Action Plan</strong>{" "}
            pushes a tailored prep task to your Dashboard checklist and saves
            the event in{" "}
            <strong className="text-zinc-100">Identity &amp; Resume</strong>.
          </p>
        </div>
      </section>
    </div>
  );
}
