import { useEffect, useState } from "react";
import {
  Bot,
  Briefcase,
  Compass,
  FolderGit2,
  GraduationCap,
  LayoutDashboard,
  Map,
  Menu,
  Plus,
  RotateCcw,
  UserCheck,
  X,
} from "lucide-react";
import {
  CustomProfileInput,
  PersonaId,
  PersonaProfile,
  WorkspaceTab,
} from "./types/career";
import {
  clearStoreState,
  loadStoreState,
  saveStoreState,
} from "./state/store";
import {
  buildCustomPersona,
  calculateReadinessScore,
  computeNextBestMove,
} from "./state/careerLogic";
import { DashboardView } from "./components/DashboardView";
import { StreamBenchmarksView } from "./components/StreamBenchmarksView";
import { RoadmapSkillsView } from "./components/RoadmapSkillsView";
import { ProjectsView } from "./components/ProjectsView";
import { OpportunitiesView } from "./components/OpportunitiesView";
import { IdentityResumeView } from "./components/IdentityResumeView";
import { CopilotView } from "./components/CopilotView";
import { NexusDrawer } from "./components/NexusDrawer";
import { ReadinessRing } from "./components/ReadinessRing";
import { PersonaAvatar } from "./components/PersonaAvatar";
import { JourneyBar } from "./components/JourneyBar";
import { CustomProfileModal } from "./components/CustomProfileModal";

const NAV_ITEMS: Array<{
  id: WorkspaceTab;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "explorer", label: "Streams & Benchmarks", icon: GraduationCap },
  { id: "roadmap", label: "Roadmap & Skills", icon: Map },
  { id: "projects", label: "Projects & Showcase", icon: FolderGit2 },
  { id: "opportunities", label: "Opportunities", icon: Compass },
  { id: "identity", label: "Identity & Resume", icon: UserCheck },
  { id: "copilot", label: "AI Copilot", icon: Bot },
];

const BASE_PERSONA_ORDER: PersonaId[] = ["diwan", "aarav", "sneha"];

