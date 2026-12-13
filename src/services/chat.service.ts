
import { apiRequest } from "@/src/lib/api";

export interface ChatSource {
  pageNumber: number | null;
  chunkIndex: number;
  similarity: number;
}

export interface ChatResponseType {
  success: boolean;
  answer: string;
  sources: ChatSource[];
}

export async function askDocument(
  documentId: string,
  question: string,
  getToken: () => Promise<string | null>,
): Promise<ChatResponseType> {
  return apiRequest<ChatResponseType>(
    `/documents/${documentId}/chat`,
    getToken,
    {
      method: "POST",
      body: JSON.stringify({ question }),
    },
  );
}
