import { PersonaProfile } from "../../types/career";
import { DIWAN_PERSONA } from "./diwan";
import { AARAV_PERSONA } from "./aarav";
import { SNEHA_PERSONA } from "./sneha";

export { DIWAN_PERSONA } from "./diwan";
export { AARAV_PERSONA } from "./aarav";
export { SNEHA_PERSONA } from "./sneha";

export const PERSONA_SEED_DATA: Record<
  "diwan" | "aarav" | "sneha",
  PersonaProfile
> = {
  diwan: DIWAN_PERSONA,
  aarav: AARAV_PERSONA,
  sneha: SNEHA_PERSONA,
};
