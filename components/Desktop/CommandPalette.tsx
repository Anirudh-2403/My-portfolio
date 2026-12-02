"use client";

import { useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { LucideIcon } from "lucide-react";
import { FolderOpen, Keyboard, LayoutDashboard, Search } from "lucide-react";
import { apps } from "@/data/apps";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import { useModal } from "./useModal";

export interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  icon: LucideIcon;
  keywords: string;
  run: () => void;
}

export function buildItems(h: {
  openApp: (id: (typeof apps)[number]["id"]) => void;
  openProject: (slug: string) => void;
  showHelp: () => void;
  exit: () => void;
}): PaletteItem[] {
  return [
    ...apps.map((a) => ({
      id: `app-${a.id}`,
      label: `Open ${a.label}`,
      hint: "App",
      icon: a.icon,
      keywords: a.label,
      run: () => h.openApp(a.id),
    })),
    ...projects.map((p) => ({
      id: `project-${p.slug}`,
      label: p.name,
      hint: "Project",
      icon: FolderOpen,
      keywords: `${p.summary} ${p.category} ${p.tech.join(" ")}`,
      run: () => h.openProject(p.slug),
    })),
    {
      id: "act-help",
      label: "Keyboard shortcuts",
      hint: "Action",
      icon: Keyboard,
      keywords: "help keys shortcuts",
      run: h.showHelp,
    },
    {
      id: "act-exit",
      label: "Back to Dashboard view",
      hint: "Action",
      icon: LayoutDashboard,
      keywords: "exit home overview switch mode",
      run: h.exit,
    },
  ];
}

export function CommandPalette({ items, onClose }: { items: PaletteItem[]; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  useModal(panel, onClose);

  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return items;
    return items.filter((i) => {
      const hay = `${i.label} ${i.hint} ${i.keywords}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [items, query]);

  const active = Math.min(index, Math.max(0, results.length - 1));

  function choose(item: PaletteItem | undefined) {
    if (!item) return;
    onClose();
    // Run after the modal restores focus so the action's own focus wins.
    window.setTimeout(item.run, 0);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((active + 1) % Math.max(1, results.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((active - 1 + results.length) % Math.max(1, results.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(results[active]);
    }
  }

  return (
    <div className="fixed inset-0 z-[1100] flex items-start justify-center p-4 pt-[12vh]">
      <button
        type="button"
        aria-label="Close search"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-window"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-4 shrink-0 text-dim" aria-hidden />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[active] ? `palette-${results[active].id}` : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search apps, projects, actions"
            autoComplete="off"
            spellCheck={false}
            className="h-12 min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-dim sm:text-sm"
          />
          <kbd className="hidden rounded-md border border-line-strong px-1.5 py-0.5 font-mono text-[13px] text-dim sm:block">
            Esc
          </kbd>
        </div>

        <ul id="palette-list" role="listbox" aria-label="Results" className="scroll-pane max-h-[50vh] overflow-y-auto p-2">
          {results.map((item, i) => {
            const Icon = item.icon;
            return (
              <li
                key={item.id}
                id={`palette-${item.id}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setIndex(i)}
                onClick={() => choose(item)}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm",
                  i === active ? "bg-white/[0.08] text-fg" : "text-muted",
                )}
              >
                <Icon className={cn("size-4 shrink-0", i === active ? "text-accent" : "text-dim")} aria-hidden />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                <span className="font-mono text-[13px] text-dim">{item.hint}</span>
              </li>
            );
          })}
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results for “{query}”.</li>}
        </ul>
      </div>
    </div>
  );
}
