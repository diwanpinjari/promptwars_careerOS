import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Compass,
  FolderGit2,
  GraduationCap,
  Map,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";

interface LandingPageProps {
  onStartDiagnostic: () => void;
  onViewDemoPersona: () => void;
}

const PILLARS = [
  {
    title: "Diagnostics",
    desc: "6-step aptitude & study-pace simulator mapping Class 10–12 streams and college degrees.",
    icon: GraduationCap,
    to: "/streams",
  },
  {
    title: "Roadmaps",
    desc: "4-phase milestones, Skill Gap Matrix vs. industry benchmarks, .ics planner & drills.",
    icon: Map,
    to: "/roadmap",
  },
  {
    title: "Projects",
    desc: "Repo architecture blueprints, ready READMEs, and a 4-step proof-of-work ship checklist.",
    icon: FolderGit2,
    to: "/projects",
  },
  {
    title: "Opportunities",
    desc: "Hackathons, buildathons, open source & internships filtered by stage and deadlines.",
    icon: Compass,
    to: "/opportunities",
  },
  {
    title: "Nexus AI",
    desc: "Context-aware Gemini mentor, Google XYZ bullet coach, ATS scanner & mock interviewer.",
    icon: Bot,
    to: "/copilot",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Calibrate Your Stage & Time Budget",
    detail:
      "Take the 6-step diagnostic or enter your current semester, subjects, and weekly hours to rank matching career tracks without sacrificing coursework.",
  },
  {
    step: "02",
    title: "Close Real Skill Gaps & Ship Proof",
    detail:
      "Follow verified free documentation, log skill drills, and complete the 4-step GitHub ship checklist (public repo, no secrets, live demo, README).",
  },
  {
    step: "03",
    title: "Convert Preparation Into Offers",
    detail:
      "Rewrite project bullets using the Google XYZ formula, rehearse 3-turn mock interviews, check job description eligibility, and track deadlines.",
  },
];

export function LandingPage({
  onStartDiagnostic,
  onViewDemoPersona,
}: LandingPageProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Top Navigation */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-zinc-50 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-md px-1"
          >
            <span
              className="w-2.5 h-2.5 rounded-sm bg-indigo-500"
              aria-hidden="true"
            />
            <span>CareerOS</span>
          </Link>

          <nav
            aria-label="Landing quick links"
            className="flex items-center gap-2 sm:gap-3"
          >
            <Link
              to="/streams"
              className="hidden sm:inline-flex min-h-[44px] items-center px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white rounded-lg hover:bg-zinc-900"
            >
              Streams
            </Link>
            <Link
              to="/privacy"
              className="hidden sm:inline-flex min-h-[44px] items-center px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white rounded-lg hover:bg-zinc-900"
            >
              Privacy
            </Link>
            <Link
              to="/dashboard"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-indigo-500 text-xs font-semibold text-zinc-100 hover:bg-zinc-900 transition-colors"
            >
              <span>Open Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-18 sm:pb-18 space-y-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-indigo-500/40 bg-indigo-500/10 text-xs font-mono text-indigo-300">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Built for Indian Students · Class 10 to Early Career</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-50 leading-[1.12]">
              Turn academic uncertainty into proof-of-work and career clarity.
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
              An autonomous student operating system uniting{" "}
              <strong className="text-zinc-100 font-semibold">
                Diagnostics
              </strong>
              ,{" "}
              <strong className="text-zinc-100 font-semibold">Roadmaps</strong>,{" "}
              <strong className="text-zinc-100 font-semibold">Projects</strong>,{" "}
              <strong className="text-zinc-100 font-semibold">
                Opportunities
              </strong>
              , and{" "}
              <strong className="text-zinc-100 font-semibold">Nexus AI</strong>{" "}
              while protecting your semester exams and weekly study hours.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  onStartDiagnostic();
                  navigate("/dashboard?diagnostic=1");
                }}
                className="min-h-[44px] px-5 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <span>Start free diagnostic</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onViewDemoPersona();
                  navigate("/dashboard");
                }}
                className="min-h-[44px] px-5 py-3 rounded-lg border border-zinc-700 hover:border-zinc-500 bg-zinc-900/70 hover:bg-zinc-900 text-zinc-100 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <UserCheck
                  className="w-4 h-4 text-emerald-400"
                  aria-hidden="true"
                />
                <span>View demo persona</span>
              </button>

              <Link
                to="/p/diwan"
                className="min-h-[44px] px-4 py-3 rounded-lg text-sm font-medium text-emerald-300 hover:text-emerald-200 underline underline-offset-4 inline-flex items-center"
              >
                Preview sample portfolio
              </Link>
            </div>
          </div>

          {/* 5 Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.title}
                  to={pillar.to}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 hover:border-indigo-500/60 hover:bg-zinc-900 p-4 flex flex-col justify-between space-y-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <div className="space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center">
                      <Icon
                        className="w-4 h-4 text-indigo-300"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="text-sm font-semibold text-zinc-100">
                      {pillar.title}
                    </h2>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-indigo-300 inline-flex items-center gap-1">
                    <span>Explore</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* How It Works (3-Step Flow) */}
        <section className="border-t border-zinc-800/80 bg-zinc-900/25 py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="space-y-1.5">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-zinc-50">
                How CareerOS works
              </h2>
              <p className="text-sm text-zinc-300">
                Built around your academic calendar—zero fluff, measurable
                readiness.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {HOW_IT_WORKS.map((item) => (
                <article
                  key={item.step}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-5 space-y-2.5"
                >
                  <div className="text-xs font-mono font-semibold text-emerald-400">
                    STEP {item.step}
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/80 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <ShieldCheck
              className="w-4 h-4 text-emerald-400 shrink-0"
              aria-hidden="true"
            />
            <span>
              Profile data is stored locally in your browser; AI requests proxy
              securely through Express to Gemini.
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/privacy"
              className="text-zinc-300 hover:text-white underline underline-offset-2"
            >
              Privacy &amp; Data Controls
            </Link>
            <Link
              to="/dashboard"
              className="text-indigo-300 hover:text-indigo-200 underline underline-offset-2"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
