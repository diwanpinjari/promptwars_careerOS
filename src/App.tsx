import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import {
  Bot,
  Compass,
  Edit3,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  LayoutDashboard,
  Map,
  Menu,
  Plus,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import {
  CustomProfileInput,
  PersonaProfile,
  WorkspaceTab,
} from "./types/career";
import {
  clearStoreState,
  createInitialStoreState,
  loadStoreState,
  saveStoreState,
} from "./state/store";
import {
  buildCustomPersona,
  calculateReadinessScore,
  computeNextBestMove,
  createEmptyOnboardingPersona,
} from "./state/careerLogic";
import { ROUTE_META, ROUTE_TO_TAB, TAB_TO_ROUTE } from "./config/careerConfig";
import { warmUpAiBackend } from "./services/aiService";
import { useDocumentMeta } from "./lib/useDocumentMeta";
import { NexusDrawer } from "./components/NexusDrawer";
import { ReadinessRing } from "./components/ReadinessRing";
import { PersonaAvatar } from "./components/PersonaAvatar";
import { JourneyBar } from "./components/JourneyBar";
import { CustomProfileModal } from "./components/CustomProfileModal";
import { ConfirmModal } from "./components/ui/ConfirmModal";
import { RouteSkeleton } from "./components/ui/RouteSkeleton";
import { Toast } from "./components/ui/Toast";

const LandingPage = lazy(() =>
  import("./features/landing/LandingPage").then((m) => ({
    default: m.LandingPage,
  }))
);
const DashboardView = lazy(() =>
  import("./features/dashboard/DashboardView").then((m) => ({
    default: m.DashboardView,
  }))
);
const StreamBenchmarksView = lazy(() =>
  import("./features/streams/StreamBenchmarksView").then((m) => ({
    default: m.StreamBenchmarksView,
  }))
);
const RoadmapSkillsView = lazy(() =>
  import("./features/roadmap/RoadmapSkillsView").then((m) => ({
    default: m.RoadmapSkillsView,
  }))
);
const ProjectsView = lazy(() =>
  import("./features/projects/ProjectsView").then((m) => ({
    default: m.ProjectsView,
  }))
);
const OpportunitiesView = lazy(() =>
  import("./features/opportunities/OpportunitiesView").then((m) => ({
    default: m.OpportunitiesView,
  }))
);
const IdentityResumeView = lazy(() =>
  import("./features/identity/IdentityResumeView").then((m) => ({
    default: m.IdentityResumeView,
  }))
);
const CopilotView = lazy(() =>
  import("./features/copilot/CopilotView").then((m) => ({
    default: m.CopilotView,
  }))
);
const PublicPortfolioPage = lazy(() =>
  import("./features/portfolio/PublicPortfolioPage").then((m) => ({
    default: m.PublicPortfolioPage,
  }))
);
const PrivacyPage = lazy(() =>
  import("./features/privacy/PrivacyPage").then((m) => ({
    default: m.PrivacyPage,
  }))
);
const NotFoundPage = lazy(() =>
  import("./features/notfound/NotFoundPage").then((m) => ({
    default: m.NotFoundPage,
  }))
);

const NAV_ITEMS: Array<{
  id: WorkspaceTab;
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  {
    id: "dashboard",
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "explorer",
    to: "/streams",
    label: "Streams & Benchmarks",
    icon: GraduationCap,
  },
  { id: "roadmap", to: "/roadmap", label: "Roadmap & Skills", icon: Map },
  {
    id: "projects",
    to: "/projects",
    label: "Projects & Showcase",
    icon: FolderGit2,
  },
  {
    id: "opportunities",
    to: "/opportunities",
    label: "Opportunities",
    icon: Compass,
  },
  {
    id: "identity",
    to: "/identity",
    label: "Identity & Resume",
    icon: UserCheck,
  },
  { id: "copilot", to: "/copilot", label: "AI Copilot", icon: Bot },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [store, setStore] = useState(() => loadStoreState());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [isWorkspaceCleared, setIsWorkspaceCleared] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLElement>(null);

  const isLanding = location.pathname === "/";
  const activeTab: WorkspaceTab =
    ROUTE_TO_TAB[location.pathname] ?? store.activeTab ?? "dashboard";

  // Update per-route document metadata & canonical tags
  const metaEntry = useMemo(() => {
    if (location.pathname.startsWith("/p/")) {
      return {
        ...ROUTE_META["/portfolio"],
        canonicalPath: location.pathname,
      };
    }
    return ROUTE_META[location.pathname] ?? ROUTE_META["*"];
  }, [location.pathname]);
  useDocumentMeta(
    metaEntry.title,
    metaEntry.description,
    metaEntry.canonicalPath,
    metaEntry.robots ?? "index, follow"
  );

  useEffect(() => {
    warmUpAiBackend();
  }, []);

  useEffect(() => {
    if (isWorkspaceCleared) return;
    saveStoreState(store);
  }, [store, isWorkspaceCleared]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Mobile drawer Escape & focus trap
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const menuTriggerEl = mobileMenuButtonRef.current;
    const timer = setTimeout(() => {
      const closeBtn =
        mobileDrawerRef.current?.querySelector<HTMLElement>("button, a");
      closeBtn?.focus();
    }, 0);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileMenuOpen(false);
        return;
      }
      if (e.key === "Tab" && mobileDrawerRef.current) {
        const focusables =
          mobileDrawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      setTimeout(() => menuTriggerEl?.focus?.(), 0);
    };
  }, [mobileMenuOpen]);

  const activePersona =
    store.personas[store.activePersonaId] ??
    store.personas.custom ??
    store.personas.diwan;
  const readinessScore = calculateReadinessScore(activePersona);
  const nextMove = computeNextBestMove(activePersona);
  const activeCareer =
    activePersona.recommendations.find(
      (r) => r.id === activePersona.selectedCareerId
    ) ?? activePersona.recommendations[0];
  const portfolioSlug =
    activePersona.id === "custom"
      ? activePersona.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") ||
        "student"
      : activePersona.id;

  function updateActivePersona(
    updater: (prev: PersonaProfile) => PersonaProfile
  ) {
    setIsWorkspaceCleared(false);
    setStore((prev) => {
      const target =
        prev.personas[prev.activePersonaId] ??
        prev.personas.custom ??
        prev.personas.diwan;
      const targetId = prev.personas[prev.activePersonaId]
        ? prev.activePersonaId
        : prev.personas.custom
          ? "custom"
          : "diwan";
      return {
        ...prev,
        personas: {
          ...prev.personas,
          [targetId]: updater(target),
        },
      };
    });
  }

  function handleCreateCustomProfile(input: CustomProfileInput) {
    const customPersona = buildCustomPersona(input);
    setIsWorkspaceCleared(false);
    setStore((prev) => ({
      ...prev,
      activePersonaId: "custom",
      activeTab: "dashboard",
      personas: {
        ...prev.personas,
        custom: customPersona,
      },
    }));
    setCustomModalOpen(false);
    setToast(
      `Created custom CareerOS plan for ${customPersona.name} (${customPersona.sliders.weeklyHours} hrs/week).`
    );
  }

  function handleNavigate(tab: WorkspaceTab) {
    setStore((prev) => ({
      ...prev,
      activeTab: tab,
    }));
    setMobileMenuOpen(false);
    const targetRoute = TAB_TO_ROUTE[tab] ?? "/dashboard";
    if (location.pathname !== targetRoute) {
      navigate(targetRoute);
    }
  }

  function handleConfirmResetWorkspace() {
    const freshSeed = clearStoreState();
    const emptyPersona = createEmptyOnboardingPersona();
    setIsWorkspaceCleared(true);
    setStore({
      schemaVersion: 3,
      activePersonaId: "custom",
      activeTab: "dashboard",
      personas: {
        ...freshSeed.personas,
        custom: emptyPersona,
      },
    });
    setResetModalOpen(false);
    setToast("Workspace reset");
  }

  function handleLoadDemoPersona() {
    const freshSeed = createInitialStoreState();
    setIsWorkspaceCleared(false);
    setStore(freshSeed);
    setToast("Loaded demo persona (Diwan · 1st Year B.Tech CSE).");
  }

  const activeNavLabel = useMemo(() => {
    if (location.pathname.startsWith("/p/")) return "Public Portfolio";
    if (location.pathname === "/privacy") return "Privacy & Data";
    return (
      NAV_ITEMS.find((n) => n.to === location.pathname)?.label ?? "Workspace"
    );
  }, [location.pathname]);

  const isOverlayOpen = mobileMenuOpen || customModalOpen || resetModalOpen;

  if (isLanding) {
    return (
      <>
        <ScrollToTop />
        <Suspense fallback={<RouteSkeleton />}>
          <LandingPage
            onStartDiagnostic={() => {
              setIsWorkspaceCleared(false);
            }}
            onViewDemoPersona={handleLoadDemoPersona}
          />
        </Suspense>
        {toast && <Toast message={toast} />}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      <ScrollToTop />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Desktop Sidebar */}
      <aside
        aria-label="Primary sidebar"
        className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-zinc-800 bg-zinc-950 z-30"
      >
        <div className="h-16 px-6 flex items-center justify-between border-b border-zinc-800">
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded px-1"
          >
            CareerOS
          </Link>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Workspace">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.to}
                onClick={() =>
                  setStore((prev) => ({ ...prev, activeTab: item.id }))
                }
                aria-current={
                  location.pathname === item.to ? "page" : undefined
                }
                className={({ isActive }) =>
                  `w-full min-h-[42px] flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    isActive
                      ? "bg-indigo-600/15 text-indigo-300 border border-indigo-500/30"
                      : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent"
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Readiness, Portfolio & Privacy Links */}
        <div className="p-4 border-t border-zinc-800 space-y-3">
          <div className="flex items-center gap-3">
            <PersonaAvatar
              src={activePersona.avatarUrl}
              name={activePersona.name}
              sizeClass="w-10 h-10"
              sizePx={40}
            />
            <div className="min-w-0">
              <div className="text-sm font-semibold text-zinc-100 truncate">
                {activePersona.name}
              </div>
              <div className="text-xs text-zinc-400 truncate">
                {activePersona.stage}
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between">
            <span className="text-xs text-zinc-400">Readiness Score</span>
            <ReadinessRing score={readinessScore} size={44} strokeWidth={4} />
          </div>
          <button
            type="button"
            onClick={() => setCustomModalOpen(true)}
            className="w-full min-h-[38px] py-1.5 px-2.5 rounded-lg border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 text-xs text-zinc-200 hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
            <span>
              {store.activePersonaId === "custom"
                ? "Edit My Profile"
                : "Create My Profile"}
            </span>
          </button>

          <div className="flex items-center justify-between gap-2 pt-1 text-xs">
            <Link
              to={`/p/${portfolioSlug}`}
              className="text-emerald-300 hover:text-emerald-200 inline-flex items-center gap-1"
            >
              <span>Public Portfolio</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </Link>
            <Link
              to="/privacy"
              className="text-zinc-400 hover:text-zinc-200 inline-flex items-center gap-1"
            >
              <ShieldCheck className="w-3 h-3" aria-hidden="true" />
              <span>Privacy</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            id="mobile-nav-drawer"
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile workspace navigation"
            className="relative w-72 max-w-[85vw] bg-zinc-950 border-r border-zinc-800 flex flex-col z-10"
          >
            <div className="h-16 px-5 flex items-center justify-between border-b border-zinc-800">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-lg font-bold text-zinc-50"
              >
                CareerOS
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1" aria-label="Mobile workspace">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.id}
                    to={item.to}
                    onClick={() => {
                      setStore((prev) => ({ ...prev, activeTab: item.id }));
                      setMobileMenuOpen(false);
                    }}
                    aria-current={
                      location.pathname === item.to ? "page" : undefined
                    }
                    className={({ isActive }) =>
                      `w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                        isActive
                          ? "bg-indigo-600/15 text-indigo-300"
                          : "text-zinc-300 hover:text-zinc-100"
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
              <div className="pt-3 mt-3 border-t border-zinc-800 space-y-1">
                <Link
                  to={`/p/${portfolioSlug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-emerald-300 hover:bg-zinc-900"
                >
                  <ExternalLink
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Public Portfolio</span>
                </Link>
                <Link
                  to="/privacy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-300 hover:bg-zinc-900"
                >
                  <ShieldCheck
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Privacy &amp; Data Controls</span>
                </Link>
              </div>
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area (marked inert when modal/drawer is open for clean screen-reader containment) */}
      <div
        inert={isOverlayOpen ? true : undefined}
        className="flex-1 lg:pl-64 flex flex-col min-w-0"
      >
        {/* Top Workspace Bar */}
        <header className="sticky top-0 z-20 h-16 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              ref={mobileMenuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 hover:text-white shrink-0"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="text-xs sm:text-sm text-zinc-400 truncate">
              <span className="hidden sm:inline">
                CareerOS<span className="mx-2 text-zinc-600">/</span>
              </span>
              <span className="text-zinc-100 font-medium">
                {activeNavLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Active Student Status Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 text-xs">
              <span
                className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span className="font-semibold text-zinc-100">
                {activePersona.name}
              </span>
              <span className="text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span className="text-zinc-400 truncate max-w-[150px]">
                {activePersona.stage}
              </span>
            </div>

            {/* Create / Edit My Profile Button */}
            <button
              type="button"
              onClick={() => setCustomModalOpen(true)}
              className="min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {store.activePersonaId === "custom"
                  ? "Edit My Profile"
                  : "Create My Profile"}
              </span>
            </button>

            {/* Clear / Reset Workspace */}
            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              aria-label="Reset Workspace"
              title="Reset profile and workspace"
              className="min-w-[44px] min-h-[44px] px-2.5 py-2 rounded-lg border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-300 hover:text-zinc-100 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">Reset</span>
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main
          id="main-content"
          tabIndex={-1}
          key={`${activePersona.id}-${activePersona.shortLabel}`}
          className="flex-1 px-4 sm:px-6 lg:px-8 pt-6 pb-24 lg:pt-8 max-w-7xl w-full mx-auto focus:outline-none"
        >
          {isWorkspaceCleared && (
            <div className="mb-6 rounded-xl border border-indigo-500/40 bg-indigo-950/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-zinc-100">
                  Fresh CareerOS Workspace
                </h2>
                <p className="text-xs text-zinc-300">
                  All saved progress was cleared. Create your personal profile
                  or load the illustrative demo persona to explore pre-populated
                  data.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setCustomModalOpen(true)}
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
                >
                  Create My Profile
                </button>
                <button
                  type="button"
                  onClick={handleLoadDemoPersona}
                  className="min-h-[44px] px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-xs font-medium cursor-pointer"
                >
                  Load Demo Data (Diwan)
                </button>
              </div>
            </div>
          )}

          {Boolean(ROUTE_TO_TAB[location.pathname]) && (
            <JourneyBar
              activeTab={activeTab}
              nextMove={nextMove}
              activeCareerTitle={activeCareer?.title ?? "Exploring Paths"}
              weeklyHours={activePersona.sliders.weeklyHours}
              onNavigate={handleNavigate}
            />
          )}

          <Suspense fallback={<RouteSkeleton />}>
            <Routes>
              <Route
                path="/dashboard"
                element={
                  <DashboardView
                    persona={activePersona}
                    onUpdatePersona={updateActivePersona}
                    onNavigate={handleNavigate}
                    onNotify={setToast}
                    openDiagnosticInitially={
                      searchParams.get("diagnostic") === "1"
                    }
                  />
                }
              />
              <Route
                path="/streams"
                element={
                  <StreamBenchmarksView
                    persona={activePersona}
                    onUpdatePersona={updateActivePersona}
                    onNavigate={handleNavigate}
                    onNotify={setToast}
                  />
                }
              />
              <Route
                path="/roadmap"
                element={
                  <RoadmapSkillsView
                    persona={activePersona}
                    onUpdatePersona={updateActivePersona}
                    onNotify={setToast}
                  />
                }
              />
              <Route
                path="/projects"
                element={
                  <ProjectsView
                    persona={activePersona}
                    onUpdatePersona={updateActivePersona}
                    onNotify={setToast}
                  />
                }
              />
              <Route
                path="/opportunities"
                element={
                  <OpportunitiesView
                    persona={activePersona}
                    onUpdatePersona={updateActivePersona}
                    onNotify={setToast}
                  />
                }
              />
              <Route
                path="/identity"
                element={
                  <IdentityResumeView
                    persona={activePersona}
                    onUpdatePersona={updateActivePersona}
                    onNotify={setToast}
                  />
                }
              />
              <Route
                path="/copilot"
                element={
                  <CopilotView
                    persona={activePersona}
                    onUpdatePersona={updateActivePersona}
                  />
                }
              />
              <Route
                path="/p/:slug"
                element={
                  <PublicPortfolioPage
                    activePersona={activePersona}
                    allPersonas={store.personas}
                  />
                }
              />
              <Route
                path="/privacy"
                element={
                  <PrivacyPage onDeleteAllData={handleConfirmResetWorkspace} />
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        {/* Omnipresent Floating Nexus Co-Pilot Drawer */}
        {location.pathname !== "/copilot" && (
          <NexusDrawer
            persona={activePersona}
            onUpdatePersona={updateActivePersona}
          />
        )}
      </div>

      {/* Create / Edit Custom Profile Modal */}
      <CustomProfileModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        onCreateProfile={handleCreateCustomProfile}
        initialProfile={activePersona}
      />

      {/* Confirm Workspace Reset Modal */}
      <ConfirmModal
        open={resetModalOpen}
        title="Reset workspace"
        message="This will permanently delete all your progress, profile, checklist, and saved opportunities. Continue?"
        cancelLabel="Cancel"
        confirmLabel="Delete everything"
        danger
        onConfirm={handleConfirmResetWorkspace}
        onCancel={() => setResetModalOpen(false)}
      />

      {/* Accessible Live-Region Toast */}
      {toast && <Toast message={toast} />}
    </div>
  );
}
