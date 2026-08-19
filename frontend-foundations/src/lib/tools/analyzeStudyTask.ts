import { z } from "zod";
import { tool } from "ai";

export const analyzeStudyTask = tool({
  description:
    "Analyzes a student's study task and provides a category, priority, estimated study time, and deadline.",

  inputSchema: z.object({
    task: z
      .string()
      .min(1)
      .describe("The study task the student wants to analyze."),

    deadline: z
      .string()
      .optional()
      .describe("Optional deadline for completing the study task."),
  }),

  execute: async ({ task, deadline }) => {
    if (task.toLowerCase().includes("force error")) {
      throw new Error("Unable to analyze this study task.");
    }

    const lowerTask = task.toLowerCase();

    let category = "General";
    let priority: "low" | "medium" | "high" = "medium";
    let estimatedMinutes = 60;

    if (
      lowerTask.includes("exam") ||
      lowerTask.includes("test") ||
      lowerTask.includes("study")
    ) {
      category = "Academic";
      priority = "high";
      estimatedMinutes = 120;
    } else if (
      lowerTask.includes("assignment") ||
      lowerTask.includes("project") ||
      lowerTask.includes("code")
    ) {
      category = "Project";
      priority = "high";
      estimatedMinutes = 90;
    } else if (
      lowerTask.includes("read") ||
      lowerTask.includes("notes")
    ) {
      category = "Revision";
      priority = "medium";
      estimatedMinutes = 60;
    }

    return {
      task,
      category,
      priority,
      estimatedMinutes,
      deadline: deadline ?? null,
    };
  },
});