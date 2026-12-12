"use client";

import { useRef, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { uploadDocument } from "@/src/services/document.service";
import type { UploadResponseType } from "@/src/types/document";

export default function DashboardPage() {
  const { getToken, isLoaded, isSignedIn } = useAuth();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<UploadResponseType | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0];

    setError("");
    setResult(null);

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" ||
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Only PDF files are allowed.");
      setFile(null);
      event.target.value = "";
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Maximum file size is 10 MB.");
      setFile(null);
      event.target.value = "";
      return;
    }

    setFile(selectedFile);
  }

  async function handleUpload() {
    if (!file) return;

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await uploadDocument(file, getToken);

      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setLoading(false);
    }
  }

  if (!isLoaded) {
    return <div className="p-10">Loading...</div>;
  }

  if (!isSignedIn) {
    return <div className="p-10">Please sign in first.</div>;
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold">ViralLens</h1>

        <p className="mt-2 text-slate-400">
          Upload your documents and prepare to chat with them.
        </p>

        {/* Upload section */}
        <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Upload PDF</h2>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-6 w-full rounded-xl border-2 border-dashed border-slate-700 p-12 hover:border-blue-500"
          >
            <span className="text-3xl">📄</span>
            <p className="mt-3">Choose a PDF file</p>
            <p className="mt-1 text-sm text-slate-400">Maximum size: 10 MB</p>
          </button>

          {file && (
            <div className="mt-4 rounded-lg bg-slate-800 p-4">
              <p className="font-medium">{file.name}</p>
              <p className="text-sm text-slate-400">
                {(file.size / 1024).toFixed(2)} KB
              </p>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={!file || loading}
            className="mt-5 w-full rounded-xl bg-blue-600 p-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
          >
            {loading ? "Processing..." : "Upload and process"}
          </button>

          {error && (
            <p className="mt-4 rounded-lg bg-red-950 p-3 text-red-300">
              {error}
            </p>
          )}
        </section>

        {/* Upload result */}
        {result && (
          <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold text-green-400">
              ✓ Document processed successfully
            </h2>

            <p className="mt-3 text-slate-400">{result.filename}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">File size</p>
                <h3 className="mt-2 text-xl font-bold">
                  {(result.fileSize / 1024).toFixed(2)} KB
                </h3>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">Pages</p>
                <h3 className="mt-2 text-xl font-bold">{result.totalPages}</h3>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">Chunks</p>
                <h3 className="mt-2 text-xl font-bold">{result.totalChunks}</h3>
              </div>
            </div>

            <h3 className="mb-4 mt-8 font-semibold">Extracted chunks</h3>

            {/* <div className="space-y-4">
              {result?.chunks?.map((chunk) => (
                <div
                  key={chunk.chunkIndex}
                  className="rounded-xl border border-slate-800 bg-slate-950 p-4"
                >
                  <div className="mb-3 flex justify-between text-sm">
                    <span className="text-blue-400">
                      Chunk {chunk.chunkIndex + 1}
                    </span>

                    <span className="text-slate-400">
                      Page {chunk.pageNumber}
                    </span>
                  </div>

                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-300">
                    {chunk.content}
                  </p>
                </div>
              ))}
            </div> */}

            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950 p-5">
              <h3 className="font-semibold text-green-400">
                Document saved successfully
              </h3>

              <div className="mt-4 space-y-3 text-sm">
                <p>
                  <span className="text-slate-400">Document ID: </span>
                  {result.documentId}
                </p>

                <p>
                  <span className="text-slate-400">Version ID: </span>
                  {result.versionId}
                </p>

                <p>
                  <span className="text-slate-400">Status: </span>
                  {result.status}
                </p>

                <p>
                  <span className="text-slate-400">Total chunks saved: </span>
                  {result.totalChunks}
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
