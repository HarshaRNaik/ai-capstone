"use client";

import { useEffect, useState } from "react";

type HealthData = {
  status: string;
  service: string;
  timestamp: string;
};

export default function HealthPage() {
  const [health, setHealth] = useState<HealthData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getHealthData() {
      try {
        const response = await fetch("/api/health", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch health data");
        }

        const data: HealthData = await response.json();
        setHealth(data);
      } catch {
        setError("Unable to fetch health data");
      }
    }

    getHealthData();
  }, []);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">Health Check</h1>

      <div className="mt-6 rounded-lg border border-border p-6">
        {error ? (
          <p>{error}</p>
        ) : health ? (
          <>
            <p>
              <strong>Status:</strong> {health.status}
            </p>

            <p className="mt-2">
              <strong>Service:</strong> {health.service}
            </p>

            <p className="mt-2">
              <strong>Timestamp:</strong> {health.timestamp}
            </p>
          </>
        ) : (
          <p>Checking health...</p>
        )}
      </div>
    </main>
  );
}