"use client";

import { useEffect } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Download, X } from "lucide-react";
import { navItems } from "./nav";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

type Props = {
  active: string;
  open: boolean;
  onClose: () => void;
};

function NavList({ active, onNavigate }: { active: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Sections" className="flex flex-col gap-0.5">
      {navItems.map(({ id, label, icon: Icon }, i) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            onClick={onNavigate}
            aria-current={isActive ? "location" : undefined}
            className={cn(
              "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
              isActive
                ? "bg-white/[0.06] text-fg"
                : "text-muted hover:bg-white/[0.03] hover:text-fg",
            )}
          >
            {isActive && (
              <m.span
                layoutId="nav-active"
                aria-hidden
                className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-accent"
              />
            )}
            <Icon
              className={cn("size-4 transition", isActive ? "text-accent" : "text-dim group-hover:text-muted")}
              aria-hidden
            />
            <span className="flex-1">{label}</span>
            <span className="font-mono text-[13px] text-dim">{String(i + 1).padStart(2, "0")}</span>
          </a>
        );
      })}
    </nav>
  );
}

function SidebarFooter() {
  return (
    <div className="mt-auto space-y-3 border-t border-line pt-4">
      <a
        href={profile.resumePath}
        download
        className="flex items-center justify-between gap-2 rounded-lg border border-line-strong px-3 py-2.5 text-sm text-fg transition hover:border-accent/50 hover:bg-accent/[0.06]"
      >
        <span>Download résumé</span>
        <Download className="size-4 text-accent" aria-hidden />
      </a>
      <p className="label-mono !normal-case !tracking-normal">
        {profile.languages
          .map((l) => ("level" in l ? `${l.name} (${l.level})` : l.name))
          .join(" · ")}
      </p>
    </div>
  );
}

export function Sidebar({ active, open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      {/* Desktop: fixed column */}
      <aside className="glass hidden w-60 shrink-0 flex-col border-y-0 border-l-0 p-4 lg:flex">
        <p className="label-mono mb-3 px-3">Navigate</p>
        <NavList active={active} />
        <SidebarFooter />
      </aside>

      {/* Mobile / tablet: slide-over drawer */}
      <AnimatePresence>
        {open && (
          <>
            <m.button
              type="button"
              aria-label="Close navigation"
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <m.aside
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-line bg-surface p-4 lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between px-3">
                <span className="label-mono">Navigate</span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation"
                  className="grid size-8 place-items-center rounded-lg text-muted hover:bg-white/5 hover:text-fg"
                >
                  <X className="size-4" />
                </button>
              </div>
              <NavList active={active} onNavigate={onClose} />
              <SidebarFooter />
            </m.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
