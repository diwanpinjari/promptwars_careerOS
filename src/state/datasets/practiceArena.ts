import {
  PracticeQuestion,
  PracticeTopic,
  SkillMetric,
} from "../../types/career";

export const PRACTICE_ARENA_BANK: PracticeQuestion[] = [
  {
    id: "pa-dsa-1",
    topic: "DSA & Logic",
    difficulty: "Foundations",
    prompt:
      "You need to check in O(n) time whether any two integers in an unsorted array sum to a target K. Which structure works best?",
    options: [
      "Nested for-loops checking every pair",
      "A Hash Set storing previously seen complements (K - num)",
      "Recursive depth-first search on indices",
      "A FIFO queue storing all negative numbers",
    ],
    correctIndex: 1,
    explanation:
      "A Hash Set supports O(1) average lookup, letting you check (K - num) in a single O(n) pass instead of O(n^2) nested loops.",
    skillBoostTarget: "DSA",
  },
  {
    id: "pa-dsa-2",
    topic: "DSA & Logic",
    difficulty: "Intermediate",
    prompt:
      "When sliding a fixed-size window of length k across an array of n items, what is the optimal time complexity to compute each window's sum?",
    options: [
      "O(n * k) by recomputing the full slice every step",
      "O(n log n) using binary search on each step",
      "O(n) by adding the entering element and subtracting the leaving element",
      "O(k^2) using prefix hashing",
    ],
    correctIndex: 2,
    explanation:
      "Sliding window reuses the previous window sum in O(1) per shift, keeping total runtime linear at O(n).",
    skillBoostTarget: "Problem Solving",
  },
  {
    id: "pa-dsa-3",
    topic: "DSA & Logic",
    difficulty: "Interview",
    prompt:
      "Why is BFS (Breadth-First Search) preferred over DFS when finding the shortest path in an unweighted graph?",
    options: [
      "BFS explores vertices in non-decreasing edge distance from the source",
      "BFS uses zero extra memory regardless of graph branching factor",
      "DFS cannot visit cyclic graphs even with a visited set",
      "BFS sorts edge weights automatically before traversal",
    ],
    correctIndex: 0,
    explanation:
      "Because BFS expands level by level, the very first time it reaches the target node is guaranteed to use the fewest edges.",
    skillBoostTarget: "DSA",
  },
  {
    id: "pa-web-1",
    topic: "Web & APIs",
    difficulty: "Foundations",
    prompt:
      "In a React + Express application, where should a private third-party API key (like GEMINI_API_KEY) be stored and used?",
    options: [
      "In a Vite client file prefixed with VITE_ so React can call the API directly",
      "Committed in .env inside the public GitHub repository",
      "Saved in window.localStorage on first page load",
      "In server-side environment variables accessed only inside Express /api/* routes",
    ],
    correctIndex: 3,
    explanation:
      "Anything bundled into frontend JavaScript or prefixed with VITE_ is visible to anyone inspecting network/source code. Keep private keys strictly on the backend.",
    skillBoostTarget: "Backend",
  },
  {
    id: "pa-web-2",
    topic: "Web & APIs",
    difficulty: "Intermediate",
    prompt:
      "Which HTTP status code and pattern is most appropriate when a client submits invalid JSON fields to a POST endpoint?",
    options: [
      "200 OK with an empty response body",
      "400 Bad Request with a structured JSON error message describing the invalid field",
      "500 Internal Server Error without logging",
      "301 Moved Permanently back to /",
    ],
    correctIndex: 1,
    explanation:
      "400 Bad Request clearly signals a client input validation issue, letting the UI show actionable feedback instead of failing silently.",
    skillBoostTarget: "TypeScript",
  },
  {
    id: "pa-web-3",
    topic: "Web & APIs",
    difficulty: "Interview",
    prompt:
      "Why should an external AI call in a web app include an AbortSignal timeout and deterministic fallback?",
    options: [
      "Because browsers reject every fetch call over 200ms without AbortSignal",
      "To bypass CORS restrictions on third-party APIs",
      "So upstream rate limits (429) or stalled connections never freeze the user's interface",
      "So responses are cached permanently in DNS",
    ],
    correctIndex: 2,
    explanation:
      "Bounded timeouts + graceful fallbacks protect UX under real-world network spikes or API quota limits.",
    skillBoostTarget: "TypeScript",
  },
  {
    id: "pa-sys-1",
    topic: "System Design",
    difficulty: "Foundations",
    prompt:
      "Your study portal API slows down because thousands of students fetch the same static course catalog every minute. What is the first practical fix?",
    options: [
      "Rewrite the frontend CSS framework",
      "Add an in-memory or Redis read-through cache with a short TTL + DB indexing",
      "Move all database rows into client-side cookies",
      "Disable HTTPS encryption to save CPU",
    ],
    correctIndex: 1,
    explanation:
      "Caching frequently read, rarely changing catalog data slashes database read load and improves p95 response latency dramatically.",
    skillBoostTarget: "System Design",
  },
  {
    id: "pa-sys-2",
    topic: "System Design",
    difficulty: "Intermediate",
    prompt:
      "How does rate limiting (e.g., Token Bucket per IP/user) protect a public API or AI endpoint?",
    options: [
      "It compresses JSON payloads by 90%",
      "It automatically translates SQL queries to NoSQL",
      "It caps burst abuse so a single noisy user cannot exhaust backend quota or crash the server",
      "It eliminates the need for authentication",
    ],
    correctIndex: 2,
    explanation:
      "Rate limiting enforces fair usage and protects downstream paid APIs and databases from traffic spikes or abusive scripts.",
    skillBoostTarget: "System Design",
  },
  {
    id: "pa-sys-3",
    topic: "System Design",
    difficulty: "Interview",
    prompt:
      "When designing a job/hackathon application webhook processor that might receive duplicate events, what property should the handler satisfy?",
    options: [
      "Idempotency — storing an event/idempotency key so retries never create duplicate records",
      "Random delay injection on every request",
      "Storing state only in local browser sessionStorage",
      "Accepting unverified GET query parameters",
    ],
    correctIndex: 0,
    explanation:
      "Networks retry failed/timed-out webhooks. Idempotency keys ensure reprocessing the same event produces the exact same safe state.",
    skillBoostTarget: "System Design",
  },
  {
    id: "pa-ai-1",
    topic: "AI & Data",
    difficulty: "Foundations",
    prompt:
      "When building an app that needs reliable JSON arrays from an LLM (e.g., 3 career cards), which technique prevents broken JSON parsing?",
    options: [
      "Ask nicely in ALL CAPS inside the prompt without validation",
      "Enforce structured JSON schema output (`responseSchema` / `responseMimeType: application/json`) + defensive parsing",
      "Increase temperature to 2.0 for creative formatting",
      "Parse the raw markdown with regex only",
    ],
    correctIndex: 1,
    explanation:
      "Schema-constrained decoding guarantees field names and types at generation time, eliminating fragile string splitting.",
    skillBoostTarget: "AI",
  },
  {
    id: "pa-ai-2",
    topic: "AI & Data",
    difficulty: "Intermediate",
    prompt:
      "In Retrieval-Augmented Generation (RAG), why do we chunk documents with slight overlap (e.g., 500 tokens with 80-token overlap)?",
    options: [
      "To double vector storage cost intentionally",
      "Because embedding models only accept even numbers of words",
      "To bypass prompt token counting",
      "So key sentences split across chunk boundaries still retain surrounding context",
    ],
    correctIndex: 3,
    explanation:
      "Overlap prevents losing meaning when an idea spans the end of one chunk and the start of the next.",
    skillBoostTarget: "AI",
  },
  {
    id: "pa-ai-3",
    topic: "AI & Data",
    difficulty: "Interview",
    prompt:
      "How do you evaluate whether a new prompt or model upgrade actually improved your AI career advisor?",
    options: [
      "Test it once manually with a single happy-path input",
      "Check if the response looks longer",
      "Run an automated eval suite over fixed test personas checking schema validity, relevance, and latency",
      "Only monitor CSS render times",
    ],
    correctIndex: 2,
    explanation:
      "Repeatable golden test cases catch silent regressions in accuracy, grounding, and format compliance.",
    skillBoostTarget: "AI",
  },
  {
    id: "pa-sql-1",
    topic: "Product & SQL",
    difficulty: "Foundations",
    prompt:
      "Which SQL clause aggregates rows per career track AFTER filtering out inactive rows?",
    options: [
      "GROUP BY career_track ... WHERE active = true",
      "WHERE active = true ... GROUP BY career_track",
      "ORDER BY career_track HAVING active = true",
      "DISTINCT career_track LIMIT 1",
    ],
    correctIndex: 1,
    explanation:
      "SQL executes WHERE before GROUP BY (filtering rows prior to grouping), whereas HAVING filters aggregated groups.",
    skillBoostTarget: "SQL",
  },
  {
    id: "pa-sql-2",
    topic: "Product & SQL",
    difficulty: "Intermediate",
    prompt:
      "For a student learning app, which metric best proves real user value rather than a vanity metric?",
    options: [
      "Weekly Returning Learners completing >= 2 roadmap milestones or drills",
      "Total cumulative page reloads",
      "Number of CSS gradients used on the landing page",
      "Total lines of un-tested JavaScript written",
    ],
    correctIndex: 0,
    explanation:
      "Retention tied to core value actions (completing milestones/drills) measures genuine impact for both users and recruiters.",
    skillBoostTarget: "Product",
  },
  {
    id: "pa-sql-3",
    topic: "Product & SQL",
    difficulty: "Interview",
    prompt:
      "You have `students(id, stage)` and `applications(id, student_id, status)`. Which join returns ALL students including those with zero applications?",
    options: [
      "INNER JOIN applications ON students.id = applications.student_id",
      "CROSS JOIN applications",
      "LEFT JOIN applications ON students.id = applications.student_id",
      "RIGHT JOIN students ON applications.id = students.id",
    ],
    correctIndex: 2,
    explanation:
      "LEFT JOIN preserves every row from the left table (`students`) even when there is no matching row in `applications`.",
    skillBoostTarget: "SQL",
  },
];

