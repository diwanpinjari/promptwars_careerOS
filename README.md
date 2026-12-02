# CareerOS — The Autonomous AI Career Companion

Built for **PromptWars x InTheLoop**, **CareerOS** transforms a student's journey from career confusion into industry readiness—guiding learners from Class 10 stream selection through college projects, hackathons, internships, and full-time placements.

## Key Features (10 Core Building Blocks)

1. **Discover Your Career (Stream & Career Diagnosis)**
   - Interactive 6-question diagnostic assessing aptitudes, subject affinities, creation style, and risk appetite.
   - Recommends 3 tailored career paths with match percentages, personalized rationales, 2026–2030 industry demand indicators, and immediate next milestones.
2. **Class 10 / 12 Stream, College Branch & Exam Explorer**
   - Detailed comparison of post-10th streams (MPC, MEC, BiPC, HEC/CEC + Design, Polytechnic Diploma) and college degrees (B.Tech CSE, AI & Data Science, ECE, B.Des HCI).
   - Side-by-side comparative matrices covering entrance exams (JEE, BITSAT, CUET, UCEED, GATE), duration, rigour, and backup switch flexibility, with 1-click pinning to your roadmap.
3. **Peer & Alumni Career Path Benchmarks**
   - Real-world student progression timelines across school, early college, and final-year stages.
   - One-click **"Adopt Checkpoint to Roadmap"** to pull verified milestone actions directly into your active progression.
4. **Build Your Career Roadmap (Milestone Engine)**
   - Dynamic 4-phase progression (`Foundations` → `Intermediate Mastery` → `Portfolio & Hackathons` → `Industry Placements`).
   - Interactive status cycling (`Not Started` → `In Progress` → `Completed`) and track branching (e.g., Frontend & AI UX vs. Backend & Distributed APIs).
5. **Learning Streak, Weekly Time-Blocker & `.ics` Calendar Export**
   - Daily study streak tracker and editable Mon–Sun time-blocker auto-balanced to your weekly hours budget.
   - One-click RFC 5545 `.ics` calendar export importing weekly study sessions and urgent opportunity deadlines directly into Google Calendar, Apple Calendar, or Outlook.
6. **Practice Arena (Interactive Skill Drills)**
   - Multi-topic scenario drills spanning DSA & Logic, Web & APIs, System Design, AI & Data, and Product & SQL.
   - Optional 45-second timed mode with immediate explanations; completed drills automatically boost matching metrics in your Skill Gap Matrix.
7. **Real-Time Courses, Certifications & Live Resource Finder**
   - Direct integration of verified courses and official certifications (Coursera, DeepLearning.AI, Harvard CS50, AWS Skill Builder, Google Cloud Skills Boost, freeCodeCamp, NPTEL/SWAYAM).
   - Real-time search powered by Google Search grounding (`/api/gemini/resources`) with 1-click **"Add to Weekly Plan"**.
8. **Build & Showcase (Portfolio & Project Architect)**
   - Tailored Beginner, Intermediate, and Capstone project blueprints with custom Gemini blueprint generation.
   - Includes recommended tech stacks, GitHub directory structures, copyable `README.md` templates, and Good First Issues.
9. **Discover Opportunities (Hackathons & Internships Radar)**
   - Live filterable feed of Hackathons, Buildathons, Open Source fellowships, and Internships with urgency countdowns and eligibility match scores.
10. **Build Your Professional Identity & Placement Readiness**
    - **AI Resume & LinkedIn Scanner**: Computes ATS readiness score, flags missing keywords, and rewrites bullets using the Google XYZ formula (`Accomplished [X], as measured by [Y], by doing [Z]`).
    - **3-Turn Flash Mock Interviewer**: Real-time technical and behavioral interview turns with rubric scoring and debrief feedback.
    - **Placement Tracker & JD Eligibility Analyzer**: 4-column Kanban board synchronized with Opportunity radar and resume coaching.
11. **Nexus — Autonomous AI Career Agent**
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
