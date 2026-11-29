"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Braces, PanelLeft, Search, X } from "lucide-react";
import type { NavCategory } from "@/lib/site";
import { SITE } from "@/lib/site";
import Sidebar from "./sidebar";
import SearchDialog from "./search-dialog";
import ThemeToggle from "./theme-toggle";

const noop = () => () => {};
const modKey = () =>
  /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
    ? "⌘"
    : "Ctrl";

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement &&
  (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

export default function DocsShell({
  nav,
  children,
}: {
  nav: NavCategory[];
  children: React.ReactNode;
}) {
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const mod = useSyncExternalStore(noop, modKey, () => "Ctrl");

  useEffect(() => {
    const toggleSidebar = () =>
      isDesktop() ? setDesktopOpen((o) => !o) : setMobileOpen((o) => !o);
    const onKey = (e: KeyboardEvent) => {
      const ctrl = e.ctrlKey || e.metaKey;
      if (ctrl && e.code === "KeyK") {
        e.preventDefault();
        setSearchOpen((o) => !o);
      } else if (ctrl && e.code === "KeyB") {
        e.preventDefault();
        toggleSidebar();
      } else if (e.key === "Escape") {
        setMobileOpen(false);
      } else if (
        e.code === "Slash" &&
        !ctrl &&
        !e.altKey &&
        !isTyping(e.target)
      ) {
        e.preventDefault();
        if (e.shiftKey) toggleSidebar();
        else setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggle = () =>
    isDesktop() ? setDesktopOpen((o) => !o) : setMobileOpen((o) => !o);

  const brand = (
    <Link
      href="/"
      className="flex items-center gap-2 text-sm font-semibold whitespace-nowrap"
    >
      <Braces className="size-4 text-accent" aria-hidden />
      {SITE.shortName}
    </Link>
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar: width animates, inner wrapper keeps a fixed width so links don't reflow. */}
      <aside
        aria-label="Topics"
        className={`sticky top-0 hidden h-screen shrink-0 overflow-hidden border-line bg-panel transition-[width,visibility] duration-300 lg:block ${
          desktopOpen ? "w-64 border-r" : "invisible w-0"
        }`}
        data-sidebar
      >
        <div className="flex h-full w-64 flex-col">
          <div className="flex h-14 shrink-0 items-center border-b border-line px-4">
            {brand}
          </div>
          <Sidebar nav={nav} />
        </div>
      </aside>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden
        data-backdrop
      />
      <aside
        aria-label="Topics"
        inert={!mobileOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-line bg-panel transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        data-drawer
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-line px-4">
          {brand}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1.5 text-muted hover:bg-line hover:text-fg"
            aria-label="Close menu"
          >
            <X className="size-4" />
          </button>
        </div>
        <Sidebar nav={nav} onNavigate={() => setMobileOpen(false)} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line bg-bg/85 px-4 backdrop-blur">
          <button
            type="button"
            onClick={toggle}
            className="rounded-md p-1.5 text-muted hover:bg-panel hover:text-fg"
            aria-label="Toggle sidebar"
            title={`Toggle sidebar (${mod} B)`}
            data-toggle
          >
            <PanelLeft className="size-4" />
          </button>
          <div className="lg:hidden">{brand}</div>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="ml-auto flex h-9 w-full max-w-xs items-center gap-2 rounded-lg border border-line bg-panel px-3 text-sm text-muted hover:text-fg sm:ml-0"
            aria-label="Search topics"
          >
            <Search className="size-4 shrink-0" />
            <span className="hidden truncate sm:inline">Search topics…</span>
            <kbd className="ml-auto hidden rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] sm:inline">
              {mod} K
            </kbd>
          </button>
          <div className="sm:ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} nav={nav} />
    </div>
  );
}
