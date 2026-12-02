import { useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Columns3,
  ExternalLink,
  Plus,
  Search,
  Users,
} from "lucide-react";
import {
  PeerBenchmark,
  PersonaProfile,
  StreamCategory,
  StreamOption,
  WorkspaceTab,
} from "../types/career";
import {
  adoptBenchmarkMilestone,
  filterStreams,
  PEER_BENCHMARKS,
  STREAM_AND_BRANCH_OPTIONS,
} from "../state/careerDatasets";
import { RealtimeResourcesPanel } from "./RealtimeResourcesPanel";

interface StreamBenchmarksViewProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNavigate: (tab: WorkspaceTab) => void;
  onNotify: (message: string) => void;
}

export function StreamBenchmarksView({
  persona,
  onUpdatePersona,
  onNavigate,
  onNotify,
}: StreamBenchmarksViewProps) {
  const isSchool = /class 10|class 11|high school/i.test(persona.stage);
  const [subTab, setSubTab] = useState<"streams" | "benchmarks">("streams");
  const [streamCategory, setStreamCategory] = useState<StreamCategory | "All">(
    isSchool ? "After Class 10" : "All"
  );
  const [query, setQuery] = useState("");
  const [compareIds, setCompareIds] = useState<string[]>(
    isSchool ? ["mpc", "mec"] : ["btech-cse", "btech-aids"]
  );
  const [showCompareTable, setShowCompareTable] = useState(false);
  const [livePrepTopic, setLivePrepTopic] = useState<string>(
    isSchool ? "JEE Main & CS50 Foundations" : "B.Tech CSE & Cloud Certifications"
  );

  const [benchStageFilter, setBenchStageFilter] = useState<
    "All" | "School -> College" | "College -> Internship" | "Final Year -> Offer"
  >("All");

  const filteredStreams = filterStreams(
    STREAM_AND_BRANCH_OPTIONS,
    streamCategory,
    query
  );

  const comparedStreams = STREAM_AND_BRANCH_OPTIONS.filter((s) =>
    compareIds.includes(s.id)
  );

  const filteredBenchmarks = PEER_BENCHMARKS.filter(
    (b) => benchStageFilter === "All" || b.stageTag === benchStageFilter
  );

  function toggleCompare(id: string) {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 3) {
        onNotify("You can compare up to 3 streams or branches side by side.");
        return prev;
      }
      return [...prev, id];
    });
  }

  function handlePinStreamToRoadmap(opt: StreamOption) {
    const milestoneTitle = `Explore & Prep: ${opt.name}`;
    const alreadyExists = persona.milestones.some(
      (m) => m.title.toLowerCase() === milestoneTitle.toLowerCase()
    );
    if (alreadyExists) {
      onNotify(`"${opt.name}" is already pinned in your Roadmap.`);
      return;
    }

    onUpdatePersona((prev) => ({
      ...prev,
      milestones: [
        {
          id: `stream-${opt.id}-${Date.now()}`,
          phase: "Foundations",
          title: milestoneTitle,
          description: `${opt.subjectsOrFocus}. Target exams: ${opt.entranceExams.slice(0, 2).join(", ")}.`,
          targetDeadline: "Month 2",
          status: "In Progress",
        },
        ...prev.milestones,
      ],
    }));
    onNotify(`Pinned "${opt.name}" to your Roadmap Foundations.`);
  }

  function handleAdoptCheckpoint(benchmark: PeerBenchmark) {
    const result = adoptBenchmarkMilestone(persona.milestones, benchmark);
    if (!result.added) {
      onNotify("That peer checkpoint is already in your Roadmap.");
      return;
    }
    onUpdatePersona((prev) => ({
      ...prev,
      milestones: result.milestones,
    }));
    onNotify(
      `Adopted "${benchmark.checkpointToAdopt.title}" into your Roadmap.`
    );
  }

  return (
    <div className="space-y-8">
      {/* Header & Sub-Tabs */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs text-zinc-400">
            Academic Choices &amp; Real Student Progressions · {persona.stage}
          </div>
          <h1 className="text-2xl font-bold text-zinc-50 mt-0.5">
            Stream Explorer, Entrance Exams &amp; Peer Benchmarks
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Compare post-10th streams, engineering/design branches, entrance exams, backup switches, and real student journeys.
          </p>
        </div>

        <div className="flex flex-wrap lg:flex-nowrap items-center gap-1 p-1 bg-zinc-950 rounded-lg border border-zinc-800 self-start lg:self-center shrink-0">
          <button
            type="button"
            onClick={() => setSubTab("streams")}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "streams"
                ? "bg-indigo-600 text-white"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            Streams &amp; Exams
          </button>
          <button
            type="button"
            onClick={() => setSubTab("benchmarks")}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subTab === "benchmarks"
                ? "bg-indigo-600 text-white"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            Peer Benchmarks
          </button>
        </div>
      </section>

      {/* Sub-Tab 1: Class 10/12 Stream, College Branch & Exam Explorer */}
      {subTab === "streams" && (
        <div className="space-y-6">
          <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="stream-search" className="sr-only">
                Search streams, college branches, or exams
              </label>
              <input
                id="stream-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search MPC, MEC, JEE, UCEED, CUET, ECE, AI..."
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 pl-10 pr-3.5 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 p-1 bg-zinc-950 rounded-lg border border-zinc-800">
                {(["All", "After Class 10", "College Branch"] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setStreamCategory(cat)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        streamCategory === cat
                          ? "bg-indigo-600 text-white"
                          : "text-zinc-400 hover:text-zinc-100"
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                disabled={comparedStreams.length < 2}
                onClick={() => setShowCompareTable((v) => !v)}
                className="px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-indigo-500 disabled:opacity-40 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Columns3 className="w-3.5 h-3.5 text-indigo-400" />
                <span>
                  {showCompareTable
                    ? "Hide Side-by-Side Table"
                    : `Compare Selected (${comparedStreams.length})`}
                </span>
              </button>
            </div>
          </section>

          {showCompareTable && comparedStreams.length >= 2 && (
            <section className="rounded-xl border border-indigo-500/40 bg-zinc-900/60 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-zinc-800 text-xs text-zinc-400">
                    <th className="p-4 font-medium">Comparison Criterion</th>
                    {comparedStreams.map((s) => (
                      <th key={s.id} className="p-4 font-semibold text-zinc-100">
                        {s.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80 text-xs">
                  <tr>
                    <td className="p-4 text-zinc-400 font-medium">Category</td>
                    {comparedStreams.map((s) => (
                      <td key={s.id} className="p-4 text-indigo-300 font-mono">
                        {s.category}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-zinc-400 font-medium">Duration &amp; Difficulty</td>
                    {comparedStreams.map((s) => (
                      <td key={s.id} className="p-4 font-mono text-zinc-200">
                        {s.duration} · {s.difficulty}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-zinc-400 font-medium">Entrance Exams</td>
                    {comparedStreams.map((s) => (
                      <td key={s.id} className="p-4 font-mono text-emerald-300">
                        {s.entranceExams.join(" · ")}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-zinc-400 font-medium">Core Subjects</td>
                    {comparedStreams.map((s) => (
                      <td key={s.id} className="p-4 text-zinc-300 leading-relaxed">
                        {s.subjectsOrFocus}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-zinc-400 font-medium">Career Outcomes</td>
                    {comparedStreams.map((s) => (
                      <td key={s.id} className="p-4 text-zinc-200">
                        {s.careerOutcomes.join(" · ")}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-zinc-400 font-medium">Backup &amp; Switch Flexibility</td>
                    {comparedStreams.map((s) => (
                      <td key={s.id} className="p-4 text-amber-200/90 leading-relaxed">
                        {s.backupSwitch}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </section>
          )}

          {filteredStreams.length === 0 ? (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-10 text-center space-y-3">
              <p className="text-sm text-zinc-300">
                No streams or branches match your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStreamCategory("All");
                  setQuery("");
                }}
                className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-100 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredStreams.map((opt) => {
                const isSelectedForCompare = compareIds.includes(opt.id);
                const isPinned = persona.milestones.some(
                  (m) =>
                    m.title.toLowerCase() ===
                    `explore & prep: ${opt.name}`.toLowerCase()
                );

                return (
                  <article
                    key={opt.id}
                    className={`rounded-xl border p-6 flex flex-col justify-between space-y-4 transition-colors ${
                      isSelectedForCompare
                        ? "border-indigo-500/60 bg-zinc-900/80"
                        : "border-zinc-800 bg-zinc-900/50"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                        <span>
                          <span className="text-indigo-400 font-medium">
                            {opt.category}
                          </span>{" "}
                          · <span className="font-mono">{opt.duration}</span>
                        </span>
                        <span className="font-mono text-zinc-300">
                          Rigour: {opt.difficulty}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-lg font-semibold text-zinc-100">
                          {opt.name}
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {opt.fullName}
                        </p>
                      </div>

                      <div className="rounded-lg border border-zinc-800/90 bg-zinc-950/60 p-3.5 space-y-2 text-xs">
                        <div>
                          <span className="text-zinc-400">Subjects / Focus: </span>
                          <span className="text-zinc-200">{opt.subjectsOrFocus}</span>
                        </div>
                        <div>
                          <span className="text-zinc-400">Entrance Exams: </span>
                          <span className="font-mono text-emerald-300">
                            {opt.entranceExams.join(" · ")}
                          </span>
                        </div>
                        <div>
                          <span className="text-zinc-400">Top Careers: </span>
                          <span className="text-zinc-100">
                            {opt.careerOutcomes.join(" · ")}
                          </span>
                        </div>
                        <div className="pt-1 border-t border-zinc-800/70">
                          <span className="text-zinc-400">Backup Flexibility: </span>
                          <span className="text-amber-200/90">{opt.backupSwitch}</span>
                        </div>
                        {opt.suggestedResources && opt.suggestedResources.length > 0 && (
                          <div className="pt-1 border-t border-zinc-800/70 space-y-1">
                            <div className="text-zinc-400">
                              Suggested Courses &amp; Official Portals:
                            </div>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                              {opt.suggestedResources.map((r) => (
                                <a
                                  key={r.url}
                                  href={r.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-indigo-300 hover:text-indigo-200 underline underline-offset-2 inline-flex items-center gap-1"
                                >
                                  <span>
                                    {r.title} ({r.provider})
                                  </span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <p className="text-xs text-zinc-400 leading-relaxed">
                        <span className="text-zinc-300 font-medium">Best Fit: </span>
                        {opt.idealFor}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleCompare(opt.id)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                            isSelectedForCompare
                              ? "border-indigo-500/60 bg-indigo-500/15 text-indigo-200"
                              : "border-zinc-800 hover:border-zinc-600 text-zinc-300"
                          }`}
                        >
                          <Columns3 className="w-3.5 h-3.5" />
                          <span>
                            {isSelectedForCompare ? "Selected to Compare" : "Compare"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setLivePrepTopic(
                              `${opt.name} ${opt.entranceExams[0] ?? "courses"}`
                            );
                            onNotify(`Selected "${opt.name}" in live prep finder below.`);
                          }}
                          className="px-2.5 py-1.5 rounded-lg border border-zinc-800 hover:border-indigo-500 text-xs text-indigo-300 cursor-pointer"
                        >
                          Prep Resources
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handlePinStreamToRoadmap(opt)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                          isPinned
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40"
                            : "bg-zinc-800 hover:bg-zinc-700 text-zinc-100"
                        }`}
                      >
                        {isPinned ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Pinned to Roadmap</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Pin to My Roadmap</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <RealtimeResourcesPanel
            persona={persona}
            initialQuery={livePrepTopic}
            focusType="Entrance Exams, Foundation Courses & Certifications"
            quickTopics={
              isSchool
                ? [
                    "JEE Main & MPC",
                    "CS50x Programming",
                    "UCEED & NID Design",
                    "CUET & MEC Commerce",
                  ]
                : [
                    "Full Stack Open",
                    "AWS Cloud Practitioner",
                    "DeepLearning.AI Courses",
                    "NPTEL IIT Certifications",
                  ]
            }
            heading="Live Stream, Exam & Certification Resource Finder"
            targetTabForPlan="explorer"
            onUpdatePersona={onUpdatePersona}
            onNotify={onNotify}
          />
        </div>
      )}

      {/* Sub-Tab 2: Peer & Alumni Career Path Benchmarks */}
      {subTab === "benchmarks" && (
        <div className="space-y-6">
          <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Users className="w-4 h-4 text-indigo-400 shrink-0" />
              <p className="text-xs text-zinc-300">
                Real-world student progressions from Class 10, Tier-2 college, and non-CS branches — adopt their highest-leverage checkpoints into your own roadmap.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-zinc-950 rounded-lg border border-zinc-800 self-start sm:self-center shrink-0">
              {(
                [
                  "All",
                  "School -> College",
                  "College -> Internship",
                  "Final Year -> Offer",
                ] as const
              ).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setBenchStageFilter(tag)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    benchStageFilter === tag
                      ? "bg-indigo-600 text-white"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredBenchmarks.map((bench) => {
              const adopted = persona.milestones.some(
                (m) =>
                  m.title.toLowerCase() ===
                  bench.checkpointToAdopt.title.toLowerCase()
              );

              return (
                <article
                  key={bench.id}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                      <span className="font-mono text-indigo-400 font-medium">
                        {bench.stageTag}
                      </span>
                      <span className="font-mono text-emerald-400">
                        Outcome: {bench.targetRole}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-lg font-semibold text-zinc-100">
                        {bench.alias}
                      </h2>
                      <p className="text-xs text-zinc-400 mt-1">
                        Starting Point: {bench.startingPoint}
                      </p>
                    </div>

                    <div className="divide-y divide-zinc-800/80 border border-zinc-800 rounded-lg bg-zinc-950/60">
                      {bench.timeline.map((step, i) => (
                        <div key={i} className="p-3.5 space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-mono text-indigo-300 font-semibold">
                              {step.period}
                            </span>
                            <span className="text-zinc-500">
                              Proof: {step.proof}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-200 leading-relaxed">
                            {step.action}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-start gap-2 text-zinc-300">
                        <BookOpen className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                        <span>
                          <strong className="text-zinc-100">First Break: </strong>
                          {bench.firstBreak}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 text-zinc-300">
                        <Award className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>
                          <strong className="text-zinc-100">Result: </strong>
                          {bench.outcome}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleAdoptCheckpoint(bench)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                        adopted
                          ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40"
                          : "bg-indigo-600 hover:bg-indigo-500 text-white"
                      }`}
                    >
                      {adopted ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Checkpoint in Your Roadmap</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Adopt Checkpoint to Roadmap</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate("roadmap")}
                      className="text-xs font-medium text-zinc-300 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Roadmap</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
