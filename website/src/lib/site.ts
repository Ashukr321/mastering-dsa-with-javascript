export const SITE = {
  name: process.env.NEXT_PUBLIC_APP_NAME ?? "Mastering DSA with JavaScript",
  shortName: "DSA JS",
  description:
    "Topic-by-topic data structures & algorithms in JavaScript: 400+ solved problems, patterns and LeetCode maps.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  accent: "#f59e0b",
};

/** Serializable nav data handed to client components. */
export type NavDoc = {
  url: string;
  title: string;
  group?: string;
};
export type NavCategory = { slug: string; title: string; docs: NavDoc[] };
