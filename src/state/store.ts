import { PersonaId, PersonaProfile, WorkspaceTab } from "../types/career";
import { PERSONA_SEED_DATA } from "./personas";

const STORAGE_KEY = "careeros_app_state_v2";

export interface CareerOSStoreState {
  activePersonaId: PersonaId;
  activeTab: WorkspaceTab;
  simpleMode: boolean;
  personas: {
    diwan: PersonaProfile;
    aarav: PersonaProfile;
    sneha: PersonaProfile;
    custom?: PersonaProfile;
  };
}

export function createInitialStoreState(): CareerOSStoreState {
  return {
    activePersonaId: "diwan",
    activeTab: "dashboard",
    simpleMode: true,
    personas: structuredClone(PERSONA_SEED_DATA),
  };
}

export function loadStoreState(): CareerOSStoreState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStoreState();
    const parsed = JSON.parse(raw) as Partial<CareerOSStoreState>;
    if (!parsed.personas || !parsed.activePersonaId) {
      return createInitialStoreState();
    }
    const seed = createInitialStoreState();
    const customPersona = parsed.personas.custom;
    const validActiveId: PersonaId =
      parsed.activePersonaId === "custom" && customPersona
        ? "custom"
        : parsed.activePersonaId in PERSONA_SEED_DATA
          ? parsed.activePersonaId
          : "diwan";

    return {
      activePersonaId: validActiveId,
      activeTab: parsed.activeTab ?? "dashboard",
      simpleMode:
        typeof parsed.simpleMode === "boolean" ? parsed.simpleMode : true,
      personas: {
        diwan: parsed.personas.diwan ?? seed.personas.diwan,
        aarav: parsed.personas.aarav ?? seed.personas.aarav,
        sneha: parsed.personas.sneha ?? seed.personas.sneha,
        ...(customPersona ? { custom: customPersona } : {}),
      },
    };
  } catch {
    return createInitialStoreState();
  }
}

export function saveStoreState(state: CareerOSStoreState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function clearStoreState(): CareerOSStoreState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return createInitialStoreState();
}
