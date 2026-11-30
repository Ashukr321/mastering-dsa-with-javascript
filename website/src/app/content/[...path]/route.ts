import fs from "node:fs";
import path from "node:path";
import { CONTENT_ROOT, getServableAssets } from "@/lib/content";

// Only the repo's images and HTML visualizations are servable; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return getServableAssets().map((f) => ({ path: f.split("/") }));
}

const TYPES: Record<string, string> = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
};

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const rel = (await params).path.map(decodeURIComponent).join("/");
  if (!getServableAssets().includes(rel))
    return new Response("Not found", { status: 404 });
  const file = fs.readFileSync(
    path.join(/*turbopackIgnore: true*/ CONTENT_ROOT, rel),
  );
  return new Response(file, {
    headers: {
      "Content-Type": TYPES[path.extname(rel).toLowerCase()],
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
