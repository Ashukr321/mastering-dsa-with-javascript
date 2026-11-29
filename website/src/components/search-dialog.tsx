"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";
import type { NavCategory } from "@/lib/site";

// Every typed word must appear; cmdk's default fuzzy match is too loose.
function filter(value: string, search: string, keywords?: string[]) {
  const hay = [value, ...(keywords ?? [])].join(" ").toLowerCase();
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  return words.every((w) => hay.includes(w)) ? 1 : 0;
}

export default function SearchDialog({
  open,
  onOpenChange,
  nav,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nav: NavCategory[];
}) {
  const router = useRouter();

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      label="Search topics"
      filter={filter}
      overlayClassName="fixed inset-0 z-50 bg-black/60"
      contentClassName="fixed top-[12vh] left-1/2 z-50 w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border border-line bg-bg shadow-2xl"
    >
      <Command.Input
        placeholder="Search topics…"
        className="h-12 w-full border-b border-line bg-transparent px-4 text-sm outline-none placeholder:text-muted"
      />
      <Command.List className="max-h-[60vh] overflow-y-auto p-2">
        <Command.Empty className="py-6 text-center text-sm text-muted">
          No topics found.
        </Command.Empty>
        {nav.map((cat) => (
          <Command.Group
            key={cat.slug}
            heading={cat.title}
            className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted"
          >
            {cat.docs.map((d) => (
              <Command.Item
                key={d.url}
                value={d.url}
                keywords={[d.title, d.group ?? "", cat.title]}
                onSelect={() => {
                  onOpenChange(false);
                  router.push(d.url);
                }}
                className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm data-[selected=true]:bg-panel"
              >
                <FileText className="size-4 shrink-0 text-muted" aria-hidden />
                <span className="min-w-0 flex-1 truncate">{d.title}</span>
                {d.group && (
                  <span className="shrink-0 text-xs text-muted">{d.group}</span>
                )}
              </Command.Item>
            ))}
          </Command.Group>
        ))}
      </Command.List>
    </Command.Dialog>
  );
}
