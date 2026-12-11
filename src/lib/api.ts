export async function apiRequest<T>(
  endpoint: string,
  getToken: () => Promise<string | null>,
  options?: RequestInit,
): Promise<T> {
  const token = await getToken();

  if (!token) {
    throw new Error("Authentication token not found. Please sign in.");
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api${endpoint}`,
    {
      ...options,
      headers: {
        ...options?.headers,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || `API failed: ${response.status}`);
  }

  return result;
}
