import {
  convertToModelMessages,
  stepCountIs,
  streamText,
  UIMessage,
} from "ai";
import { google } from "@ai-sdk/google";
import { analyzeStudyTask } from "@/lib/tools/analyzeStudyTask";

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
      model: google("gemini-3.5-flash-lite"),

      system: `
You are an AI study assistant inside a Student Planner.

Your job is to help students organize and understand their study tasks.

IMPORTANT:
- When the user asks you to analyze a study task, ALWAYS use the analyzeStudyTask tool.
- After the tool finishes, ALWAYS provide a short natural-language response explaining the result.
- Do not wait for the user to say "reply".
- If the tool returns an error, explain that the analysis failed and suggest trying again.
`,

      messages: await convertToModelMessages(messages),

      tools: {
        analyzeStudyTask,
      },

      // Allows Gemini to call the tool AND then respond
      // using the tool result.
      stopWhen: stepCountIs(2),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);

    return new Response(
      JSON.stringify({
        error: "Unable to process the chat request.",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}