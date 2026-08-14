type HealthData = {
  status: string;
  service: string;
  timestamp: string;
};

async function getHealthData(): Promise<HealthData> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/health`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch health data");
  }

  return response.json();
}

export default async function HealthPage() {
  const health = await getHealthData();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Health Check</h1>

      <div className="mt-6 rounded-lg border border-border p-6">
        <p>
          <strong>Status:</strong> {health.status}
        </p>

        <p className="mt-2">
          <strong>Service:</strong> {health.service}
        </p>

        <p className="mt-2">
          <strong>Timestamp:</strong> {health.timestamp}
        </p>
      </div>
    </main>
  );
}