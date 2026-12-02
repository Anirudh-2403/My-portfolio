"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, FolderOpen, Search } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { ProjectDetail } from "@/components/CommandCenter/ProjectDetail";
import { cn } from "@/lib/cn";
import { useProjectIntent } from "../intent";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))] as const;

function matches(p: Project, q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  return [p.name, p.summary, p.category, ...p.tech].some((v) => v.toLowerCase().includes(s));
}

/**
 * Two-pane explorer. Layout responds to the window's own width (container
 * query), so it stays usable when the window is resized or on mobile.
 */
export function ProjectsApp() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const intent = useProjectIntent();
  const [selected, setSelected] = useState<string | null>(intent.slug);

  // Palette requests ("show this project"): apply once per request, during render.
  const [seenNonce, setSeenNonce] = useState(intent.nonce);
  if (seenNonce !== intent.nonce) {
    setSeenNonce(intent.nonce);
    if (intent.slug) {
      setSelected(intent.slug);
      setQuery("");
      setCategory("All");
    }
  }

  const visible = useMemo(
    () => projects.filter((p) => (category === "All" || p.category === category) && matches(p, query)),
    [query, category],
  );

  // Wide layout always shows a detail pane: fall back to the first visible project.
  const current = visible.find((p) => p.slug === selected) ?? visible[0] ?? null;
  const narrowDetail = selected !== null && visible.some((p) => p.slug === selected);

  return (
    <div className="@container flex h-full min-h-0">
      <aside
        aria-label="Projects list"
        className={cn(
          "flex min-h-0 w-full shrink-0 flex-col border-r border-line bg-surface-2/40 @2xl:w-72",
          narrowDetail ? "hidden @2xl:flex" : "flex",
        )}
      >
        <div className="space-y-3 border-b border-line p-3">
          <label className="relative block">
            <span className="sr-only">Search projects</span>
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-dim" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech"
              className="w-full rounded-lg border border-line bg-bg/60 py-2 pl-8 pr-3 text-base text-fg outline-none placeholder:text-dim focus:border-accent/50 sm:text-sm"
            />
          </label>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-md border px-2 py-1 font-mono text-[13px] transition",
                  category === c
                    ? "border-accent/50 bg-accent/10 text-accent"
                    : "border-line text-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <ul className="scroll-pane min-h-0 flex-1 overflow-y-auto p-2">
          {visible.map((p) => {
            const active = current?.slug === p.slug;
            return (
              <li key={p.slug}>
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => setSelected(p.slug)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-lg p-2.5 text-left transition",
                    active ? "bg-white/[0.07] ring-1 ring-accent/30" : "hover:bg-white/5",
                  )}
                >
                  <FolderOpen className={cn("mt-0.5 size-4 shrink-0", active ? "text-accent" : "text-dim")} aria-hidden />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium">{p.name}</span>
                    <span className="mt-0.5 block truncate font-mono text-[13px] text-dim">{p.tech.join(" · ")}</span>
                  </span>
                </button>
              </li>
            );
          })}
          {visible.length === 0 && (
            <li className="p-4 text-center text-sm text-muted">
              No projects match.
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="mt-2 block w-full text-accent hover:underline"
              >
                Clear filters
              </button>
            </li>
          )}
        </ul>

        <p className="border-t border-line px-3 py-2 font-mono text-[13px] text-dim">
          {visible.length} of {projects.length} projects
        </p>
      </aside>

      <section
        aria-label="Project details"
        tabIndex={0}
        className={cn("scroll-pane min-w-0 flex-1 overflow-y-auto focus-visible:outline-offset-[-2px]", narrowDetail ? "block" : "hidden @2xl:block")}
      >
        {current ? (
          <>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-sm text-muted hover:text-fg @2xl:hidden"
            >
              <ArrowLeft className="size-4" aria-hidden /> All projects
            </button>
            <ProjectDetail project={current} />
          </>
        ) : (
          <p className="grid h-full place-items-center p-8 text-sm text-muted">No project selected.</p>
        )}
      </section>
    </div>
  );
}
