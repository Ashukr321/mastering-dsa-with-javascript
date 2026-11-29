import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import {
  assetUrl,
  getAllDocs,
  getDoc,
  getNeighbours,
  titleCase,
} from "@/lib/content";
import { SITE } from "@/lib/site";
import Markdown, { Highlighted } from "@/components/markdown";
import SolutionPanel from "@/components/solution-panel";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDocs().map((d) => ({ slug: d.slug.split("/") }));
}

type Props = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getDoc((await params).slug.join("/"));
  if (!doc) return {};
  const title = `${doc.title} — ${doc.categoryTitle}`;
  const description = doc.description || SITE.description;
  return {
    title,
    description,
    alternates: { canonical: doc.url },
    openGraph: { type: "article", title, description, url: doc.url },
  };
}

const caption = (file: string) =>
  titleCase(file.split("/").pop()!.replace(/\.\w+$/, ""));

export default async function DocPage({ params }: Props) {
  const doc = getDoc((await params).slug.join("/"));
  if (!doc) notFound();
  const { prev, next } = getNeighbours(doc.slug);
  const crumbs = [doc.categoryTitle, doc.group].filter(
    (c) => c && c !== doc.title,
  );

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1 text-sm text-muted"
      >
        <Link href="/" className="hover:text-fg">
          {SITE.shortName}
        </Link>
        {crumbs.map((c) => (
          <span key={c} className="flex items-center gap-1">
            <ChevronRight className="size-3.5" aria-hidden /> {c}
          </span>
        ))}
        <ChevronRight className="size-3.5" aria-hidden />
        <span className="text-fg">{doc.title}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
        {doc.title}
      </h1>

      <div className="prose mt-6 max-w-none prose-headings:scroll-mt-20 prose-pre:text-[13px] prose-img:rounded-lg">
        {doc.body ? (
          <Markdown doc={doc} />
        ) : (
          doc.kind !== "images" && (
            <p className="text-muted italic">This topic is still being written.</p>
          )
        )}

        {doc.kind === "js" && !doc.solutions.length && (
          <p className="text-sm text-muted not-italic">
            No solution yet. Write it below the comment block in{" "}
            <code>{doc.file}</code>.
          </p>
        )}

        {doc.images.map((img) => (
          <figure key={img}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetUrl(img)} alt={caption(img)} loading="lazy" />
            <figcaption>{caption(img)}</figcaption>
          </figure>
        ))}

        {doc.visualizations.map((v) => (
          <figure key={v} className="not-prose my-8">
            <iframe
              src={assetUrl(v)}
              title={caption(v)}
              sandbox="allow-scripts"
              className="h-[70vh] w-full rounded-lg border border-line bg-white"
            />
            <figcaption className="mt-2 flex items-center justify-between text-sm text-muted">
              {caption(v)}
              <a
                href={assetUrl(v)}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 text-accent"
              >
                <Maximize2 className="size-3.5" /> Open full screen
              </a>
            </figcaption>
          </figure>
        ))}
      </div>

      {doc.solutions.length > 0 && (
        <SolutionPanel
          names={doc.solutions.map((s) => s.name)}
          codes={doc.solutions.map((s) => s.code)}
          panels={doc.solutions.map((s) => (
            <Highlighted key={s.name} code={s.code} />
          ))}
        />
      )}

      <nav className="mt-12 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
        {prev ? (
          <Link
            href={prev.url}
            className="group rounded-xl border border-line p-4 hover:border-accent"
          >
            <span className="flex items-center gap-1 text-xs text-muted">
              <ChevronLeft className="size-3.5" /> Previous
            </span>
            <span className="mt-1 block font-medium group-hover:text-accent">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={next.url}
            className="group rounded-xl border border-line p-4 text-right hover:border-accent"
          >
            <span className="flex items-center justify-end gap-1 text-xs text-muted">
              Next <ChevronRight className="size-3.5" />
            </span>
            <span className="mt-1 block font-medium group-hover:text-accent">
              {next.title}
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
