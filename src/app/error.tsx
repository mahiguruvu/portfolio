"use client";

import { AlertCircle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <AlertCircle className="mx-auto h-8 w-8 text-red-500" />
      <h1 className="mt-4 font-display text-2xl font-semibold">
        Something went wrong
      </h1>
      <p className="mt-2 text-sm text-muted">
        {error.message || "An unexpected error occurred."}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 inline-flex rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
      >
        Try again
      </button>
    </div>
  );
}
