import Link from "next/link";

export default function NotFound() {
  return (
    <main className="os-backdrop grid h-full place-items-center p-6 text-center">
      <div>
        <p className="label-mono mb-3 !text-accent">error 404</p>
        <h1 className="text-3xl font-medium tracking-tight">Page not found</h1>
        <p className="mx-auto mt-3 max-w-sm text-muted">That address doesn&apos;t exist on ANIRUDH.OS.</p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg hover:brightness-110"
        >
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
