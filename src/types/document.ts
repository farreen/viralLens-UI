// export interface DocumentChunk {
//   content: string;
//   pageNumber: number;
//   chunkIndex: number;
// }

// export interface UploadResponseType {
//   success: boolean;
//   message: string;
//   filename: string;
//   fileSize: number;
//   totalPages: number;
//   totalChunks: number;
//   chunks: DocumentChunk[];
// }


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
