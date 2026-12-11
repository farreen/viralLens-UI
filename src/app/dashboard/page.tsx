"use client";
import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { apiRequest } from "@/src/lib/api";

interface MeResponse {
  success: boolean;
  userId: string;
}

export default function TestApiButton() {
  const { getToken, isLoaded, isSignedIn } = useAuth();

  const [data, setData] = useState<MeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await apiRequest<MeResponse>(
        "/me",
        getToken
      );

      console.log("Response:", result);
      // setData(result);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) return <p>Loading auth...</p>;

  if (!isSignedIn) return <p>Please sign in first.</p>;

  return (
    <div>
      <button onClick={handleFetchProfile} disabled={loading}>
        {loading ? "Loading..." : "Call api"}
      </button>

      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
