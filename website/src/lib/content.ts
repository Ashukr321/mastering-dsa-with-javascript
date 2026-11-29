import fs from "node:fs";
import path from "node:path";
import { cache } from "react";

// Notes live in the repo root, one level above website/. Read at build time only:
// every page is prerendered, so the server never touches these files at runtime.
export const CONTENT_ROOT = path.resolve(
  /*turbopackIgnore: true*/ process.env.CONTENT_DIR ??
    path.join(/*turbopackIgnore: true*/ process.cwd(), ".."),
);

export const SKIP_DIRS = new Set([
  "website",
  "node_modules",
  ".git",
  ".claude",
  ".next",
  ".vercel",
]);
export const IMAGE_EXT = /\.(svg|png|jpe?g|webp|gif)$/i;
export const ASSET_EXT = /\.(svg|png|jpe?g|webp|gif|html)$/i;
const DOC_EXT = /\.(md|js)$/i;
const README = /^(readme|reademe)\.md$/i;

/** Images in the repo that belong to no page. Ask before adding to this list. */
export const IGNORED_IMAGES: string[] = [];

/** Top-level folders without a number prefix that should still become categories. */
const CATEGORY_TITLES: Record<string, string> = {
  "dsa-javascript-patterns": "Patterns",
};

const ACRONYMS = new Set(
  "api bst dll xor gcd lcm ap gp mst lca avl dfs bfs dp lru kmp ascii stl dnf ii iii iv html css url dom json".split(
    " ",
  ),
);
const SMALL_WORDS = new Set(
  "a an and as at but by for from in into is of on or the to vs via with".split(
    " ",
  ),
);

export type Doc = {
  slug: string;
  url: string;
  title: string;
  description: string;
  categorySlug: string;
  categoryTitle: string;
  group?: string;
  /** Repo-relative path of the source file ("" for image-only folder pages). */
  file: string;
  kind: "md" | "js" | "images";
  body: string;
  /** Repo-relative image paths shown as figures under the body. */
  images: string[];
  /** Repo-relative .html visualizations embedded on the page. */
  visualizations: string[];
  /** Solution code from a .js file, split into approaches. */
  solutions: Solution[];
};

export type Solution = { name: string; code: string };

export type Category = { slug: string; title: string; docs: Doc[] };

// ---------- helpers ----------

const toPosix = (p: string) => p.split(path.sep).join("/");
const abs = (rel: string) =>
  path.join(/*turbopackIgnore: true*/ CONTENT_ROOT, rel);

function stripPrefix(name: string) {
  return name.replace(/\.(md|js)$/i, "").replace(/^_?\d+[_\-. ]+/, "");
}

