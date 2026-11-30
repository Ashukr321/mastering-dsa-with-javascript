"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import type { NavCategory } from "@/lib/site";

export default function Sidebar({
  nav,
  onNavigate,
}: {
  nav: NavCategory[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  // User toggles override the default (open when the current page is inside).
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  return (
    <nav className="flex-1 overflow-y-auto overscroll-contain py-2 text-sm">
      {nav.map((cat) => {
        const isActive = cat.docs.some((d) => d.url === pathname);
        const open = toggled[cat.slug] ?? isActive;
        return (
          <div key={cat.slug} className="border-b border-line/60">
            <button
              type="button"
              onClick={() => setToggled((t) => ({ ...t, [cat.slug]: !open }))}
              aria-expanded={open}
              className={`flex w-full items-center justify-between px-4 py-2.5 text-left font-medium hover:bg-line/50 ${
                isActive ? "text-fg" : "text-fg/85"
              }`}
              data-category={cat.slug}
            >
              {cat.title}
              <ChevronRight
                className={`size-4 shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-90" : ""}`}
                aria-hidden
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
              inert={!open}
            >
              <ul className="overflow-hidden">
                {cat.docs.map((d, i) => {
                  const showGroup = d.group && d.group !== cat.docs[i - 1]?.group;
                  const active = d.url === pathname;
                  return (
                    <li key={d.url}>
                      {showGroup && (
                        <p className="px-4 pt-3 pb-1 text-[11px] font-semibold tracking-wide text-muted uppercase [font-variant:small-caps]">
                          {d.group}
                        </p>
                      )}
                      <Link
                        href={d.url}
                        onClick={onNavigate}
                        aria-current={active ? "page" : undefined}
                        className={`mx-2 block rounded-md px-3 py-1.5 leading-snug ${
                          active
                            ? "bg-accent/15 font-medium text-accent"
                            : "text-muted hover:bg-line/50 hover:text-fg"
                        } ${i === cat.docs.length - 1 ? "mb-2" : ""}`}
                      >
                        {d.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        );
      })}
    </nav>
  );
}