export default function App() {
  const [store, setStore] = useState(() => loadStoreState());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveStoreState(store);
  }, [store]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const personaIds: PersonaId[] = store.personas.custom
    ? [...BASE_PERSONA_ORDER, "custom"]
    : BASE_PERSONA_ORDER;

  const activePersona =
    store.personas[store.activePersonaId] ?? store.personas.diwan;
  const readinessScore = calculateReadinessScore(activePersona);
  const nextMove = computeNextBestMove(activePersona);
  const activeCareer =
    activePersona.recommendations.find(
      (r) => r.id === activePersona.selectedCareerId
    ) ?? activePersona.recommendations[0];

  function updateActivePersona(
    updater: (prev: PersonaProfile) => PersonaProfile
  ) {
    setStore((prev) => {
      const target = prev.personas[prev.activePersonaId] ?? prev.personas.diwan;
      const targetId = prev.personas[prev.activePersonaId]
        ? prev.activePersonaId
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

  function handleSwitchPersona(id: PersonaId) {
    const target = store.personas[id];
    if (!target) return;
    setStore((prev) => ({
      ...prev,
      activePersonaId: id,
    }));
    setToast(`Switched profile to ${target.name} (${target.stage}).`);
  }

  function handleCreateCustomProfile(input: CustomProfileInput) {
    const customPersona = buildCustomPersona(input);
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
  }

  function handleResetDemo() {
    const fresh = clearStoreState();
    setStore(fresh);
    setToast("Demo workspace reset to initial seed state.");
  }

  const activeNavLabel =
    NAV_ITEMS.find((n) => n.id === store.activeTab)?.label ?? "Dashboard";

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-zinc-800 bg-zinc-950 z-30">
        <div className="h-16 px-6 flex items-center border-b border-zinc-800">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate("dashboard");
            }}
            className="font-display text-lg font-bold tracking-tight text-zinc-50 whitespace-nowrap shrink-0"
          >
            CareerOS
          </a>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Workspace">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = store.activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-indigo-600/15 text-indigo-300 border border-indigo-500/30"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Readiness & Active Profile Summary */}
        <div className="p-4 border-t border-zinc-800 space-y-3">
          <div className="flex items-center gap-3">
            <PersonaAvatar
              src={activePersona.avatarUrl}
              name={activePersona.name}
              sizeClass="w-10 h-10"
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
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-zinc-950 border-r border-zinc-800 flex flex-col z-10">
            <div className="h-16 px-5 flex items-center justify-between border-b border-zinc-800">
              <span className="font-display text-lg font-bold text-zinc-50">
                CareerOS
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = store.activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                      active
                        ? "bg-indigo-600/15 text-indigo-300"
                        : "text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Workspace Bar */}
        <header className="sticky top-0 z-20 h-16 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg border border-zinc-800 text-zinc-300 hover:text-white shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-xs sm:text-sm text-zinc-400 truncate">
              <span className="hidden sm:inline">
                CareerOS<span className="mx-2 text-zinc-600">/</span>
              </span>
              <span className="text-zinc-100 font-medium">{activeNavLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Quick-Start Persona Switcher */}
            <div
              className="hidden md:flex items-center gap-1 p-1 rounded-lg border border-zinc-800 bg-zinc-900"
              role="group"
              aria-label="Switch demo persona"
            >
              {personaIds.map((pid) => {
                const p = store.personas[pid];
                if (!p) return null;
                const isSelected = store.activePersonaId === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => handleSwitchPersona(pid)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? "bg-indigo-600 text-white"
                        : "text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    {p.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Mobile Persona Select */}
            <label
              htmlFor="mobile-persona-select"
              className="sr-only md:hidden"
            >
              Switch demo persona
            </label>
            <select
              id="mobile-persona-select"
              value={store.activePersonaId}
              onChange={(e) => handleSwitchPersona(e.target.value as PersonaId)}
              className="md:hidden max-w-[116px] rounded-lg border border-zinc-800 bg-zinc-900 px-2 py-1.5 text-xs text-zinc-100 truncate"
            >
              {personaIds.map((pid) => {
                const p = store.personas[pid];
                if (!p) return null;
                return (
                  <option key={pid} value={pid}>
                    {p.shortLabel}
                  </option>
                );
              })}
            </select>

            <button
              type="button"
              onClick={() => setCustomModalOpen(true)}
              className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/35 border border-indigo-500/40 text-xs font-medium text-indigo-200 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Create My Profile</span>
              <span className="sm:hidden">New</span>
            </button>

            <button
              type="button"
              onClick={handleResetDemo}
              aria-label="Reset Demo"
              className="px-2.5 py-1.5 rounded-lg border border-zinc-800 hover:border-zinc-600 text-xs font-medium text-zinc-300 hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Reset Demo</span>
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main
          key={`${activePersona.id}-${activePersona.shortLabel}`}
          className="flex-1 px-4 sm:px-6 lg:px-8 pt-6 pb-24 lg:pt-8 max-w-7xl w-full mx-auto"
        >
          <JourneyBar
            activeTab={store.activeTab}
            nextMove={nextMove}
            activeCareerTitle={activeCareer?.title ?? "Exploring Paths"}
            weeklyHours={activePersona.sliders.weeklyHours}
            onNavigate={handleNavigate}
          />

          {store.activeTab === "dashboard" && (
            <DashboardView
              persona={activePersona}
              onUpdatePersona={updateActivePersona}
              onNavigate={handleNavigate}
              onNotify={setToast}
            />
          )}
          {store.activeTab === "explorer" && (
            <StreamBenchmarksView
              persona={activePersona}
              onUpdatePersona={updateActivePersona}
              onNavigate={handleNavigate}
              onNotify={setToast}
            />
          )}
          {store.activeTab === "roadmap" && (
            <RoadmapSkillsView
              persona={activePersona}
              onUpdatePersona={updateActivePersona}
              onNotify={setToast}
            />
          )}
          {store.activeTab === "projects" && (
            <ProjectsView
              persona={activePersona}
              onUpdatePersona={updateActivePersona}
              onNotify={setToast}
            />
          )}
          {store.activeTab === "opportunities" && (
            <OpportunitiesView
              persona={activePersona}
              onUpdatePersona={updateActivePersona}
              onNotify={setToast}
            />
          )}
          {store.activeTab === "identity" && (
            <IdentityResumeView
              persona={activePersona}
              onUpdatePersona={updateActivePersona}
              onNotify={setToast}
            />
          )}
          {store.activeTab === "copilot" && (
            <CopilotView
              persona={activePersona}
              onUpdatePersona={updateActivePersona}
            />
          )}
        </main>
      </div>

      {/* Omnipresent Floating Nexus Co-Pilot Drawer (hidden when already in Copilot tab) */}
      {store.activeTab !== "copilot" && (
        <NexusDrawer
          persona={activePersona}
          onUpdatePersona={updateActivePersona}
        />
      )}

      {/* Create Custom Profile Modal */}
      <CustomProfileModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        onCreateProfile={handleCreateCustomProfile}
      />

      {/* Subtle Toast Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 lg:left-72 z-50 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-medium text-zinc-100 shadow-xl inline-flex items-center gap-2"
        >
          <Briefcase className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
