import { z } from "zod";

export const CareerRecommendationSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  matchPercentage: z.number().min(0).max(100),
  rationale: z.string().min(1),
  whyRecommended: z.string().optional(),
  demandIndex: z.string().min(1),
  salaryBand: z.string().optional(),
  academicPrerequisite: z.string().optional(),
  proofOfWorkBar: z.string().optional(),
  academicAlignment: z.array(z.string()).optional(),
  recommendedStreamOrDegree: z.string().optional(),
  dayInLife: z.string().optional(),
  coreSkillsToLearn: z.array(z.string()).optional(),
  nextMilestone: z.string().min(1),
  branches: z.array(z.string()).min(1),
});

export const DiagnoseResponseSchema = z.object({
  paths: z.array(CareerRecommendationSchema).min(1),
});

export const RoadmapResponseSchema = z.object({
  milestones: z
    .array(
      z.object({
        id: z.string().min(1),
        phase: z.string().min(1),
        title: z.string().min(1),
        description: z.string().min(1),
        targetDeadline: z.string().min(1),
      })
    )
    .min(1),
  curriculum: z
    .array(
      z.object({
        day: z.number().int().min(1).max(7),
        topic: z.string().min(1),
        resourceTitle: z.string().min(1),
        resourceType: z
          .enum(["Docs", "Video", "Interactive", "Practice"])
          .catch("Docs"),
        resourceUrl: z.string().url().optional(),
        drill: z.string().min(1),
      })
    )
    .min(1),
});

export const ProjectBlueprintResponseSchema = z.object({
  project: z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    level: z
      .enum(["Beginner", "Intermediate", "Capstone"])
      .catch("Intermediate"),
    summary: z.string().min(1),
    techStack: z.array(z.string()).min(1),
    repoStructure: z.string().min(1),
    sampleReadme: z.string().min(1),
    goodFirstIssues: z.array(z.string()).min(1),
    showcaseTags: z.array(z.string()).min(1),
  }),
});

export const ResumeScanResponseSchema = z.object({
  atsScore: z.number().min(0).max(100),
  summary: z.string().min(1),
  missingKeywords: z.array(z.string()),
  xyzRewrites: z.array(
    z.object({
      original: z.string().min(1),
      improved: z.string().min(1),
    })
  ),
});

export const BulletCoachResponseSchema = z.object({
  score: z.number().min(0).max(100),
  improved: z.string().min(1),
  explanation: z.string().min(1),
});

export const MockInterviewResponseSchema = z.object({
  score: z.number().min(0).max(100),
  clarity: z.number().min(0).max(100).optional(),
  depth: z.number().min(0).max(100).optional(),
  practicality: z.number().min(0).max(100).optional(),
  feedback: z.string().min(1),
  nextTip: z.string().optional(),
  nextQuestion: z.string().default(""),
  finalSummary: z.string().default(""),
});

export const EligibilityResponseSchema = z.object({
  matchScore: z.number().min(0).max(100),
  verdict: z.string().min(1),
  matchedSkills: z.array(z.string()),
  missingGaps: z.array(z.string()),
  actionTips: z.array(z.string()),
});

export const CopilotResponseSchema = z.object({
  reply: z.string().min(1),
});

export const ResourcesResponseSchema = z.object({
  rawText: z.string(),
  groundingLinks: z
    .array(
      z.object({
        title: z.string(),
        uri: z.string(),
      })
    )
    .default([]),
  fetchedAt: z.string(),
});
