import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  FolderGit2,
  GraduationCap,
  Share2,
} from "lucide-react";
import { PersonaProfile } from "../../types/career";
import { calculateReadinessScore } from "../../state/careerLogic";
import { PersonaAvatar } from "../../components/PersonaAvatar";
import { ReadinessRing } from "../../components/ReadinessRing";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { PersonaBasicSchema } from "../../lib/storage";

interface PublicPortfolioPageProps {
  activePersona: PersonaProfile;
  allPersonas: Record<string, PersonaProfile | undefined>;
}

export function PublicPortfolioPage({
  activePersona,
  allPersonas,
}: PublicPortfolioPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedSnapshot, setCopiedSnapshot] = useState(false);

  const [snapshotPersona] = useState<PersonaProfile | null>(() => {
    if (typeof window === "undefined") return null;
    const params = new URLSearchParams(window.location.search);
    const sParam = params.get("s");
    if (!sParam) return null;
    try {
      const decoded = JSON.parse(decodeURIComponent(atob(sParam)));
      const parsed = PersonaBasicSchema.safeParse(decoded);
      return parsed.success ? (parsed.data as PersonaProfile) : null;
    } catch {
      try {
        const decodedFallback = JSON.parse(decodeURIComponent(sParam));
        const parsed = PersonaBasicSchema.safeParse(decodedFallback);
        return parsed.success ? (parsed.data as PersonaProfile) : null;
      } catch {
        return null;
      }
    }
  });

  const normalizedSlug = (slug || "").toLowerCase();
  const matched =
    snapshotPersona ||
    allPersonas[normalizedSlug] ||
    Object.values(allPersonas).find(
      (p) =>
        p && p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === normalizedSlug
    ) ||
    (!slug ? activePersona : null);

  if (!matched) {
    return (
      <div className="max-w-xl mx-auto py-20 text-center space-y-6">
        <h1 className="text-2xl font-bold text-zinc-100">
          Portfolio Not Found
        </h1>
        <p className="text-sm text-zinc-400">
          The requested career portfolio slug or shared snapshot link could not
          be located or failed verification.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            to="/dashboard"
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white"
          >
            Go to Dashboard
          </Link>
          <Link
            to="/p/diwan"
            className="px-4 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-sm font-medium text-zinc-200"
          >
            View Demo Portfolio (Diwan)
          </Link>
        </div>
      </div>
    );
  }

  const readiness = calculateReadinessScore(matched);
  const activeCareer =
    matched.recommendations.find((r) => r.id === matched.selectedCareerId) ??
    matched.recommendations[0];
  const completedMilestones = matched.milestones.filter(
    (m) => m.status === "Completed"
  );

  async function handleCopyPortfolioUrl() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  }

  async function handleCopySnapshotLink() {
    try {
      const json = JSON.stringify(matched);
      const encoded = btoa(encodeURIComponent(json));
      const url = `${window.location.origin}${window.location.pathname}?s=${encoded}`;
      await navigator.clipboard.writeText(url);
      setCopiedSnapshot(true);
      setTimeout(() => setCopiedSnapshot(false), 2000);
    } catch {
      // Ignore
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/dashboard"
          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white px-3 py-2 rounded-lg border border-zinc-800 hover:border-zinc-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Workspace</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopySnapshotLink}
            className="min-h-[44px] px-3.5 py-2 rounded-lg border border-indigo-700/60 bg-indigo-950/30 hover:border-indigo-500 text-xs font-medium text-indigo-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedSnapshot ? (
              <>
                <Check
                  className="w-3.5 h-3.5 text-emerald-400"
                  aria-hidden="true"
                />
                <span>Snapshot link copied</span>
              </>
            ) : (
              <>
                <Share2
                  className="w-3.5 h-3.5 text-indigo-300"
                  aria-hidden="true"
                />
                <span>Share Snapshot (?s=)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyPortfolioUrl}
            className="min-h-[44px] px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-indigo-500 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedUrl ? (
              <>
                <Check
                  className="w-3.5 h-3.5 text-emerald-400"
                  aria-hidden="true"
                />
                <span>Share link copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy public link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Portfolio Hero Header */}
      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start gap-4 max-w-2xl">
          <PersonaAvatar
            src={matched.avatarUrl}
            name={matched.name}
            sizeClass="w-16 h-16"
            sizePx={64}
          />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1 text-indigo-300 font-medium">
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{matched.stage}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Target: {activeCareer?.title ?? "Technology Builder"}</span>
              {matched.id === "diwan" && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-amber-300">
                    Illustrative Demo Showcase
                  </span>
                </>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-50">
              {matched.name} — Proof-of-Work Portfolio
            </h1>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {matched.goalSummary}
            </p>
          </div>
        </div>

        <ReadinessRing
          score={readiness}
          size={68}
          strokeWidth={6}
          label="Verified Career Readiness"
        />
      </section>

      {/* Shipped & Active Projects */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-4 h-4 text-indigo-400" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-zinc-100">
            Featured Engineering Blueprints &amp; Builds (
            {matched.projects.length})
          </h2>
        </div>

        {matched.projects.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 text-sm text-zinc-300">
            No portfolio projects added yet. Generate or activate a blueprint in
            Projects &amp; Showcase.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matched.projects.map((proj) => {
              const checks = proj.shipChecklist
                ? Object.values(proj.shipChecklist).filter(Boolean).length
                : 0;
              return (
                <article
                  key={proj.id}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-indigo-300">
                      {proj.level}
                    </span>
                    <span className="font-mono text-emerald-400">
                      {checks}/4 Ship Checks
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {proj.summary}
                  </p>
                  <div className="text-xs font-mono text-zinc-400">
                    {proj.techStack.join(" · ")}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Skills + Completed Milestones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-4">
          <h2 className="text-base font-semibold text-zinc-100">
            Verified Skill Matrix
          </h2>
          <div className="space-y-3">
            {matched.skills.map((skill) => (
              <div key={skill.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-200 font-medium">
                    {skill.name}
                  </span>
                  <span className="font-mono text-zinc-300">
                    {skill.current}% / {skill.benchmark}%
                  </span>
                </div>
                <ProgressBar
                  value={skill.current}
                  benchmark={skill.benchmark}
                  label={`${skill.name} skill progress`}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-4">
          <h2 className="text-base font-semibold text-zinc-100">
            Completed Roadmap Milestones ({completedMilestones.length})
          </h2>
          {completedMilestones.length === 0 ? (
            <p className="text-xs text-zinc-400">
              No completed milestones marked yet. Mark milestones complete in
              Roadmap &amp; Skills to display them here.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {completedMilestones.map((m) => (
                <li
                  key={m.id}
                  className="flex items-start gap-2.5 text-xs text-zinc-200"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-medium text-zinc-100">{m.title}</div>
                    <div className="text-zinc-400">
                      {m.phase} · {m.targetDeadline}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
