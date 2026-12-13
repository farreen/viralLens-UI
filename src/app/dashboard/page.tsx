"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { useAuth } from "@clerk/nextjs";
import { uploadDocument } from "@/src/services/document.service";
import type { UploadResponseType } from "@/src/types/document";
import ChatPanel from "@/src/components/chat/ChatPanel";

export default function DashboardPage() {
  const { getToken, isLoaded, isSignedIn } = useAuth();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<UploadResponseType | null>(null);

  function validateFile(selectedFile: File | undefined) {
    setError("");
    setResult(null);

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" ||
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a valid PDF file.");
      setFile(null);
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10 MB.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    validateFile(event.target.files?.[0]);
    event.target.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragActive(false);
    validateFile(event.dataTransfer.files?.[0]);
  }

  async function handleUpload() {
    if (!file || loading) return;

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

  function formatFileSize(size: number) {
    return size >= 1024 * 1024
      ? `${(size / (1024 * 1024)).toFixed(2)} MB`
      : `${(size / 1024).toFixed(2)} KB`;
  }

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-sm font-medium text-slate-500">
          Loading your workspace...
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Sign in required
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Please sign in to access your document workspace.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navigation */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
              V
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                ViralLens
              </h1>
              <p className="hidden text-[11px] text-slate-500 sm:block">
                Your AI document workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-emerald-700">
              AI Workspace
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        {/* Welcome section */}
        <section className="mb-9">
          <p className="text-sm font-medium text-blue-600">
            YOUR WORKSPACE
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Chat with your documents.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Upload a PDF, let AI understand its content, and get answers
            directly from your documents.
          </p>
        </section>

        {/* Upload section */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Upload a document
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Start by uploading a PDF file to your workspace.
              </p>
            </div>

            <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              PDF · Max 10 MB
            </span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Drop zone */}
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={`mt-6 rounded-2xl border-2 border-dashed p-8 text-center transition sm:p-12 ${
              dragActive
                ? "border-blue-500 bg-blue-50"
                : "border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/40"
            }`}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
              📄
            </div>

            <h4 className="mt-5 font-semibold text-slate-800">
              Drag and drop your PDF here
            </h4>

            <p className="mt-2 text-sm text-slate-500">
              or choose a file from your computer
            </p>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              Browse files
            </button>

            <p className="mt-4 text-xs text-slate-400">
              Supported format: PDF
            </p>
          </div>

          {/* Selected file */}
          {file && (
            <div className="mt-5 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-sm font-bold text-red-600">
                  PDF
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {file.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {formatFileSize(file.size)} · Ready to upload
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setError("");
                }}
                disabled={loading}
                className="text-left text-sm font-medium text-slate-500 hover:text-red-600 disabled:opacity-50 sm:text-right"
              >
                Remove file
              </button>
            </div>
          )}

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Upload button */}
          <button
            type="button"
            onClick={handleUpload}
            disabled={!file || loading}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:min-w-48"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Processing document...
              </>
            ) : (
              "Upload and process →"
            )}
          </button>

          <p className="mt-3 text-xs leading-5 text-slate-400">
            Your document will be processed to make its content searchable
            by AI.
          </p>
        </section>

        {/* Upload result */}
        {result && (
          <section className="mt-8 overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-emerald-100 bg-emerald-50/70 p-5 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-xl text-emerald-700">
                ✓
              </div>

              <div>
                <h3 className="font-semibold text-emerald-900">
                  Document processed successfully
                </h3>
                <p className="mt-1 text-sm text-emerald-700">
                  Your document is ready to chat with.
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-sm font-bold text-red-600">
                  PDF
                </div>

                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-800">
                    {result.filename}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {formatFileSize(result.fileSize)}
                  </p>
                </div>

                <span className="ml-auto shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {result.status}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">
                    File size
                  </p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {formatFileSize(result.fileSize)}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Total pages
                  </p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {result.totalPages}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Processed chunks
                  </p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {result.totalChunks}
                  </p>
                </div>
              </div>

             
            </div>
          </section>
        )}

        {/* Chat section */}
        {result && result.status === "ready" && (
          <section className="mt-10">
            <div className="mb-5">
              <p className="text-sm font-medium text-blue-600">
                AI ASSISTANT
              </p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900">
                Ask your document
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Ask questions and get answers with references to your PDF.
              </p>
            </div>

            <ChatPanel
              documentId={result.documentId}
              getToken={getToken}
            />
          </section>
        )}

        {/* Footer */}
        <footer className="mt-12 border-t border-slate-200 py-6 text-center">
          <p className="text-xs text-slate-400">
            ViralLens · AI-powered document intelligence
          </p>
        </footer>
      </div>
    </main>
  );
}
