# CareerOS — Autonomous AI Career Companion for Students

[![Built for Google AI Studio Hackathon](https://img.shields.io/badge/Built%20for-AI%20Hackathon%202026-4f46e5?style=flat-square)](https://careeros-1329.ai.studio)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=flat-square)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=flat-square)](#license)

CareerOS helps students from Class 10 through early placements turn academic ambiguity into structured career plans, proof-of-work portfolios, and measurable readiness—without sacrificing ongoing semester coursework.

---

## Problem & Solution

**The Problem:** Indian school and engineering students face fragmented career advice, generic "learn everything" roadmaps, opaque internship bars, and resume feedback devoid of quantified outcomes—often discovering skill or prerequisite gaps too late in final year.

**The Solution:** CareerOS brings 7 integrated workflows into one fast, dark-themed workspace backed by a secure Express + Gemini proxy and deterministic offline/quota fallbacks:

1. **Dashboard & Ongoing Academic Tracker (`/dashboard`)** — Calibrated Next Best Move engine, active semester/term coursework checklist, weekly study allocation bar, 6-step Career Diagnostic, top-3 path comparison table, and live weekly pace simulator.
2. **Streams & Benchmarks (`/streams`)** — Filterable catalog comparing Class 10–12 streams (MPC, MEC, BiPC), B.Tech/BCA degrees, national exams, and clearly labeled **illustrative** peer journeys.
3. **Roadmap, Study Planner & Practice Arena (`/roadmap`)** — 4-phase interactive milestones, Skill Gap Matrix vs. hiring benchmarks, 7-day micro-curriculum with verified documentation links, Mon–Sun `.ics` calendar exporter, timed drills, and live Google Search-grounded resource discovery.
4. **Projects & Showcase (`/projects`)** — Role-tailored portfolio project blueprints, directory trees, copyable `README.md` templates, and 4-step GitHub ship checklists.
5. **Opportunities Radar (`/opportunities`)** — Hackathons, buildathons, open-source programs, and internships with deadline urgency indicators and skill-gap matching.
6. **Identity, Resume & Interviews (`/identity`)** — Single-bullet Google XYZ coach, full resume ATS scanner, 3-turn rubric mock interviewer, Kanban application tracker, and JD eligibility analyzer.
7. **Nexus AI Copilot (`/copilot`) & Public Portfolio (`/p/:slug`)** — Context-aware career mentor thread and shareable proof-of-work student showcase.

---

## Architecture

```
+----------------------------+        HTTPS / JSON        +-------------------------------+
|  React 19 + Vite SPA       | -------------------------> |  Express 4 Server (:3000)     |
|  - React Router v7         |                            |  - Helmet CSP & Security      |
|  - Route Code Splitting    | <------------------------- |  - CORS + 20rpm Rate Limit    |
|  - Zod Storage Migration   |   Validated JSON + Status  |  - Zod Request Validation     |
|  - Deterministic Fallbacks |                            |  - Gzip Compression & Cache   |
+----------------------------+                            +---------------+---------------+
                                                                          |
                                                                          | @google/genai (Server-Only Key)
                                                                          v
                                                          +-------------------------------+
                                                          |  Google Gemini API            |
                                                          |  - 9 Endpoints (/api/gemini/*)|
                                                          |  - Search Grounding (resources)|
                                                          +-------------------------------+
```

---

## Folder Structure

```text
├── public/                 # Static assets (WebP avatars, og-image.png, robots.txt, sitemap.xml, security.txt)
├── src/
│   ├── components/         # Shared UI primitives (ui/*), NexusDrawer, CustomProfileModal, JourneyBar
│   ├── config/             # Centralized scoring weights, match thresholds, routes, and SEO metadata
│   ├── features/           # Lazy-loaded route modules (landing, dashboard, streams, roadmap, projects, opportunities, identity, copilot, portfolio, privacy, notfound)
│   ├── lib/                # Resilient AI client (ai.ts), Zod schemas (aiSchemas.ts), versioned storage (storage.ts), meta helper
│   ├── services/           # Backward-compatible facade re-exporting src/lib/ai.ts
│   ├── state/              # Pure domain scoring/matching logic (careerLogic.ts), curated datasets, demo personas
│   └── types/              # Shared TypeScript domain contracts
├── scripts/                # Build budget verification script
├── e2e/                    # Playwright end-to-end golden path spec
├── server.ts               # Express API proxy, Zod guards, rate limiting, Helmet CSP, Vite/static serving
└── index.html              # Pre-mount skeleton, optimized fonts, OpenGraph & JSON-LD structured data
```

---

## Setup & Environment Variables

### Prerequisites
- Node.js 20+
- `npm`

### Local Development

```bash
npm install
cp .env.example .env
# Add your server-side GEMINI_API_KEY inside .env
npm run dev
```

Open `http://localhost:3000`.

### Environment Variables

| Variable | Scope | Description |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Server-only (`server.ts`) | Google Gemini API key. Never exposed to the browser bundle. |
| `PORT` | Server | HTTP port (defaults to `3000`). |
| `NODE_ENV` | Server | Set to `production` to serve compressed assets from `dist/`. |

---

## How Readiness & Match Scoring Work

All scoring weights live centrally in `src/config/careerConfig.ts` and are executed by pure functions in `src/state/careerLogic.ts`:

- **Career Readiness Score (`0–100`)** blends:
  - 4-Phase Milestones (`30` pts max; `0.45x` credit for `In Progress`)
  - Skill Gap Matrix Progress vs. Benchmark (`29` pts max)
  - 7-Day Micro-Curriculum Completion (`6` pts max)
  - Active Portfolio Projects Started (`6` pts max) + Ship Checklist verification (`5` pts max)
  - Weekly Action Checklist (`4` pts max)
  - ATS Resume Scan Score (`14` pts max)
  - Daily Skill Check (`5` pts correct / `2` pts attempted)
- **Opportunity Fit (`45–98%`)** blends curated role relevance (`55%`) with live overlap against your Skill Matrix (`45%`, skills `>= 55%` counted as strong matches).

---

## Verification & Test Commands

```bash
npm run typecheck      # Strict TypeScript compilation check (tsc --noEmit)
npm run lint:eslint    # ESLint validation across src/ and server.ts
npm run format:check   # Prettier formatting check
npm run test           # Vitest unit & React Testing Library + MSW integration suite
npm run test:node      # Fast node:test pure logic suite via tsx
npm run build          # Production Vite build with route-level code splitting
npm run check:bundle   # Verifies initial gzipped JS budget (< 200 KB)
```

---

## Demo & Visual Walkthrough

- **Live Deployment:** `https://careeros-1329.ai.studio`
- **Demo Video Link:** _Add your recorded 2-minute walkthrough link prior to submission._
- **Verified Viewports:** Audited at `360px` (mobile), `768px` (tablet), `1024px` (laptop), and `1440px` (desktop).

---

## Roadmap

- Optional cloud sync (export/import encrypted workspace JSON or optional Firebase sign-in)
- Live college academic calendar template presets (AICTE / CBSE exam dates)
- Multi-turn mock interview audio practice & transcript export

---

## License

Released under the [MIT License](https://opensource.org/licenses/MIT).
