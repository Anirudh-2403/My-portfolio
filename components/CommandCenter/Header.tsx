"use client";

import { Menu, Monitor } from "lucide-react";
import { useClock } from "@/hooks/useClock";

type Props = { onOpenNav: () => void; onOpenDesktop: () => void };

export function Header({ onOpenNav, onOpenDesktop }: Props) {
  const now = useClock();

  const time = now?.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const date = now?.toLocaleDateString([], {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });

  return (
    <header className="glass relative z-30 flex h-14 shrink-0 items-center justify-between gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr] border-x-0 border-t-0 px-3 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenNav}
          aria-label="Open navigation"
          className="grid size-9 shrink-0 place-items-center rounded-lg text-muted transition hover:bg-white/5 hover:text-fg lg:hidden"
        >
          <Menu className="size-5" />
        </button>

        <a href="#overview" className="flex shrink-0 items-center gap-2.5">
          <span aria-hidden className="grid size-7 place-items-center rounded-md border border-accent/40 bg-accent/10 font-mono text-[13px] font-medium text-accent">
            A
          </span>
          <span className="font-mono text-sm font-semibold">
            ANIRUDH<span className="text-accent">.OS</span>
          </span>
        </a>

        <span aria-hidden className="mx-1 hidden h-5 w-px bg-line-strong xl:block" />
        <span className="label-mono hidden truncate xl:block">Dashboard view</span>
      </div>

      <button
        type="button"
        onClick={onOpenDesktop}
        className="flex items-center gap-2 rounded-lg border border-accent/50 bg-accent/10 shrink-0 px-3 py-2 text-sm font-medium text-accent transition hover:bg-accent/20 sm:px-4"
      >
        <Monitor className="size-4" aria-hidden />
        Desktop view
      </button>

      <div className="hidden items-center justify-end gap-4 sm:flex">
        <div
          className="flex items-center gap-2"
          role="status"
          aria-label="System status: online"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/60 [animation-duration:2.4s]" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          <span className="label-mono hidden !text-muted md:block">System online</span>
        </div>

        <div
          className="hidden min-w-[7.5rem] text-right font-mono text-[13px] leading-tight text-muted sm:block"
          aria-hidden={!now}
        >
          <div className="tabular-nums text-fg">{time ?? "--:--:--"}</div>
          <div className="text-[13px] text-dim">{date ?? "---"}</div>
        </div>
      </div>
    </header>
  );
}
