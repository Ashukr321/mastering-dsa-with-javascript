import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { afterAll, describe, expect, it, vi } from "vitest";
import {
  IGNORED_IMAGES,
  getAllDocs,
  getAllImages,
  getCategories,
  getDoc,
  getServableAssets,
  resolveHref,
  splitApproaches,
} from "@/lib/content";

const docs = getAllDocs();

describe("content loader (real notes)", () => {
  it("has categories and docs", () => {
    expect(getCategories().length).toBeGreaterThan(0);
    expect(docs.length).toBeGreaterThan(0);
  });

  it("gives every doc a unique, URL-safe slug and a title", () => {
    const slugs = docs.map((d) => d.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const d of docs) {
      expect(d.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*(\/[a-z0-9]+(-[a-z0-9]+)*)*$/);
      expect(d.title.trim()).not.toBe("");
    }
  });

  it("maps a README to its folder URL", () => {
    const readme = docs.find((d) => /\/(readme|reademe)\.md$/i.test(d.file));
    expect(readme).toBeDefined();
    const folder = path.posix.dirname(readme!.file);
    expect(readme!.url).toBe(resolveHref(docs[0], `/${folder}`));
    expect(readme!.slug.split("/").length).toBe(folder.split("/").length);
  });

  it("returns undefined for a missing doc", () => {
    expect(getDoc("does/not/exist")).toBeUndefined();
  });

  it("renders a link to a missing note as plain text (null)", () => {
    expect(resolveHref(docs[0], "no-such-note.md")).toBeNull();
  });

  it("never titles a doc 'Concept'", () => {
    expect(docs.filter((d) => d.title === "Concept")).toEqual([]);
  });

  it("shows every repo image on at least one page", () => {
    const shown = new Set<string>();
    for (const d of docs) {
      d.images.forEach((i) => shown.add(i));
      for (const m of d.body.matchAll(/(?:!\[[^\]]*\]\(|<img[^>]+src=["'])([^)"'\s]+)/g)) {
        const url = resolveHref(d, m[1]);
        if (url?.startsWith("/content/"))
          shown.add(decodeURIComponent(url.slice("/content/".length)));
      }
    }
    const missing = getAllImages().filter(
      (i) => !shown.has(i) && !IGNORED_IMAGES.includes(i),
    );
    expect(missing).toEqual([]);
  });

  it("splits solution code into approaches", () => {
    expect(splitApproaches("")).toEqual([]);
    expect(splitApproaches("const a = 1;")).toEqual([
      { name: "Solution", code: "const a = 1;" },
    ]);
    const parts = splitApproaches(
      "const arr = [1];\n// Approach 1: Brute force\nf1();\n// approach 2 - Hash map\nf2();",
    );
    expect(parts.map((p) => p.name)).toEqual(["Brute force", "Hash map"]);
    expect(parts[0].code).toContain("const arr");
    expect(parts[1].code).toBe("// approach 2 - Hash map\nf2();");
  });

  it("serves no assets from website/, .git or .claude", () => {
    for (const f of getServableAssets())
      expect(f).not.toMatch(/^(website|\.git|\.claude|node_modules)\//);
  });
});

// The notes repo has no images yet, so image placement is checked on a fixture tree.
describe("content loader (fixture with images)", async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "notes-"));
  const put = (rel: string, data = "") => {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), data);
  };
  put("README.md", "# Root\n\nRoot readme paragraph that is long enough.");
  put("01_Intro/README.md", "# Intro\n\n![pic](my%20pic.png)\n\n[gone](missing.md)");
  put("01_Intro/my pic.png");
  put("01_Intro/validation-vs-escaping.md", "# Validation vs escaping");
  put("01_Intro/validation.svg");
  put("01_Intro/orphan.png");
  put("01_Intro/viz.html", "<p>hi</p>");
  put("01_Intro/diagrams/flow.svg");
  put("01_Intro/concept.md", "Body");
  put("website/logo.svg");
  put(".claude/x.png");

  vi.stubEnv("CONTENT_DIR", root);
  vi.resetModules();
  const c = await import("@/lib/content");
  vi.unstubAllEnvs();
  afterAll(() => fs.rmSync(root, { recursive: true, force: true }));
  const all = c.getAllDocs();
  const page = (slug: string) => all.find((d) => d.slug === slug)!;

  it("gives an image-only folder its own page", () => {
    const d = page("intro/diagrams");
    expect(d.kind).toBe("images");
    expect(d.images).toEqual(["01_Intro/diagrams/flow.svg"]);
  });

  it("matches images by file-name words", () => {
    expect(page("intro/validation-vs-escaping").images).toContain(
      "01_Intro/validation.svg",
    );
  });

  it("puts unlinked images on the folder README and resolves linked ones", () => {
    const readme = page("intro");
    expect(readme.images).toContain("01_Intro/orphan.png");
    expect(readme.images).not.toContain("01_Intro/my pic.png");
    expect(c.resolveHref(readme, "my%20pic.png")).toBe("/content/01_Intro/my%20pic.png");
    expect(c.resolveHref(readme, "missing.md")).toBeNull();
    expect(readme.visualizations).toEqual(["01_Intro/viz.html"]);
  });

  it("titles concept.md after its folder and adds the root Overview", () => {
    expect(page("intro/concept").title).toBe("Intro");
    expect(page("intro/overview").title).toBe("Overview");
  });

  it("only serves repo assets outside website/ and .claude", () => {
    const assets = c.getServableAssets();
    expect(assets).toContain("01_Intro/viz.html");
    expect(assets).not.toContain("website/logo.svg");
    expect(assets.some((a) => a.startsWith(".claude"))).toBe(false);
  });
});
