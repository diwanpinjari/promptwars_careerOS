import { describe, expect, it } from "vitest";
import {
  clearStoreState,
  createInitialStoreState,
  LEGACY_STORAGE_KEY_V2,
  loadStoreState,
  saveStoreState,
  STORAGE_KEY_V3,
} from "./storage";
import { PERSONA_SEED_DATA } from "../state/personas";

describe("localStorage Zod validation & v2 -> v3 migration", () => {
  it("loads default seed state when localStorage is empty", () => {
    const state = loadStoreState();
    expect(state.schemaVersion).toBe(3);
    expect(state.activePersonaId).toBe("diwan");
    expect(state.personas.diwan.name).toContain("Diwan");
  });

  it("transparently migrates careeros_app_state_v2 payloads to careeros_app_state_v3", () => {
    const legacyPayload = {
      activePersonaId: "diwan",
      activeTab: "roadmap",
      personas: {
        diwan: {
          ...PERSONA_SEED_DATA.diwan,
          headline: "Preserved Legacy Headline",
        },
        aarav: PERSONA_SEED_DATA.aarav,
        sneha: PERSONA_SEED_DATA.sneha,
      },
    };
    window.localStorage.setItem(
      LEGACY_STORAGE_KEY_V2,
      JSON.stringify(legacyPayload)
    );

    const loaded = loadStoreState();
    expect(loaded.schemaVersion).toBe(3);
    expect(loaded.activeTab).toBe("roadmap");
    expect(loaded.personas.diwan.headline).toBe("Preserved Legacy Headline");

    // Migrated payload is persisted to v3 key
    const savedV3 = window.localStorage.getItem(STORAGE_KEY_V3);
    expect(savedV3).toBeTruthy();
    expect(JSON.parse(savedV3!).schemaVersion).toBe(3);
  });

  it("recovers safely without crashing when localStorage contains corrupt JSON or invalid shapes", () => {
    window.localStorage.setItem(STORAGE_KEY_V3, "{not-valid-json");
    window.localStorage.setItem(
      LEGACY_STORAGE_KEY_V2,
      JSON.stringify({ activePersonaId: "unknown-id", personas: {} })
    );

    const recovered = loadStoreState();
    expect(recovered.schemaVersion).toBe(3);
    expect(recovered.activePersonaId).toBe("diwan");
    expect(recovered.personas.diwan.milestones.length).toBeGreaterThan(0);
  });

  it("clears both v2 and v3 storage keys on clearStoreState", () => {
    const state = createInitialStoreState();
    saveStoreState(state);
    expect(window.localStorage.getItem(STORAGE_KEY_V3)).not.toBeNull();
    expect(window.localStorage.getItem(LEGACY_STORAGE_KEY_V2)).not.toBeNull();

    const reset = clearStoreState();
    expect(window.localStorage.getItem(STORAGE_KEY_V3)).toBeNull();
    expect(window.localStorage.getItem(LEGACY_STORAGE_KEY_V2)).toBeNull();
    expect(reset.activePersonaId).toBe("diwan");
  });
});
