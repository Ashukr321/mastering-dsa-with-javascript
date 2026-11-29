import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllDocs, getCategories } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function Home() {
  const categories = getCategories();
  const first = getAllDocs()[0];
  const total = getAllDocs().length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="inline-flex rounded-full border border-line bg-panel px-3 py-1 text-xs font-medium text-muted">
        {total} topics · {categories.length} categories
      </p>
      <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
        {SITE.name}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{SITE.description}</p>
      <Link
        href={first.url}
        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-fg px-4 py-2.5 text-sm font-semibold text-bg transition hover:opacity-85"
      >
        Start reading <ArrowRight className="size-4" />
      </Link>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <section
            key={cat.slug}
            className="min-w-0 rounded-xl border border-line bg-panel p-5"
          >
            <h2 className="font-semibold">
              <Link href={cat.docs[0].url} className="hover:text-accent">
                {cat.title}
              </Link>
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {cat.docs.slice(0, 5).map((d) => (
                <li key={d.url} className="truncate">
                  <Link href={d.url} className="text-muted hover:text-fg">
                    {d.title}
                  </Link>
                </li>
              ))}
            </ul>
            {cat.docs.length > 5 && (
              <Link
                href={cat.docs[0].url}
                className="mt-3 inline-block text-xs font-medium text-accent"
              >
                +{cat.docs.length - 5} more
              </Link>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