export function filterPracticeQuestions(
  bank: PracticeQuestion[],
  topic: PracticeTopic,
  limit = 5
): PracticeQuestion[] {
  const pool =
    topic === "All Topics" ? bank : bank.filter((q) => q.topic === topic);
  return pool.slice(0, limit);
}

export function scorePracticeSession(
  questions: PracticeQuestion[],
  answers: Record<string, number>
): {
  correctCount: number;
  total: number;
  accuracyPercent: number;
  skillDeltas: Record<string, number>;
} {
  let correctCount = 0;
  const skillDeltas: Record<string, number> = {};

  for (const q of questions) {
    const picked = answers[q.id];
    if (picked === q.correctIndex) {
      correctCount += 1;
      skillDeltas[q.skillBoostTarget] =
        (skillDeltas[q.skillBoostTarget] ?? 0) + 4;
    } else if (typeof picked === "number") {
      skillDeltas[q.skillBoostTarget] =
        (skillDeltas[q.skillBoostTarget] ?? 0) + 1;
    }
  }

  const total = questions.length || 1;
  return {
    correctCount,
    total: questions.length,
    accuracyPercent: Math.round((correctCount / total) * 100),
    skillDeltas,
  };
}

export function applySkillDeltasToMatrix(
  skills: SkillMetric[],
  skillDeltas: Record<string, number>
): SkillMetric[] {
  return skills.map((skill) => {
    const lowerName = skill.name.toLowerCase();
    let boost = 0;
    for (const [target, pts] of Object.entries(skillDeltas)) {
      const token = target.toLowerCase();
      if (
        lowerName.includes(token) ||
        (token === "dsa" &&
          (lowerName.includes("data structures") ||
            lowerName.includes("algorithm"))) ||
        (token === "ai" &&
          (lowerName.includes("ai") ||
            lowerName.includes("llm") ||
            lowerName.includes("python"))) ||
        (token === "backend" &&
          (lowerName.includes("api") ||
            lowerName.includes("backend") ||
            lowerName.includes("express"))) ||
        (token === "product" &&
          (lowerName.includes("communication") ||
            lowerName.includes("product") ||
            lowerName.includes("pitch")))
      ) {
        boost += pts;
      }
    }
    if (boost === 0) return skill;
    return {
      ...skill,
      current: Math.min(100, skill.current + Math.min(10, boost)),
    };
  });
}
