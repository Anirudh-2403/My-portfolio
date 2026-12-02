"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="os-backdrop grid h-full place-items-center p-6 text-center">
      <div>
        <p className="label-mono mb-3 !text-accent">something went wrong</p>
        <h1 className="text-3xl font-medium tracking-tight">This page hit a snag</h1>
        <p className="mx-auto mt-3 max-w-sm text-muted">An unexpected error occurred. Trying again usually fixes it.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg hover:brightness-110"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
