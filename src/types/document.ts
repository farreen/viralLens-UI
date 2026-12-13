export interface UploadResponseType {
  success: boolean;
  message: string;
  documentId: string;
  versionId: string;
  filename: string;
  fileSize: number;
  totalPages: number;
  totalChunks: number;
  status: string;
}
