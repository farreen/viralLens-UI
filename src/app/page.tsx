
"use client";

import { SignInButton, SignUpButton, useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.replace("/dashboard");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded || isSignedIn) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#090b18]">
        <div className="h-7 w-7 animate-spin rounded-full border-[3px] border-violet-400 border-t-transparent" />
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090b18] px-6 text-white">
      {/* Background effects */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)] [background-size:55px_55px]" />

      <div className="relative w-full max-w-2xl text-center">
        {/* Logo */}
        <div className="mx-auto mb-9 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-2xl font-bold shadow-2xl shadow-violet-900/30 backdrop-blur-xl">
          <span className="bg-gradient-to-br from-violet-300 to-indigo-400 bg-clip-text text-transparent">
            QD
          </span>
        </div>

        {/* Tag */}
        <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.08] px-4 py-2 text-xs font-medium tracking-wide text-violet-200">
          <span className="h-2 w-2 rounded-full bg-violet-400" />
          YOUR AI DOCUMENT ASSISTANT
        </div>

        {/* Heading */}
        <h1 className="text-5xl font-bold leading-tight tracking-[-0.045em] sm:text-7xl">
          Query
          <span className="bg-gradient-to-r from-violet-300 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
           Docs
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-lg text-base leading-8 text-slate-400 sm:text-lg">
          Stop searching through pages. Upload your PDFs, ask questions in
          plain language, and get answers grounded in your documents.
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <SignUpButton mode="modal">
            <button className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 text-sm font-semibold text-slate-950 transition-all hover:-translate-y-1 hover:bg-violet-100 sm:w-auto">
              Start exploring
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </SignUpButton>

          <SignInButton mode="modal">
            <button className="w-full cursor-pointer rounded-xl border border-white/15 bg-white/[0.04] px-8 py-4 text-sm font-semibold text-white transition-all hover:border-violet-300/50 hover:bg-white/[0.08] sm:w-auto">
              Sign in
            </button>
          </SignInButton>
        </div>

        {/* Bottom note */}
        <p className="mt-12 text-xs tracking-wide text-slate-500">
          Upload · Ask · Understand
        </p>
      </div>
    </main>
  );
}
