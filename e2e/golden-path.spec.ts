/**
 * End-to-End Golden Path Specification for CareerOS
 * Covers: Landing -> Diagnostic -> Roadmap -> Opportunities -> Dashboard Checklist -> Identity XYZ Coach -> Nexus Drawer -> /p/diwan -> Workspace Reset
 * Run in Playwright runner against http://localhost:3000 (verified via playwright-cli in sandbox).
 */
export const GOLDEN_PATH_SCENARIO = {
  baseUrl: "http://localhost:3000",
  routes: [
    "/",
    "/dashboard",
    "/streams",
    "/roadmap",
    "/projects",
    "/opportunities",
    "/identity",
    "/copilot",
    "/p/diwan",
    "/privacy",
  ],
  viewports: [
    { name: "mobile", width: 360, height: 800 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "laptop", width: 1024, height: 768 },
    { name: "desktop", width: 1440, height: 900 },
  ],
  steps: [
    "Open landing page at / and verify single h1 and Start free diagnostic CTA",
    "Navigate to /dashboard, open 6-question diagnostic, answer all 6, and generate recommendations",
    "Navigate to /roadmap, cycle first milestone status, verify persistence across reload",
    "Navigate to /opportunities, filter and add first opportunity to My Action Plan",
    "Navigate to /dashboard and toggle first weekly checklist task verifying Readiness % update",
    "Navigate to /identity and run Single-Bullet Google XYZ Impact Coach",
    "Open Ask Nexus quick-mentor drawer, submit a question, and verify response + Escape close",
    "Visit /p/diwan public portfolio share view and copy profile URL",
    "Click Reset workspace, verify Cancel closes safely without clearing, then confirm Delete everything and verify Workspace reset toast",
  ],
} as const;
