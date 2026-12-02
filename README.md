# CareerOS — The Autonomous AI Career Companion

Built for **PromptWars x InTheLoop**, **CareerOS** transforms a student's journey from career confusion into industry readiness—guiding learners from Class 10 stream selection through college projects, hackathons, internships, and full-time placements.

## Key Features (8 Core Building Blocks)

1. **Discover Your Career (Stream & Career Diagnosis)**
   - Interactive 6-question diagnostic assessing aptitudes, subject affinities, creation style, and risk appetite.
   - Recommends 3 tailored career paths with match percentages, personalized rationales, 2026–2030 industry demand indicators, and immediate next milestones.
2. **Build Your Career Roadmap (Milestone Engine)**
   - Dynamic 4-phase progression (`Foundations` → `Intermediate Mastery` → `Portfolio & Hackathons` → `Industry Placements`).
   - Interactive status cycling (`Not Started` → `In Progress` → `Completed`) and track branching (e.g., Frontend & AI UX vs. Backend & Distributed APIs).
3. **Learn & Upskill (Skill-Gap & Daily Action)**
   - Visual Skill Gap Matrix comparing current readiness against industry benchmarks.
   - 7-Day Micro-Curriculum with free curated resources, practice drills, and an interactive Daily Skill Check.
4. **Build & Showcase (Portfolio & Project Architect)**
   - Tailored Beginner, Intermediate, and Capstone project blueprints with custom Gemini blueprint generation.
   - Includes recommended tech stacks, GitHub directory structures, copyable `README.md` templates, and Good First Issues.
5. **Discover Opportunities (Hackathons & Internships Radar)**
   - Live filterable feed of Hackathons, Buildathons, Open Source fellowships, and Internships with urgency countdowns and eligibility match scores.
6. **Build Your Professional Identity (Readiness Hub)**
   - **AI Resume & LinkedIn Scanner**: Computes ATS readiness score, flags missing keywords, and rewrites bullets using the Google XYZ formula (`Accomplished [X], as measured by [Y], by doing [Z]`).
   - **3-Turn Flash Mock Interviewer**: Real-time technical and behavioral interview turns with per-turn scoring and debrief feedback.
7. **Internships & Jobs (Placement Tracker)**
   - 4-column Kanban board (`Saved`, `Applied`, `Interviewing`, `Offers`) synced with Opportunities.
   - **Role Eligibility Analyzer**: Benchmarks any pasted job description against your skill profile with pre-apply action tips.
8. **Nexus — Autonomous AI Career Agent**
   - Context-aware floating drawer and full-screen Copilot workspace featuring proactive weekly action plans and interactive mentorship chat.

##Ready Demo Personas

CareerOS launches immediately in Guest mode with `localStorage` persistence and an instant header Persona Switcher:
- **Diwan (1st Year B.Tech CSE)**: Transitioning from fundamentals into full-stack AI apps and hackathons.
- **Aarav (Class 10 Graduate)**: Navigating MPC vs. MEC stream decisions with an open diagnostic quiz.
- **Sneha (Final Year B.Tech)**: Polishing ATS resume bullets, practicing mock interviews, and tracking offers.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Backend Proxy**: Node.js + Express (`server.ts`)
- **AI Engine**: `@google/genai` (`gemini-4-hydrogen` with automatic `gemini-3.1-flash-lite` fallback and deterministic offline heuristics when unconfigured)
- **Testing**: Node.js built-in test runner (`node:test` + `tsx`)

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and set your Gemini API key:
   ```bash
   cp .env.example .env
   # Set GEMINI_API_KEY="your_api_key_here"
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   The app and Express API server run on `http://localhost:3000`.

4. **Run tests & production build**
   ```bash
   npx tsx --test src/state/careerLogic.test.ts
   npm run lint
   npm run build
   NODE_ENV=production npm start
   ```
