import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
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
import { JourneyBar } from "./components/JourneyBar";
import { CustomProfileModal } from "./components/CustomProfileModal";
import { ConfirmModal } from "./components/ui/ConfirmModal";
import { RouteSkeleton } from "./components/ui/RouteSkeleton";
import { Toast } from "./components/ui/Toast";
import {
  MobileNavDrawer,
  NAV_ITEMS,
  WorkspaceHeader,
  WorkspaceSidebar,
} from "./components/WorkspaceNavigation";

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

  function handleSelectNavTab(tab: WorkspaceTab) {
    setStore((prev) => ({ ...prev, activeTab: tab }));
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

      <WorkspaceSidebar
        currentPath={location.pathname}
        activePersona={activePersona}
        activePersonaId={store.activePersonaId}
        readinessScore={readinessScore}
        portfolioSlug={portfolioSlug}
        onSelectTab={handleSelectNavTab}
        onOpenProfileModal={() => setCustomModalOpen(true)}
      />

      <MobileNavDrawer
        open={mobileMenuOpen}
        drawerRef={mobileDrawerRef}
        currentPath={location.pathname}
        portfolioSlug={portfolioSlug}
        onClose={() => setMobileMenuOpen(false)}
        onSelectTab={handleSelectNavTab}
      />

      <div
        inert={isOverlayOpen ? true : undefined}
        className="flex-1 lg:pl-64 flex flex-col min-w-0"
      >
        <WorkspaceHeader
          menuButtonRef={mobileMenuButtonRef}
          mobileMenuOpen={mobileMenuOpen}
          activeNavLabel={activeNavLabel}
          activePersona={activePersona}
          activePersonaId={store.activePersonaId}
          onOpenMenu={() => setMobileMenuOpen(true)}
          onOpenProfileModal={() => setCustomModalOpen(true)}
          onOpenResetModal={() => setResetModalOpen(true)}
        />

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

        {location.pathname !== "/copilot" && (
          <NexusDrawer
            persona={activePersona}
            onUpdatePersona={updateActivePersona}
          />
        )}
      </div>

      <CustomProfileModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        onCreateProfile={handleCreateCustomProfile}
        initialProfile={activePersona}
      />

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

      {toast && <Toast message={toast} />}
    </div>
  );
}
