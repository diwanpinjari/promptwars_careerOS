import { PersonaId, PersonaProfile, WorkspaceTab } from "../types/career";
import { PERSONA_SEED_DATA } from "./personas";

const STORAGE_KEY = "careeros_app_state_v1";

export interface CareerOSStoreState {
  activePersonaId: PersonaId;
  activeTab: WorkspaceTab;
  personas: Record<PersonaId, PersonaProfile>;
}

export function createInitialStoreState(): CareerOSStoreState {
  return {
    activePersonaId: "diwan",
    activeTab: "dashboard",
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
    // Ensure all 3 seed personas exist if schema evolved
    const seed = createInitialStoreState();
    return {
      activePersonaId: parsed.activePersonaId in seed.personas ? parsed.activePersonaId : "diwan",
      activeTab: parsed.activeTab ?? "dashboard",
      personas: {
        diwan: parsed.personas.diwan ?? seed.personas.diwan,
        aarav: parsed.personas.aarav ?? seed.personas.aarav,
        sneha: parsed.personas.sneha ?? seed.personas.sneha,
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
