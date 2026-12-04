import { useMemo, useState } from "react";
import {
  Check,
  CheckSquare,
  Code2,
  Copy,
  FolderTree,
  GitPullRequest,
  Sparkles,
  Square,
} from "lucide-react";
import {
  AiSource,
  PersonaProfile,
  ProjectBlueprint,
  ShipChecklist,
} from "../../types/career";
import { generateProjectBlueprint } from "../../services/aiService";
import { AiStatusBanner } from "../../components/ui/AiStatusBanner";

interface ProjectsViewProps {
  persona: PersonaProfile;
  onUpdatePersona: (updater: (prev: PersonaProfile) => PersonaProfile) => void;
  onNotify: (message: string) => void;
}

const DEFAULT_CHECKLIST: ShipChecklist = {
  publicRepo: false,
  noSecrets: false,
  liveDemo: false,
  readmeReady: false,
};

const SHIP_CHECK_ITEMS: Array<{
  key: keyof ShipChecklist;
  label: string;
}> = [
  {
    key: "publicRepo",
    label: "Public GitHub repo initialized & pushed",
  },
  {
    key: "noSecrets",
    label: "Verify no .env secrets or API keys are exposed in code",
  },
  {
    key: "liveDemo",
    label: "Publish and test a working live demo URL",
  },
  {
    key: "readmeReady",
    label: "Commit README.md with setup steps and screenshots",
  },
];

