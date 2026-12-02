import express, { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import {
  GenerateContentParameters,
  GenerateContentResponse,
  GoogleGenAI,
  ThinkingLevel,
  Type,
} from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = "gemini-4-hydrogen";

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const FALLBACK_MODEL = "gemini-3.1-flash-lite";

async function generateWithRetry(
  ai: GoogleGenAI,
  params: GenerateContentParameters,
  maxRetries = 1
): Promise<GenerateContentResponse> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient =
        msg.includes("503") ||
        msg.includes("429") ||
        msg.includes("RESOURCE_EXHAUSTED") ||
        msg.includes("UNAVAILABLE") ||
        msg.includes("high demand") ||
        msg.includes("ECONNRESET");
      if (!isTransient) {
        throw err;
      }
      if (attempt < maxRetries) {
        await new Promise((resolve) =>
          setTimeout(resolve, 400 * Math.pow(2, attempt))
        );
      }
    }
  }

  // Secondary live Gemini model fallback on persistent 503/429 spikes
  const { thinkingConfig: _ignored, ...restConfig } = params.config ?? {};
  try {
    return await ai.models.generateContent({
      ...params,
      model: FALLBACK_MODEL,
      config: restConfig,
    });
  } catch (fallbackErr) {
    throw fallbackErr ?? lastError;
  }
}

