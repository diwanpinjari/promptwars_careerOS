import { NextFunction, Request, Response } from "express";
import { z } from "zod";

export const DiagnoseBodySchema = z.object({
  stage: z.string().trim().min(1).max(200),
  answers: z
    .record(z.string().max(80), z.string().max(500))
    .refine((rec) => Object.keys(rec).length <= 20, {
      message: "Too many diagnostic answers provided",
    }),
  sliders: z
    .object({
      coding: z.number().min(0).max(100),
      building: z.number().min(0).max(100),
      communication: z.number().min(0).max(100),
      weeklyHours: z.number().min(1).max(60),
    })
    .optional(),
});

export const RoadmapBodySchema = z.object({
  careerTitle: z.string().trim().min(1).max(200),
  stage: z.string().trim().min(1).max(200),
  branch: z.string().trim().min(1).max(200),
});

export const ProjectsBodySchema = z.object({
  careerTitle: z.string().trim().min(1).max(200),
  customInterest: z.string().max(400).optional(),
  level: z.string().max(60).optional(),
});

export const ResumeScanBodySchema = z.object({
  resumeText: z.string().trim().min(10).max(8000),
  targetRole: z.string().trim().min(1).max(200),
});

export const BulletCoachBodySchema = z.object({
  bullet: z.string().trim().min(4).max(1000),
  targetRole: z.string().trim().min(1).max(200),
});

const HistoryItemSchema = z.object({
  role: z.string().max(40),
  text: z.string().max(4000),
});

export const MockInterviewBodySchema = z.object({
  targetRole: z.string().trim().min(1).max(200),
  stage: z.string().trim().min(1).max(200),
  history: z.array(HistoryItemSchema).max(20),
  userAnswer: z.string().trim().min(1).max(4000),
  turn: z.number().int().min(1).max(10),
});

export const EligibilityBodySchema = z.object({
  jobDescription: z.string().trim().min(10).max(8000),
  studentSkills: z.array(z.string().max(120)).max(50),
  stage: z.string().trim().min(1).max(200),
  targetRole: z.string().trim().min(1).max(200),
});

export const CopilotBodySchema = z.object({
  message: z.string().trim().min(1).max(2000),
  studentContext: z.string().max(8000),
  history: z.array(HistoryItemSchema).max(20),
});

export const ResourcesBodySchema = z.object({
  query: z.string().trim().min(1).max(300),
  careerTitle: z.string().trim().min(1).max(200),
  stage: z.string().trim().min(1).max(200),
  focusType: z.string().max(200).optional(),
});

export function validateBody<T>(schema: z.ZodType<T>) {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid request payload",
        details: parsed.error.issues.map((i) => ({
          path: i.path.join("."),
          message: i.message,
        })),
      });
    }
    req.body = parsed.data;
    next();
  };
}
