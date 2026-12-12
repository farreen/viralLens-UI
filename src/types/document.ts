export interface DocumentChunk {
  content: string;
  pageNumber: number;
  chunkIndex: number;
}

export interface UploadResponseType {
  success: boolean;
  message: string;
  filename: string;
  fileSize: number;
  totalPages: number;
  totalChunks: number;
  chunks: DocumentChunk[];
}
