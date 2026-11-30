import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import Link from "next/link";
import { resolveHref, type Doc } from "@/lib/content";
import { CopyPre } from "./copy-button";

/** Syntax-highlighted JavaScript, rendered on the server. */
export function Highlighted({ code }: { code: string }) {
  return (
    <ReactMarkdown rehypePlugins={[[rehypeHighlight, { detect: false }]]}>
      {"`````js\n" + code + "\n`````"}
    </ReactMarkdown>
  );
}

export default function Markdown({ doc }: { doc: Doc }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw, [rehypeHighlight, { detect: false }]]}
      // Links are resolved below; keep relative paths intact until then.
      urlTransform={(url) => url}
      components={{
        a({ href, children }) {
          const url = resolveHref(doc, href ?? "");
          // A link to a note that doesn't exist renders as plain text.
          if (url === null) return <span>{children}</span>;
          if (url.startsWith("/docs/"))
            return <Link href={url}>{children}</Link>;
          const external = /^https?:/.test(url);
          return (
            <a
              href={url}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            >
              {children}
            </a>
          );
        },
        img({ src, alt }) {
          const url = typeof src === "string" ? resolveHref(doc, src) : null;
          if (!url) return null;
          // eslint-disable-next-line @next/next/no-img-element
          return <img src={url} alt={alt ?? ""} loading="lazy" />;
        },
        pre(props) {
          return <CopyPre>{props.children}</CopyPre>;
        },
        table({ children }) {
          return (
            <div className="overflow-x-auto">
              <table>{children}</table>
            </div>
          );
        },
      }}
    >
      {doc.body}
    </ReactMarkdown>
  );
}
