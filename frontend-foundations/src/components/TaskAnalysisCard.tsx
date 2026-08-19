type TaskAnalysis = {
  task: string;
  category: string;
  priority: "low" | "medium" | "high";
  estimatedMinutes: number;
  deadline: string | null;
};

type TaskAnalysisCardProps = {
  result: TaskAnalysis;
};

export default function TaskAnalysisCard({
  result,
}: TaskAnalysisCardProps) {
  return (
    <div className="tool-transition rounded-xl border bg-white p-5 shadow-sm">
      <div className="mb-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">
            Task Analysis
          </h3>

          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
            Completed
          </span>
        </div>

        <p className="mt-2 text-sm text-gray-500">
          {result.task}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-500">
            Category
          </p>

          <p className="mt-1 font-medium">
            {result.category}
          </p>
        </div>

        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-500">
            Priority
          </p>

          <p className="mt-1 font-medium capitalize">
            {result.priority}
          </p>
        </div>

        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-500">
            Estimated Time
          </p>

          <p className="mt-1 font-medium">
            {result.estimatedMinutes} minutes
          </p>
        </div>

        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-xs text-gray-500">
            Deadline
          </p>

          <p className="mt-1 font-medium">
            {result.deadline ?? "No deadline"}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
        ✓ Study task analyzed successfully
      </div>
    </div>
  );
}