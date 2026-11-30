import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-3 text-muted">
          That topic doesn&apos;t exist. Try the search on the home page.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-lg bg-fg px-4 py-2.5 text-sm font-semibold text-bg hover:opacity-85"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