function handleAiError(res: Response, err: unknown) {
  const message = err instanceof Error ? err.message : "Gemini service error";
  return res.status(200).json({ fallback: true, reason: message });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  // 1. Career Diagnostic Route (Block 1)
  app.post("/api/gemini/diagnose", async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      return res.status(200).json({ fallback: true, reason: "GEMINI_API_KEY is not configured" });
    }
    try {
      const { stage, answers, sliders } = req.body as {
        stage: string;
        answers: Record<string, string>;
        sliders?: {
          coding: number;
          building: number;
          communication: number;
          weeklyHours: number;
        };
      };

      const prompt = `Analyze this student's career diagnostic profile and recommend 3 tailored emerging career paths for 2026-2030.
Student Stage: ${stage}
Diagnostic Answers: ${JSON.stringify(answers)}
${sliders ? `Strength & Pace Sliders: Coding ${sliders.coding}%, Building ${sliders.building}%, Communication ${sliders.communication}%, Weekly Study Hours ${sliders.weeklyHours} hrs/week` : ""}

Return strictly 3 career recommendations sorted by highest matchPercentage (85-97). Make rationale and whyRecommended deeply personalized to their stage, answers, and weekly hours; include a realistic 2026-2030 demand index label (e.g. "+38% Demand · 2026–2030"), realistic entry-to-mid salaryBand (e.g. "₹8–20 LPA · $95K–$155K Global"), recommendedStreamOrDegree tailored to their current stage, a 1-sentence dayInLife description, 4-5 coreSkillsToLearn, an immediate concrete nextMilestone suited to their stage, and 2 branch focus options.`;

      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            "You are CareerOS Strategist, an expert career counselor for high school and university students in India and globally.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                matchPercentage: { type: Type.INTEGER },
                rationale: { type: Type.STRING },
                whyRecommended: { type: Type.STRING },
                demandIndex: { type: Type.STRING },
                salaryBand: { type: Type.STRING },
                recommendedStreamOrDegree: { type: Type.STRING },
                dayInLife: { type: Type.STRING },
                coreSkillsToLearn: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                nextMilestone: { type: Type.STRING },
                branches: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: [
                "id",
                "title",
                "matchPercentage",
                "rationale",
                "whyRecommended",
                "demandIndex",
                "salaryBand",
                "recommendedStreamOrDegree",
                "dayInLife",
                "coreSkillsToLearn",
                "nextMilestone",
                "branches",
              ],
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "[]").trim());
      return res.json({ paths: parsed });
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // 2. Dynamic Roadmap & Micro-Curriculum Route (Block 2 & 3)
  app.post("/api/gemini/roadmap", async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      return res.status(200).json({ fallback: true, reason: "GEMINI_API_KEY is not configured" });
    }
    try {
      const { careerTitle, stage, branch } = req.body as {
        careerTitle: string;
        stage: string;
        branch: string;
      };

      const prompt = `Build a 4-phase career roadmap and a 7-day starter micro-curriculum for:
Target Career: ${careerTitle}
Student Stage: ${stage}
Chosen Branch Focus: ${branch}

Phases must follow:
1. Foundations
2. Intermediate Mastery
3. Portfolio & Hackathons
4. Industry Placements

Include 2 concrete milestones per phase (8 total) with targetDeadline (e.g. "Month 2", "Semester 3") and description. Also generate a 7-day micro-curriculum with concrete free resource names and hands-on drills.`;

      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            "You are CareerOS Curriculum Architect. Keep titles concise and actionable.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              milestones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    phase: { type: Type.STRING },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    targetDeadline: { type: Type.STRING },
                  },
                  required: [
                    "id",
                    "phase",
                    "title",
                    "description",
                    "targetDeadline",
                  ],
                },
              },
              curriculum: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.INTEGER },
                    topic: { type: Type.STRING },
                    resourceTitle: { type: Type.STRING },
                    resourceType: { type: Type.STRING },
                    drill: { type: Type.STRING },
                  },
                  required: [
                    "day",
                    "topic",
                    "resourceTitle",
                    "resourceType",
                    "drill",
                  ],
                },
              },
            },
            required: ["milestones", "curriculum"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json(parsed);
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // 3. Tailored Project Blueprint Generator (Block 4)
  app.post("/api/gemini/projects", async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      return res.status(200).json({ fallback: true, reason: "GEMINI_API_KEY is not configured" });
    }
    try {
      const { careerTitle, customInterest, level } = req.body as {
        careerTitle: string;
        customInterest?: string;
        level?: string;
      };

      const prompt = `Generate 1 unique, non-generic portfolio project blueprint for a student pursuing "${careerTitle}"${customInterest ? ` with interest in "${customInterest}"` : ""} at "${level || "Intermediate"}" difficulty.
Include realistic tech stack items, a clean directory tree string for repoStructure, a crisp sample README.md markdown snippet, 2 good first open-source style starter tickets, and 3 showcase tags.`;

      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            "You are CareerOS Principal Architect. Avoid generic clones like weather apps or todo lists.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              level: { type: Type.STRING },
              summary: { type: Type.STRING },
              techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
              repoStructure: { type: Type.STRING },
              sampleReadme: { type: Type.STRING },
              goodFirstIssues: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              showcaseTags: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: [
              "id",
              "title",
              "level",
              "summary",
              "techStack",
              "repoStructure",
              "sampleReadme",
              "goodFirstIssues",
              "showcaseTags",
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json({ project: parsed });
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // 4. AI Resume & LinkedIn Scanner (Block 6)
  app.post("/api/gemini/resume-scan", async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      return res.status(200).json({ fallback: true, reason: "GEMINI_API_KEY is not configured" });
    }
    try {
      const { resumeText, targetRole } = req.body as {
        resumeText: string;
        targetRole: string;
      };

      const prompt = `Audit this student's resume or LinkedIn bullet points for the target role "${targetRole}".
Resume Content:
${resumeText}

Return:
- atsScore (0-100 integer)
- summary (concise 2-sentence critique)
- missingKeywords (4-6 critical ATS keywords missing)
- xyzRewrites (2-3 objects with "original" and "improved" rewritten using Google's XYZ formula: "Accomplished [X], as measured by [Y], by doing [Z]")`;

      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            "You are a senior technical recruiter and ATS calibration specialist.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              atsScore: { type: Type.INTEGER },
              summary: { type: Type.STRING },
              missingKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              xyzRewrites: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING },
                    improved: { type: Type.STRING },
                  },
                  required: ["original", "improved"],
                },
              },
            },
            required: [
              "atsScore",
              "summary",
              "missingKeywords",
              "xyzRewrites",
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json(parsed);
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // 5. Interactive 3-Turn Mock Interviewer (Block 6)
  app.post(
    "/api/gemini/mock-interview",
    async (req: Request, res: Response) => {
      const ai = getAiClient();
      if (!ai) {
        return res
          .status(200)
          .json({ fallback: true, reason: "GEMINI_API_KEY is not configured" });
      }
      try {
        const { targetRole, stage, history, userAnswer, turn } = req.body as {
          targetRole: string;
          stage: string;
          history: Array<{ role: string; text: string }>;
          userAnswer: string;
          turn: number;
        };

        const prompt = `Conduct turn ${turn} of a 3-turn technical & behavioral flash interview for a "${stage}" candidate targeting "${targetRole}".
Conversation so far: ${JSON.stringify(history)}
Candidate's latest answer: "${userAnswer}"

Evaluate their latest answer with:
- score (0-100 overall)
- clarity (0-100)
- depth (0-100)
- practicality (0-100)
- feedback (crisp constructive critique)
- nextTip (1 concrete actionable tip for next time)
If turn < 3 ask the next sharp interview question. If turn >= 3, set nextQuestion to "" and provide a finalSummary.`;

        const response = await generateWithRetry(ai, {
          model: MODEL_NAME,
          contents: prompt,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            systemInstruction:
              "You are a realistic, encouraging engineering interviewer. Keep feedback concrete and actionable.",
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.INTEGER },
                clarity: { type: Type.INTEGER },
                depth: { type: Type.INTEGER },
                practicality: { type: Type.INTEGER },
                feedback: { type: Type.STRING },
                nextTip: { type: Type.STRING },
                nextQuestion: { type: Type.STRING },
                finalSummary: { type: Type.STRING },
              },
              required: [
                "score",
                "clarity",
                "depth",
                "practicality",
                "feedback",
                "nextTip",
                "nextQuestion",
                "finalSummary",
              ],
            },
          },
        });

        const parsed = JSON.parse((response.text ?? "{}").trim());
        return res.json(parsed);
      } catch (err) {
        return handleAiError(res, err);
      }
    }
  );

  // 5b. Single-Bullet Google XYZ Resume Coach
  app.post("/api/gemini/bullet-coach", async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      return res.status(200).json({ fallback: true, reason: "GEMINI_API_KEY is not configured" });
    }
    try {
      const { bullet, targetRole } = req.body as {
        bullet: string;
        targetRole: string;
      };

      const prompt = `Score and rewrite this single resume bullet point for "${targetRole}" using the Google XYZ formula ("Accomplished [X], as measured by [Y], by doing [Z]").
Original bullet: "${bullet}"

Return score (0-100 integer), improved (single crisp XYZ sentence), and explanation (1-2 plain-English sentences on why the rewrite works better).`;

      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            "You are a concise, practical career resume coach.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER },
              improved: { type: Type.STRING },
              explanation: { type: Type.STRING },
            },
            required: ["score", "improved", "explanation"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json(parsed);
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // 6. Role Eligibility Analyzer (Block 7)
  app.post("/api/gemini/eligibility", async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      return res.status(200).json({ fallback: true, reason: "GEMINI_API_KEY is not configured" });
    }
    try {
      const { jobDescription, studentSkills, stage, targetRole } = req.body as {
        jobDescription: string;
        studentSkills: string[];
        stage: string;
        targetRole: string;
      };

      const prompt = `Compare this Job Description against the student's profile.
Student Stage: ${stage}
Target Role: ${targetRole}
Current Skills: ${studentSkills.join(", ")}
Job Description:
${jobDescription}

Return matchScore (0-100), verdict ("Strong Fit" | "Stretch Role" | "Bridge Gaps First"), matchedSkills, missingGaps, and 3 concrete actionTips to bridge gaps before applying.`;

      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            "You are a placement eligibility advisor helping students apply strategically.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matchScore: { type: Type.INTEGER },
              verdict: { type: Type.STRING },
              matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              missingGaps: { type: Type.ARRAY, items: { type: Type.STRING } },
              actionTips: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: [
              "matchScore",
              "verdict",
              "matchedSkills",
              "missingGaps",
              "actionTips",
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json(parsed);
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // 7. Nexus Autonomous Career Agent Chat (Block 8)
  app.post("/api/gemini/copilot", async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      return res.status(200).json({ fallback: true, reason: "GEMINI_API_KEY is not configured" });
    }
    try {
      const { message, studentContext, history } = req.body as {
        message: string;
        studentContext: string;
        history: Array<{ role: string; text: string }>;
      };

      const systemInstruction = `You are Nexus, the autonomous AI career companion inside CareerOS.
You have live context on this student:
${studentContext}

Give sharp, practical, concise, encouraging advice tailored to their exact stage, milestones, and upcoming deadlines. Avoid fluff and avoid markdown # headings. Use short bold subheads or bullet points when helpful.`;

      const sanitized = (history || [])
        .slice(-8)
        .filter((m, idx, arr) => {
          // Drop duplicate trailing user turn if client passed it
          if (
            idx === arr.length - 1 &&
            m.role === "user" &&
            m.text.trim() === message.trim()
          ) {
            return false;
          }
          return true;
        })
        .map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.text }],
        }));

      // Gemini requires conversation contents to begin with a user turn
      while (sanitized.length > 0 && sanitized[0].role === "model") {
        sanitized.shift();
      }

      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: [
          ...sanitized,
          { role: "user", parts: [{ text: message }] },
        ],
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction,
        },
      });

      return res.json({ reply: response.text ?? "" });
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // 8. Real-Time Course, Certification & Resource Finder (Google Search Grounding)
  app.post("/api/gemini/resources", async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      return res
        .status(200)
        .json({ fallback: true, reason: "GEMINI_API_KEY is not configured" });
    }
    try {
      const { query, careerTitle, stage, focusType } = req.body as {
        query: string;
        careerTitle: string;
        stage: string;
        focusType?: string;
      };

      const prompt = `Search the live web and recommend 4 real, currently active courses, certifications, official docs, or exam prep portals for this student:
Topic / Skill: ${query}
Student Stage: ${stage}
Target Career: ${careerTitle}
Focus Area: ${focusType || "Courses, Certifications & Hands-on Guides"}

Rules:
- Only cite real, currently available courses, official certifications, or official portals (e.g., Coursera, edX/CS50, DeepLearning.AI, AWS Skill Builder, Google Cloud Skills Boost, freeCodeCamp, roadmap.sh, NPTEL/SWAYAM, MDN, NTA/IIT official portals, MIT OCW, Stanford Online).
- Include accurate real URLs from your web search results.
- Return ONLY a JSON object (wrapped in \`\`\`json ... \`\`\`) with shape:
{
  "resources": [
    {
      "id": "res-1",
      "title": "...",
      "provider": "...",
      "type": "Course" | "Certification" | "Official Docs" | "Exam Portal" | "Practice",
      "cost": "Free" | "Free Audit / Paid Cert" | "Paid",
      "duration": "e.g. 6 hrs or 4 weeks",
      "url": "https://...",
      "whyItFits": "1 concise sentence tailored to ${stage} targeting ${careerTitle}"
    }
  ]
}`;

      const response = await generateWithRetry(ai, {
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          tools: [{ googleSearch: {} }],
          systemInstruction:
            "You are CareerOS Live Resource Curator. Use Google Search grounding to verify real active courses, certifications, and official links. Output clean JSON inside a json code block.",
        },
      });

      const chunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const groundingLinks = chunks
        .map((c) => ({
          title: c.web?.title || "Verified Source",
          uri: c.web?.uri || "",
        }))
        .filter((l) => Boolean(l.uri));

      return res.json({
        rawText: response.text ?? "",
        groundingLinks,
        fetchedAt: new Date().toISOString(),
        source: "gemini-live-search",
      });
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // Vite dev middleware vs static production serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CareerOS server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
