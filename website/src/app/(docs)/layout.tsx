import { getCategories } from "@/lib/content";
import type { NavCategory } from "@/lib/site";
import DocsShell from "@/components/docs-shell";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nav: NavCategory[] = getCategories().map((c) => ({
    slug: c.slug,
    title: c.title,
    docs: c.docs.map((d) => ({ url: d.url, title: d.title, group: d.group })),
  }));
  return <DocsShell nav={nav}>{children}</DocsShell>;
}
