"use client";

import { ArrowRight, FileText, LayoutDashboard, MousePointerClick, Search, SquareTerminal } from "lucide-react";
import { profile } from "@/data/profile";
import { useDesktopActions } from "../actions";

export function WelcomeApp() {
  const { launch, exit, search } = useDesktopActions();

  return (
    <div className="space-y-6 p-5 sm:p-7">
      <header>
        <p className="label-mono mb-1.5 !text-accent">&gt; desktop view</p>
        <h3 className="text-2xl font-medium tracking-tight">Welcome to ANIRUDH.OS</h3>
        <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-fg/90">
          You&rsquo;re in the interactive desktop. Each of my projects and details lives in its own
          app window, so open what you want, move it around and keep several side by side.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-accent/40 bg-accent/[0.06] p-4">
          <p className="flex items-center gap-2 text-sm font-medium text-accent">
            <MousePointerClick className="size-4" aria-hidden /> Desktop view
            <span className="rounded-full border border-accent/40 px-2 py-px font-mono text-[13px] font-normal">you are here</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Open apps from the icons or the dock. Drag, resize, minimise and maximise windows.
          </p>
        </div>
        <div className="rounded-xl border border-line-strong p-4">
          <p className="flex items-center gap-2 text-sm font-medium">
            <LayoutDashboard className="size-4 text-muted" aria-hidden /> Dashboard view
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            The classic scrolling page: everything in one view, quickest for a first look.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => launch("projects")}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition hover:brightness-110"
        >
          Open projects <ArrowRight className="size-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => launch("resume")}
          className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-sm font-medium transition hover:border-accent/50 hover:bg-white/5"
        >
          <FileText className="size-4" aria-hidden /> View résumé
        </button>
        <button
          type="button"
          onClick={exit}
          className="text-sm text-muted underline-offset-4 transition hover:text-fg hover:underline"
        >
          Back to Dashboard view
        </button>
      </div>

      <ul className="space-y-2 border-t border-line pt-5 text-sm text-muted">
        <li className="flex items-center gap-2.5">
          <Search className="size-4 shrink-0 text-accent" aria-hidden />
          <span>
            Press <kbd className="rounded border border-line-strong px-1.5 font-mono text-[13px] text-fg">Ctrl K</kbd> or{" "}
            <button type="button" onClick={search} className="text-fg underline underline-offset-4 hover:text-accent">
              search
            </button>{" "}
            to jump to any app or project.
          </span>
        </li>
        <li className="flex items-center gap-2.5">
          <SquareTerminal className="size-4 shrink-0 text-accent" aria-hidden />
          <span>
            Try the{" "}
            <button type="button" onClick={() => launch("terminal")} className="text-fg underline underline-offset-4 hover:text-accent">
              Terminal
            </button>{" "}
            and type <code className="font-mono text-fg">help</code>.
          </span>
        </li>
      </ul>

      <p className="font-mono text-[13px] text-dim">{profile.name} · {profile.descriptor.join(" · ")}</p>
    </div>
  );
}
