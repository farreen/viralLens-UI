"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/src/lib/api";

interface HealthResponse {
  success: boolean;
  message: string;
}

export default function Home() {
  const [message, setMessage] = useState("Connecting...");
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkBackend() {
      try {
        const data = await apiRequest<HealthResponse>("/health");
        setMessage(data.message);
      } catch {
        setError("Backend connection failed");
      }
    }

    checkBackend();
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">ViralLens</h1>

      {error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <p className="text-green-600">{message}</p>
      )}
    </main>
  );
}
