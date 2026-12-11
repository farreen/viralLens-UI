"use client";

import { SignInButton, SignUpButton, UserButton, useAuth } from "@clerk/nextjs";
import { redirect } from "next/navigation";
export default function Home() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return <p>Loading...</p>;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">ViralLens</h1>

      <p className="text-gray-500">Chat with your documents using AI.</p>

      {!isSignedIn ? (
        <div className="flex gap-4">
          <SignInButton mode="modal">
            <button className="px-5 py-2 border rounded-lg">Sign In</button>
          </SignInButton>

          <SignUpButton mode="modal">
            <button className="px-5 py-2 bg-black text-white rounded-lg">
              Sign Up
            </button>
          </SignUpButton>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          {/* <p>You are successfully logged in!</p> */}
          {/* <UserButton /> */}
          {redirect("/dashboard")}
        </div>
      )}
    </main>
  );
}