export function slugify(name: string) {
  return stripPrefix(name)
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function titleCase(text: string) {
  return text
    .replace(/[_-]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((w, i) => {
      const lower = w.toLowerCase();
      if (ACRONYMS.has(lower)) return lower.toUpperCase();
      if (lower === "linkedlist") return "Linked List";
      if (i > 0 && SMALL_WORDS.has(lower)) return lower;
      return w[0].toUpperCase() + w.slice(1);
    })
    .join(" ");
}

/** Upper-case known acronyms and capitalise the first letter of an author-written title. */
function polishTitle(text: string) {
  const t = text
    .trim()
    .split(/\s+/)
    .map((w) => {
      const m = w.match(/^([A-Za-z]+)(\W*)$/);
      return m && ACRONYMS.has(m[1].toLowerCase())
        ? m[1].toUpperCase() + m[2]
        : w;
    })
    .join(" ");
  return t[0].toUpperCase() + t.slice(1);
}

const nameTitle = (name: string) => titleCase(stripPrefix(name));

const byName = (a: string, b: string) =>
  a.localeCompare(b, "en", { numeric: true });

function plainText(md: string) {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function describe(body: string) {
  const blocks = body.replace(/```[\s\S]*?```/g, "").split(/\n\s*\n/);
  for (const block of blocks) {
    const b = block.trim();
    if (!b || /^(#|\||>|---|\*\*\*|<|!\[|[-*+] |\d+\. )/.test(b)) continue;
    // Solution files: skip the LeetCode link and pattern name, drop "Why this pattern:" labels.
    if (/^\*\*(LeetCode|Pattern Used):\*\*/.test(b)) continue;
    const text = plainText(b.replace(/^\*\*[^*]{2,30}:\*\*\s*/, ""));
    if (text.length < 20) continue;
    if (text.length <= 160) return text;
    const cut = text.slice(0, 157);
    return cut.slice(0, cut.lastIndexOf(" ")) + "…";
  }
  return "";
}

// ---------- parsing ----------

const H1 = /^ {0,3}# +(.+?)\s*#*\s*$/m;

function parseMarkdown(raw: string) {
  const match = raw.match(H1);
  // The H1 is the title only if it opens the file and is short enough.
  if (match && !raw.slice(0, match.index).trim() && match[1].length <= 60)
    return {
      h1: match[1].trim(),
      body: raw.slice(match.index! + match[0].length).trim(),
    };
  return { h1: undefined, body: raw.trim() };
}

/** Turn a solution file's header comments into markdown, then show the code. */
function parseJs(raw: string) {
  let rest = raw.replace(/\r\n/g, "\n");
  let h1: string | undefined;
  let leetcode: string | undefined;

  const head = rest.match(/^\/\/\s*\d+\.\s*(.+)\n/);
  if (head) {
    h1 = head[1].trim();
    rest = rest.slice(head[0].length);
  }
  const lc = rest.match(/^\s*\/\/\s*LeetCode:\s*(\S+)(.*)\n/);
  if (lc) {
    leetcode = `**LeetCode:** [${lc[1]}](${lc[1]})${lc[2].trim() ? " " + lc[2].trim() : ""}`;
    rest = rest.slice(lc[0].length);
  }

  let notes = "";
  const doc = rest.match(/^\s*\/\*\*([\s\S]*?)\*\/\n?/);
  if (doc) {
    rest = rest.slice(doc[0].length);
    const lines = doc[1].split("\n").map((l) => l.replace(/^\s*\* ?/, ""));
    const out: string[] = [];
    let code: string[] = [];
    const flush = () => {
      if (code.length) out.push("```text\n" + code.join("\n") + "\n```", "");
      code = [];
    };
    for (const line of lines) {
      if (/^\s{2,}\S/.test(line)) {
        code.push(line.replace(/^\s{2}/, ""));
        continue;
      }
      flush();
      const label = line.match(/^([A-Z][A-Za-z ]{2,30}):\s*(.*)$/);
      if (label) out.push("", `**${label[1]}:** ${label[2]}`);
      else out.push(line);
    }
    flush();
    notes = out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  const code = rest.replace(/^\s*\n/, "").trimEnd();
  return {
    h1,
    body: [leetcode, notes].filter(Boolean).join("\n\n"),
    solutions: splitApproaches(code),
  };
}

// "// Approach 2: Hash map", "// Method 1 - brute force", "// Solution: two pointers"
const APPROACH =
  /^[ \t]*\/\/[ \t]*(?:approach|method|solution)\b[ \t]*\d*[ \t]*[:\-–—.][ \t]*(.*)$/gim;

/** Split solution code on approach comments; code before the first marker joins the first approach. */
export function splitApproaches(code: string): Solution[] {
  if (!code.trim()) return [];
  const marks = [...code.matchAll(APPROACH)];
  if (marks.length < 2)
    return [{ name: marks[0]?.[1].trim() || "Solution", code }];
  return marks.map((m, i) => ({
    name: m[1].trim() || `Approach ${i + 1}`,
    code: code
      .slice(i === 0 ? 0 : m.index, marks[i + 1]?.index ?? code.length)
      .trim(),
  }));
}

// ---------- tree walk ----------

type Entry = { rel: string; name: string; isDir: boolean };

function list(rel: string): Entry[] {
  return fs
    .readdirSync(abs(rel), { withFileTypes: true })
    .filter((e) => !e.name.startsWith(".") && !SKIP_DIRS.has(e.name))
    .map((e) => ({
      rel: toPosix(path.join(rel, e.name)),
      name: e.name,
      isDir: e.isDirectory(),
    }))
    .sort((a, b) => byName(a.name, b.name));
}

/** Every file under the repo (minus skipped dirs), repo-relative. */
export function walkFiles(rel = ""): string[] {
  return list(rel).flatMap((e) => (e.isDir ? walkFiles(e.rel) : [e.rel]));
}

type Draft = Omit<Doc, "url" | "images" | "visualizations"> & {
  dir: string;
};

function makeDoc(
  rel: string,
  slug: string,
  cat: { slug: string; title: string },
  group: string | undefined,
  folderTitle: string | undefined,
): Draft {
  const name = path.posix.basename(rel);
  const raw = fs.readFileSync(abs(rel), "utf8");
  const isJs = /\.js$/i.test(name);
  const parsed = isJs ? parseJs(raw) : parseMarkdown(raw);
  let title: string;
  if (folderTitle && (README.test(name) || /^concept\.md$/i.test(name)))
    title = folderTitle;
  else if (/^leetcode(-questions)?\.md$/i.test(name))
    title = "LeetCode Problems";
  else if (parsed.h1 && parsed.h1.length <= 60) title = polishTitle(parsed.h1);
  else title = nameTitle(name);
  const body = parsed.body || "";
  const solutions = "solutions" in parsed ? parsed.solutions : [];
  return {
    slug,
    title,
    description: describe(body),
    categorySlug: cat.slug,
    categoryTitle: cat.title,
    group,
    file: rel,
    kind: isJs ? "js" : "md",
    body,
    solutions,
    dir: path.posix.dirname(rel),
  };
}

/** README first, then files, then sub-folders. Returns drafts in reading order. */
function walkFolder(
  rel: string,
  slugBase: string,
  cat: { slug: string; title: string },
  group: string | undefined,
  folderTitle: string,
  depth: number,
): Draft[] {
  const entries = list(rel);
  const files = entries.filter((e) => !e.isDir && DOC_EXT.test(e.name));
  const dirs = entries.filter((e) => e.isDir);
  const readme = files.find((f) => README.test(f.name));
  const out: Draft[] = [];

  if (readme) out.push(makeDoc(readme.rel, slugBase, cat, group, folderTitle));
  for (const f of files) {
    if (f === readme) continue;
    out.push(makeDoc(f.rel, `${slugBase}/${slugify(f.name)}`, cat, group, folderTitle));
  }
  const hasImages = entries.some((e) => !e.isDir && IMAGE_EXT.test(e.name));
  if (!files.length && hasImages) {
    // A folder of diagrams with no notes still gets a page so the diagrams show.
    out.push({
      slug: slugBase,
      title: folderTitle,
      description: `Diagrams for ${folderTitle}.`,
      categorySlug: cat.slug,
      categoryTitle: cat.title,
      group,
      file: "",
      kind: "images",
      body: "",
      solutions: [],
      dir: rel,
    });
  }
  for (const d of dirs) {
    const t = nameTitle(d.name);
    out.push(
      ...walkFolder(
        d.rel,
        `${slugBase}/${slugify(d.name)}`,
        cat,
        depth === 0 ? t : group,
        t,
        depth + 1,
      ),
    );
  }
  return out;
}

// ---------- images & links ----------

const IMG_MD = /!\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
const IMG_HTML = /<img[^>]+src=["']([^"']+)["']/gi;

const isExternal = (href: string) => /^([a-z]+:|\/\/|#)/i.test(href);

/** Resolve a relative link in `fromDir` to a repo path, or null if it escapes the repo. */
export function resolveRepoPath(fromDir: string, href: string) {
  let target = href.split("#")[0].split("?")[0];
  try {
    target = decodeURIComponent(target);
  } catch {
    /* keep as-is */
  }
  const joined = target.startsWith("/")
    ? path.posix.normalize(target.slice(1))
    : path.posix.normalize(path.posix.join(fromDir, target));
  if (joined.startsWith("..")) return null;
  return joined.replace(/\/$/, "") || ".";
}

function linkedImages(d: Draft) {
  const found = new Set<string>();
  for (const re of [IMG_MD, IMG_HTML])
    for (const m of d.body.matchAll(re)) {
      if (isExternal(m[1])) continue;
      const p = resolveRepoPath(d.dir, m[1]);
      if (p && fs.existsSync(abs(p))) found.add(p);
    }
  return found;
}

const words = (name: string) =>
  stripPrefix(path.posix.basename(name).replace(/\.\w+$/, ""))
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

// ---------- build ----------

function build() {
  const top = list("");
  const catDirs = [
    ...top.filter((e) => e.isDir && /^_?\d+[_-]/.test(e.name)),
    ...top.filter((e) => e.isDir && e.name in CATEGORY_TITLES),
  ];

  const drafts: Draft[] = [];
  const categories: Category[] = [];
  catDirs.forEach((dir, i) => {
    const title = CATEGORY_TITLES[dir.name] ?? nameTitle(dir.name);
    const cat = { slug: slugify(CATEGORY_TITLES[dir.name] ?? dir.name), title };
    const docs = walkFolder(dir.rel, cat.slug, cat, undefined, title, 0);
    if (i === 0) {
      // Root-level notes (README → Overview) open the first category.
      const rootFiles = top.filter((e) => !e.isDir && /\.md$/i.test(e.name));
      const rootReadme = rootFiles.find((f) => README.test(f.name));
      const rootDocs = [
        ...(rootReadme ? [rootReadme] : []),
        ...rootFiles.filter((f) => f !== rootReadme),
      ].map((f) => {
        const d = makeDoc(
          f.rel,
          `${cat.slug}/${f === rootReadme ? "overview" : slugify(f.name)}`,
          cat,
          undefined,
          f === rootReadme ? "Overview" : undefined,
        );
        if (f !== rootReadme && /^leetcode\.md$/i.test(f.name))
          d.title = "LeetCode Master List";
        return d;
      });
      docs.unshift(...rootDocs);
    }
    // Duplicate-file slugs (e.g. a.md and a.js) get the extension appended.
    const seen = new Set<string>();
    for (const d of docs) {
      if (seen.has(d.slug)) d.slug += `-${d.kind}`;
      seen.add(d.slug);
    }
    drafts.push(...docs);
    categories.push({ ...cat, docs: [] });
  });

  // Place images.
  const allImages = walkFiles().filter(
    (f) => IMAGE_EXT.test(f) && !IGNORED_IMAGES.includes(f),
  );
  const linked = new Map(drafts.map((d) => [d, linkedImages(d)]));
  const linkedAnywhere = new Set([...linked.values()].flatMap((s) => [...s]));
  const placed = new Map<Draft, Set<string>>(drafts.map((d) => [d, new Set()]));

  for (const img of allImages) {
    const w = words(img);
    let hit = false;
    if (w.length)
      for (const d of drafts) {
        if (!d.file || linked.get(d)!.has(img)) continue;
        const docWords = new Set(words(d.file));
        if (w.every((x) => docWords.has(x))) {
          placed.get(d)!.add(img);
          hit = true;
        }
      }
    if (hit || linkedAnywhere.has(img)) continue;
    // Nearest doc in this folder, else the nearest parent folder (README preferred).
    let dir = path.posix.dirname(img);
    for (;;) {
      const here = drafts.filter((d) => d.dir === dir);
      const target =
        here.find((d) => d.kind === "images") ??
        here.find((d) => README.test(path.posix.basename(d.file))) ??
        here[0];
      if (target) {
        placed.get(target)!.add(img);
        break;
      }
      if (dir === ".") break;
      dir = path.posix.dirname(dir);
    }
  }

  const htmlFiles = walkFiles().filter((f) => /\.html$/i.test(f));
  const docs: Doc[] = drafts.map(({ dir, ...d }) => ({
    ...d,
    url: `/docs/${d.slug}`,
    images: [...placed.get(drafts.find((x) => x.slug === d.slug)!)!],
    // HTML visualizations sit next to a README (or in an image-only folder).
    visualizations:
      d.kind === "images" || README.test(path.posix.basename(d.file))
        ? htmlFiles.filter((h) => path.posix.dirname(h) === dir)
        : [],
  }));
  for (const d of docs)
    categories.find((c) => c.slug === d.categorySlug)!.docs.push(d);

  // Repo paths → doc URLs for link rewriting. A folder maps to the first doc
  // under it in reading order, which is its README when it has one.
  const pathToUrl = new Map<string, string>();
  drafts.forEach((d, i) => {
    if (d.file) pathToUrl.set(d.file, docs[i].url);
    for (let dir = d.dir; dir !== "."; dir = path.posix.dirname(dir))
      if (!pathToUrl.has(dir)) pathToUrl.set(dir, docs[i].url);
  });

  return { categories, docs, pathToUrl, allImages };
}

let memo: ReturnType<typeof build> | undefined;
// Dev re-reads the notes once per request so edits show on refresh; builds read them once.
const data =
  process.env.NODE_ENV === "development" ? cache(build) : () => (memo ??= build());

export const getCategories = () => data().categories;
export const getAllDocs = () => data().docs;
export const getAllImages = () => data().allImages;
export const getDoc = (slug: string) =>
  data().docs.find((d) => d.slug === slug);

export function getNeighbours(slug: string) {
  const docs = data().docs;
  const i = docs.findIndex((d) => d.slug === slug);
  return { prev: docs[i - 1], next: docs[i + 1] };
}

/** Files the /content route may serve. */
export function getServableAssets() {
  return walkFiles().filter((f) => ASSET_EXT.test(f));
}

/**
 * Rewrite a link found in `doc`: other notes → doc URL, repo assets → /content/…,
 * external links untouched. Returns null for a note that doesn't exist.
 */
export function resolveHref(doc: Doc, href: string): string | null {
  if (!href || isExternal(href)) return href;
  const dir = doc.file ? path.posix.dirname(doc.file) : "";
  const p = resolveRepoPath(dir, href);
  if (!p) return null;
  const hash = href.includes("#") ? "#" + href.split("#")[1] : "";
  const url = data().pathToUrl.get(p);
  if (url) return url + hash;
  if (ASSET_EXT.test(p) && fs.existsSync(abs(p)))
    return `/content/${p.split("/").map(encodeURIComponent).join("/")}`;
  return null;
}

export const assetUrl = (rel: string) =>
  `/content/${rel.split("/").map(encodeURIComponent).join("/")}`;