export function ProjectsView({
  persona,
  onUpdatePersona,
  onNotify,
}: ProjectsViewProps) {
  const [levelFilter, setLevelFilter] = useState<
    "All" | "Beginner" | "Intermediate" | "Capstone"
  >("All");
  const [expandedId, setExpandedId] = useState<string>(
    persona.projects[0]?.id ?? ""
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [customInterest, setCustomInterest] = useState("");
  const [customLevel, setCustomLevel] = useState<
    "Beginner" | "Intermediate" | "Capstone"
  >("Intermediate");
  const [isGenerating, setIsGenerating] = useState(false);
  const [genSource, setGenSource] = useState<AiSource | null>(null);
  const [genErrorReason, setGenErrorReason] = useState<string | null>(null);
  const [lastProjectAttempt, setLastProjectAttempt] = useState<{
    interest: string;
    level: "Beginner" | "Intermediate" | "Capstone";
  } | null>(null);

  const activeCareer =
    persona.recommendations.find((r) => r.id === persona.selectedCareerId) ??
    persona.recommendations[0];

  const filteredProjects = useMemo(
    () =>
      persona.projects.filter(
        (p) => levelFilter === "All" || p.level === levelFilter
      ),
    [persona.projects, levelFilter]
  );

  async function runGenerateBlueprint(
    interest: string,
    level: "Beginner" | "Intermediate" | "Capstone"
  ) {
    setLastProjectAttempt({ interest, level });
    setIsGenerating(true);
    setGenErrorReason(null);
    const res = await generateProjectBlueprint(
      activeCareer?.title ?? "Full-Stack AI Engineer",
      interest,
      level
    );
    setGenSource(res.source);
    setGenErrorReason(
      res.source === "fallback"
        ? res.errorReason || "AI service unavailable."
        : null
    );
    onUpdatePersona((prev) => ({
      ...prev,
      projects: [res.data, ...prev.projects],
    }));
    setExpandedId(res.data.id);
    setCustomInterest("");
    setIsGenerating(false);
    onNotify(
      res.source === "gemini"
        ? `Live Gemini built custom blueprint: ${res.data.title}`
        : res.notice || "Generated tailored project blueprint."
    );
  }

  async function handleGenerateBlueprint(e: React.FormEvent) {
    e.preventDefault();
    await runGenerateBlueprint(customInterest, customLevel);
  }

  function handleToggleStarted(project: ProjectBlueprint) {
    onUpdatePersona((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === project.id ? { ...p, started: !p.started } : p
      ),
    }));
    onNotify(
      project.started
        ? `Paused ${project.title}`
        : `Marked ${project.title} as active build!`
    );
  }

  function handleToggleChecklistItem(
    projectId: string,
    key: keyof ShipChecklist
  ) {
    onUpdatePersona((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const current = p.shipChecklist ?? { ...DEFAULT_CHECKLIST };
        return {
          ...p,
          started: true,
          shipChecklist: {
            ...current,
            [key]: !current[key],
          },
        };
      }),
    }));
  }

  async function handleCopyReadme(project: ProjectBlueprint) {
    try {
      await navigator.clipboard.writeText(project.sampleReadme);
      setCopiedId(project.id);
      setTimeout(() => setCopiedId(null), 1800);
      onNotify("Copied README.md template to clipboard.");
    } catch {
      onNotify("Copy failed — select text manually.");
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span>
                Portfolio &amp; Project Architect · {activeCareer?.title}
              </span>
              {genSource && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-zinc-300">
                    Source:{" "}
                    {genSource === "gemini"
                      ? "Live Gemini"
                      : "Built-in Fallback"}
                  </span>
                </>
              )}
            </div>
            <h1 className="text-2xl font-bold text-zinc-50 mt-0.5">
              Portfolio Project Blueprints &amp; Ship Checklist
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Build recruiter-ready projects with folder structures, starter
              README templates, and a 4-step launch checklist.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-zinc-950 rounded-lg border border-zinc-800 self-start lg:self-center">
            {(["All", "Beginner", "Intermediate", "Capstone"] as const).map(
              (lvl) => (
                <button
                  key={lvl}
                  type="button"
                  aria-pressed={levelFilter === lvl}
                  onClick={() => setLevelFilter(lvl)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    levelFilter === lvl
                      ? "bg-indigo-600 text-white"
                      : "text-zinc-300 hover:text-zinc-100"
                  }`}
                >
                  {lvl}
                </button>
              )
            )}
          </div>
        </div>

        <form
          onSubmit={handleGenerateBlueprint}
          className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <label htmlFor="custom-project-interest" className="sr-only">
            Custom project domain or idea
          </label>
          <input
            id="custom-project-interest"
            type="text"
            value={customInterest}
            onChange={(e) => setCustomInterest(e.target.value)}
            placeholder="Optional topic (e.g., Campus Placement Prep, Budget Tracker, AI Study Buddy)..."
            className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
          />
          <label htmlFor="custom-project-level" className="sr-only">
            Project difficulty level
          </label>
          <select
            id="custom-project-level"
            value={customLevel}
            onChange={(e) =>
              setCustomLevel(
                e.target.value as "Beginner" | "Intermediate" | "Capstone"
              )
            }
            className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Capstone">Capstone</option>
          </select>
          <button
            type="submit"
            disabled={isGenerating}
            className="min-h-[44px] px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>
              {isGenerating ? "Architecting..." : "Generate Custom Blueprint"}
            </span>
          </button>
        </form>
      </section>

      <AiStatusBanner
        loading={isGenerating}
        source={genSource}
        errorReason={genErrorReason}
        onRetry={
          lastProjectAttempt
            ? () =>
                runGenerateBlueprint(
                  lastProjectAttempt.interest,
                  lastProjectAttempt.level
                )
            : undefined
        }
      />

      <div aria-busy={isGenerating}>
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-10 text-center space-y-3">
            <p className="text-sm text-zinc-300">
              {persona.projects.length === 0
                ? "No project blueprints yet. Generate one above to get started."
                : `No ${levelFilter} blueprints in this track yet.`}
            </p>
            {persona.projects.length > 0 && (
              <button
                type="button"
                onClick={() => setLevelFilter("All")}
                className="min-h-[40px] px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sm text-zinc-100 cursor-pointer"
              >
                Show All Blueprints
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4 cv-auto">
            {filteredProjects.map((project) => {
              const isExpanded = expandedId === project.id;
              const checklist = project.shipChecklist ?? DEFAULT_CHECKLIST;
              const shipDoneCount =
                Object.values(checklist).filter(Boolean).length;

              return (
                <article
                  key={project.id}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                        <span className="font-mono text-indigo-300 font-medium">
                          {project.level}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.showcaseTags.join(" / ")}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-zinc-300">
                          {shipDoneCount}/4 Ship Checks
                        </span>
                        {project.started && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-400 font-medium">
                              Active Build
                            </span>
                          </>
                        )}
                      </div>
                      <h2 className="text-xl font-semibold text-zinc-100">
                        {project.title}
                      </h2>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {project.summary}
                      </p>
                      <div className="pt-1 text-xs text-zinc-400">
                        <span>Recommended Stack: </span>
                        <span className="font-mono text-zinc-200">
                          {project.techStack.join(" · ")}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleStarted(project)}
                        className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          project.started
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40"
                            : "border border-zinc-700 hover:border-zinc-500 text-zinc-200"
                        }`}
                      >
                        {project.started
                          ? "Active in Portfolio"
                          : "Start Building"}
                      </button>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedId(isExpanded ? "" : project.id)
                        }
                        className="min-h-[40px] px-3.5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {isExpanded
                          ? "Hide Architecture"
                          : "Inspect Spec & Repo"}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="pt-5 border-t border-zinc-800 grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-5 space-y-5">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
                            <FolderTree
                              className="w-4 h-4 text-indigo-400"
                              aria-hidden="true"
                            />
                            <span>GitHub Repository Structure</span>
                          </div>
                          <pre className="rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-xs font-mono text-zinc-300 overflow-x-auto leading-relaxed">
                            {project.repoStructure}
                          </pre>
                        </div>

                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between text-xs font-medium text-zinc-300">
                            <span>Ship Checklist (Boosts Readiness)</span>
                            <span className="font-mono text-emerald-400 tabular-nums">
                              {shipDoneCount}/4
                            </span>
                          </div>
                          <div className="divide-y divide-zinc-800/80 border border-zinc-800 rounded-lg bg-zinc-950/60">
                            {SHIP_CHECK_ITEMS.map((item) => {
                              const checked = checklist[item.key];
                              return (
                                <button
                                  key={item.key}
                                  type="button"
                                  aria-pressed={checked}
                                  onClick={() =>
                                    handleToggleChecklistItem(
                                      project.id,
                                      item.key
                                    )
                                  }
                                  className="w-full min-h-[40px] px-3.5 py-2.5 text-left text-xs flex items-center gap-2.5 hover:bg-zinc-900/60 transition-colors cursor-pointer"
                                >
                                  {checked ? (
                                    <CheckSquare
                                      className="w-4 h-4 text-emerald-400 shrink-0"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Square
                                      className="w-4 h-4 text-zinc-400 shrink-0"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span
                                    className={
                                      checked
                                        ? "line-through text-zinc-400"
                                        : "text-zinc-200"
                                    }
                                  >
                                    {item.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-7 space-y-5">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
                              <Code2
                                className="w-4 h-4 text-indigo-400"
                                aria-hidden="true"
                              />
                              <span>Ready-to-Copy README.md</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleCopyReadme(project)}
                              className="min-h-[36px] inline-flex items-center gap-1.5 text-xs text-zinc-300 hover:text-white px-2.5 py-1 rounded border border-zinc-800 hover:border-zinc-600 cursor-pointer"
                            >
                              {copiedId === project.id ? (
                                <>
                                  <Check
                                    className="w-3.5 h-3.5 text-emerald-400"
                                    aria-hidden="true"
                                  />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Copy README</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-xs font-mono text-zinc-300 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                            {project.sampleReadme}
                          </pre>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
                            <GitPullRequest
                              className="w-4 h-4 text-emerald-400"
                              aria-hidden="true"
                            />
                            <span>
                              Starter Milestones &amp; Open-Source Issues
                            </span>
                          </div>
                          <ul className="divide-y divide-zinc-800/80 border border-zinc-800 rounded-lg bg-zinc-950/60">
                            {project.goodFirstIssues.map((issue, idx) => (
                              <li
                                key={idx}
                                className="px-4 py-2.5 text-xs text-zinc-300 flex items-center gap-2.5"
                              >
                                <span className="font-mono text-zinc-400">
                                  #{idx + 1}
                                </span>
                                <span>{issue}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
