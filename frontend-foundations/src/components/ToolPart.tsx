"use client";

import TaskAnalysisCard from "./TaskAnalysisCard";

type ToolPartProps = {
  part: {
    type: string;
    state?: string;
    input?: {
      task?: string;
      deadline?: string;
    };
    output?: {
      task: string;
      category: string;
      priority: "low" | "medium" | "high";
      estimatedMinutes: number;
      deadline: string | null;
    };
    errorText?: string;
  };
};

export default function ToolPart({ part }: ToolPartProps) {
  /*
   * INPUT STREAMING
   */
  if (part.state === "input-streaming") {
    return (
      <div className="tool-transition rounded-xl border border-dashed border-blue-300 bg-blue-50 p-4">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 animate-pulse rounded-full bg-blue-500" />

          <div>
            <p className="font-medium text-blue-900">
              Analyzing study task...
            </p>

            <p className="mt-1 text-sm text-blue-700">
              Preparing the tool input.
            </p>
          </div>
        </div>
      </div>
    );
  }

  /*
   * INPUT AVAILABLE
   */
  if (part.state === "input-available") {
    return (
      <div className="tool-transition rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4">
        <p className="font-medium text-gray-900">
          Tool input ready
        </p>

        <div className="mt-3 space-y-2 rounded-lg bg-white p-3">
          <div>
            <p className="text-xs text-gray-500">
              Task
            </p>

            <p className="text-sm font-medium">
              {part.input?.task || "No task provided"}
            </p>
          </div>

          {part.input?.deadline && (
            <div>
              <p className="text-xs text-gray-500">
                Deadline
              </p>

              <p className="text-sm font-medium">
                {part.input.deadline}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  /*
   * OUTPUT AVAILABLE
   */
  if (part.state === "output-available") {
    if (!part.output) {
      return null;
    }

    return <TaskAnalysisCard result={part.output} />;
  }

  /*
   * OUTPUT ERROR
   */
  if (part.state === "output-error") {
    return (
      <div className="tool-transition rounded-xl border border-red-300 bg-red-50 p-4">
        <div className="flex gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
            !
          </div>

          <div>
            <h3 className="font-semibold text-red-800">
              Analysis failed
            </h3>

            <p className="mt-1 text-sm text-red-700">
              We couldn't analyze this study task.
              Please try again.
            </p>

            {part.errorText && (
              <p className="mt-2 text-xs text-red-600">
                {part.errorText}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}