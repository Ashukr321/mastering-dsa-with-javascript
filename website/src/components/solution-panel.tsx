"use client";

import { useState } from "react";
import { ChevronDown, Code2 } from "lucide-react";
import { CopyButton } from "./copy-button";

/** Hidden by default so you can try the problem first; one tab per approach. */
export default function SolutionPanel({
  names,
  codes,
  panels,
}: {
  names: string[];
  codes: string[];
  panels: React.ReactNode[];
}) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(0);

  return (
    <section className="mt-8" data-solution>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition dark:text-black hover:opacity-90"
        data-view-solution
      >
        <Code2 className="size-4" />
        {open ? "Hide solution" : "View solution"}
        {names.length > 1 && !open && (
          <span className="rounded bg-black/15 px-1.5 text-xs">
            {names.length} approaches
          </span>
        )}
        <ChevronDown
          className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ${
          open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <div className="overflow-hidden rounded-xl border border-line bg-panel">
            <div className="flex items-center gap-1 border-b border-line px-2 py-1.5">
              <div
                role="tablist"
                className="flex min-w-0 flex-1 gap-1 overflow-x-auto"
              >
                {names.map((n, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={tab === i}
                    onClick={() => setTab(i)}
                    className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                      tab === i
                        ? "bg-accent/15 text-accent"
                        : "text-muted hover:bg-line/50 hover:text-fg"
                    }`}
                  >
                    {names.length > 1 ? `${i + 1}. ${n}` : n}
                  </button>
                ))}
              </div>
              <CopyButton getText={() => codes[tab]} className="shrink-0" />
            </div>
            <div className="solution-code" role="tabpanel">
              {panels[tab]}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
