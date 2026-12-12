import { apiRequest } from "@/src/lib/api";
import type { UploadResponseType } from "@/src/types/document";

export async function uploadDocument(
  file: File,
  getToken: () => Promise<string | null>,
): Promise<UploadResponseType> {
  const formData = new FormData();

  formData.append("file", file);

  return apiRequest<UploadResponseType>(
    "/documents/upload-test",
    getToken,
    {
      method: "POST",
      body: formData,
    },
  );
}
