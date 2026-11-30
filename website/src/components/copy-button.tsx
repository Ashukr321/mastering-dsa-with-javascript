"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({
  getText,
  className = "",
}: {
  getText: () => string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked (insecure context) */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy code"}
      className={`inline-flex items-center gap-1 rounded-md border border-line bg-bg/80 px-2 py-1 text-xs text-muted backdrop-blur hover:text-fg ${className}`}
      data-copy
    >
      {copied ? (
        <Check className="size-3.5 text-emerald-500" />
      ) : (
        <Copy className="size-3.5" />
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

/** A markdown code block with a copy button in the corner. */
export function CopyPre(props: React.ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  return (
    <div className="group relative">
      <pre ref={ref} {...props} />
      <CopyButton
        getText={() => ref.current?.innerText ?? ""}
        className="absolute top-2 right-2 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
      />
    </div>
  );
}
