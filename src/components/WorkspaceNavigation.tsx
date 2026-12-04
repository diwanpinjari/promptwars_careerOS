import { RefObject } from "react";
import { Link, NavLink } from "react-router-dom";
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
import { PersonaId, PersonaProfile, WorkspaceTab } from "../types/career";
import { PersonaAvatar } from "./PersonaAvatar";
import { ReadinessRing } from "./ReadinessRing";

export const NAV_ITEMS: Array<{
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

interface WorkspaceSidebarProps {
  currentPath: string;
  activePersona: PersonaProfile;
  activePersonaId: PersonaId;
  readinessScore: number;
  portfolioSlug: string;
  onSelectTab: (tab: WorkspaceTab) => void;
  onOpenProfileModal: () => void;
}

export function WorkspaceSidebar({
  currentPath,
  activePersona,
  activePersonaId,
  readinessScore,
  portfolioSlug,
  onSelectTab,
  onOpenProfileModal,
}: WorkspaceSidebarProps) {
  return (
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
              onClick={() => onSelectTab(item.id)}
              aria-current={currentPath === item.to ? "page" : undefined}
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
          onClick={onOpenProfileModal}
          className="w-full min-h-[38px] py-1.5 px-2.5 rounded-lg border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 text-xs text-zinc-200 hover:text-white flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
          <span>
            {activePersonaId === "custom"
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
  );
}

interface MobileNavDrawerProps {
  open: boolean;
  drawerRef: RefObject<HTMLElement | null>;
  currentPath: string;
  portfolioSlug: string;
  onClose: () => void;
  onSelectTab: (tab: WorkspaceTab) => void;
}

export function MobileNavDrawer({
  open,
  drawerRef,
  currentPath,
  portfolioSlug,
  onClose,
  onSelectTab,
}: MobileNavDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      <div
        className="fixed inset-0 bg-black/70"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        id="mobile-nav-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile workspace navigation"
        className="relative w-72 max-w-[85vw] bg-zinc-950 border-r border-zinc-800 flex flex-col z-10"
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-zinc-800">
          <Link
            to="/"
            onClick={onClose}
            className="font-display text-lg font-bold text-zinc-50"
          >
            CareerOS
          </Link>
          <button
            type="button"
            onClick={onClose}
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
                  onSelectTab(item.id);
                  onClose();
                }}
                aria-current={currentPath === item.to ? "page" : undefined}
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
              onClick={onClose}
              className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-emerald-300 hover:bg-zinc-900"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Public Portfolio</span>
            </Link>
            <Link
              to="/privacy"
              onClick={onClose}
              className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-300 hover:bg-zinc-900"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Privacy &amp; Data Controls</span>
            </Link>
          </div>
        </nav>
      </aside>
    </div>
  );
}

interface WorkspaceHeaderProps {
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  mobileMenuOpen: boolean;
  activeNavLabel: string;
  activePersona: PersonaProfile;
  activePersonaId: PersonaId;
  onOpenMenu: () => void;
  onOpenProfileModal: () => void;
  onOpenResetModal: () => void;
}

export function WorkspaceHeader({
  menuButtonRef,
  mobileMenuOpen,
  activeNavLabel,
  activePersona,
  activePersonaId,
  onOpenMenu,
  onOpenProfileModal,
  onOpenResetModal,
}: WorkspaceHeaderProps) {
  return (
    <header className="sticky top-0 z-20 h-16 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          ref={menuButtonRef}
          type="button"
          onClick={onOpenMenu}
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
          <span className="text-zinc-100 font-medium">{activeNavLabel}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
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

        <button
          type="button"
          onClick={onOpenProfileModal}
          className="min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {activePersonaId === "custom"
              ? "Edit My Profile"
              : "Create My Profile"}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenResetModal}
          aria-label="Reset Workspace"
          title="Reset profile and workspace"
          className="min-w-[44px] min-h-[44px] px-2.5 py-2 rounded-lg border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-300 hover:text-zinc-100 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden xl:inline">Reset</span>
        </button>
      </div>
    </header>
  );
}
