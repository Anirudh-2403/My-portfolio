"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Keyboard, LayoutDashboard, Search } from "lucide-react";
import { apps } from "@/data/apps";
import type { AppId } from "@/data/apps";
import { profile } from "@/data/profile";
import { useClock } from "@/hooks/useClock";
import { cn } from "@/lib/cn";
import { CommandPalette, buildItems } from "./CommandPalette";
import { DesktopActionsCtx } from "./actions";
import { ProjectIntentProvider, useProjectIntent } from "./intent";
import { ShortcutsHelp } from "./ShortcutsHelp";
import { Window } from "./Window";
import { appContent } from "./apps";
import { WindowManagerProvider, useWindows } from "./WindowManager";
import type { WinState } from "./WindowManager";

function useMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return mobile;
}

function AppBody({ id }: { id: AppId }) {
  const Content = appContent[id];
  return <Content />;
}

function DesktopInner({ onExit }: { onExit: () => void }) {
  const { windows, focused, open, close, minimize, focus, toggleMax } = useWindows();
  const intent = useProjectIntent();
  const [overlay, setOverlay] = useState<"palette" | "help" | null>(null);
  const mobile = useMobile();
  const clock = useClock();
  const areaRef = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState({ w: 1200, h: 700 });
  const [selected, setSelected] = useState<AppId | null>(null);

  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const measure = () => setArea({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const launch = (id: AppId) => {
    open(id, area);
    setSelected(id);
  };

  // Greet desktop visitors with the Welcome window (once; mobile uses the launcher instead).
  const greeted = useRef(false);
  useEffect(() => {
    if (greeted.current || window.matchMedia("(max-width: 767px)").matches) return;
    const el = areaRef.current;
    if (!el || el.clientWidth === 0) return;
    greeted.current = true;
    open("welcome", { w: el.clientWidth, h: el.clientHeight });
  }, [open]);

  function dockClick(id: AppId) {
    const w = windows[id];
    if (!w) return launch(id);
    if (w.minimized) return open(id, area);
    if (focused === id) return minimize(id);
    focus(id);
  }

  // Global keyboard shortcuts.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOverlay((o) => (o === "palette" ? null : "palette"));
        return;
      }
      if (e.key === "?" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setOverlay("help");
        return;
      }
      if (!e.altKey || e.ctrlKey || e.metaKey || overlay) return;

      const visible = Object.values(windows)
        .filter((w): w is WinState => !!w && !w.minimized)
        .sort((a, b) => a.z - b.z);

      if (e.code === "Period") {
        if (visible.length > 1) {
          e.preventDefault();
          focus(visible[0].id);
        }
      } else if (focused && e.code === "KeyW") {
        e.preventDefault();
        close(focused);
      } else if (focused && e.code === "KeyM") {
        e.preventDefault();
        minimize(focused);
      } else if (focused && e.code === "Enter" && !mobile) {
        e.preventDefault();
        toggleMax(focused);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [windows, focused, overlay, mobile, close, minimize, focus, toggleMax]);

  const closeOverlay = () => setOverlay(null);
  const paletteItems = buildItems({
    openApp: launch,
    openProject: (slug) => {
      launch("projects");
      intent.show(slug);
    },
    showHelp: () => setOverlay("help"),
    exit: onExit,
  });

  const list = Object.values(windows).filter((w): w is WinState => !!w);

  return (
    <DesktopActionsCtx.Provider value={{ launch, exit: onExit, search: () => setOverlay("palette") }}>
    <div className="os-backdrop flex h-full flex-col">
      <main
        id="main"
        ref={areaRef}
        className="relative min-h-0 flex-1 overflow-hidden"
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) setSelected(null);
        }}
      >
        <h1 className="sr-only">ANIRUDH.OS Desktop</h1>
        <div className="absolute inset-x-0 top-0 z-[5] flex h-12 items-center gap-2 px-3 sm:px-5">
          <span className="pointer-events-none truncate font-mono text-[13px] text-dim">
            <span className="text-accent">●</span> ANIRUDH.OS<span className="hidden sm:inline"> · Desktop</span>
          </span>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setOverlay("palette")}
              className="flex items-center gap-2 rounded-lg border border-line-strong px-2.5 py-1.5 text-[13px] text-muted transition hover:border-accent/50 hover:text-fg"
            >
              <Search className="size-3.5" aria-hidden />
              <span className="sr-only sm:not-sr-only">Search</span>
              <span className="sr-only"> apps and projects</span>
              <kbd aria-hidden className="hidden rounded border border-line-strong px-1 font-mono text-[13px] text-dim lg:inline">Ctrl K</kbd>
            </button>
            <button
              type="button"
              onClick={() => setOverlay("help")}
              aria-label="Keyboard shortcuts"
              className="hidden size-8 place-items-center rounded-lg border border-line-strong text-muted transition hover:border-accent/50 hover:text-fg md:grid"
            >
              <Keyboard className="size-3.5" aria-hidden />
            </button>
            <span suppressHydrationWarning className="hidden min-w-[3.5rem] text-right font-mono text-[13px] tabular-nums text-dim lg:block">
              {clock ? clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""}
            </span>
          </div>
        </div>

        <nav
          aria-label="Applications"
          className={cn(
            "absolute z-0",
            mobile
              ? "inset-x-0 top-12 grid grid-cols-3 gap-y-6 px-6 pt-4 sm:grid-cols-4"
              : "left-4 top-14 flex flex-col gap-2",
          )}
        >
          {apps.map((a) => {
            const Icon = a.icon;
            const isSel = selected === a.id;
            return (
              <button
                key={a.id}
                type="button"
                aria-label={`Open ${a.label}`}
                onClick={() => (mobile ? launch(a.id) : setSelected(a.id))}
                onDoubleClick={() => launch(a.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    launch(a.id);
                  }
                }}
                className={cn(
                  "group flex flex-col items-center gap-2 rounded-lg p-2 outline-none transition",
                  mobile ? "w-full" : "w-24",
                  isSel ? "bg-white/10 ring-1 ring-accent/40" : "hover:bg-white/5 focus-visible:bg-white/10",
                )}
              >
                <span
                  className={cn(
                    "grid place-items-center rounded-xl border border-line-strong bg-surface-2/90 text-accent transition group-hover:border-accent/50",
                    mobile ? "size-16" : "size-12",
                  )}
                >
                  <Icon className={mobile ? "size-7" : "size-6"} aria-hidden />
                </span>
                <span className="text-[13px] font-medium text-fg/90">{a.label}</span>
              </button>
            );
          })}
        </nav>

        {!mobile && list.length === 0 && (
          <p className="label-mono pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2">
            double-click an icon to open it · Ctrl K to search
          </p>
        )}

        <AnimatePresence>
          {list.map((w) => (
            <Window key={w.id} win={w} area={area} focused={focused === w.id} mobile={mobile}>
              <AppBody id={w.id} />
            </Window>
          ))}
        </AnimatePresence>
      </main>

      <footer className="z-[1000] flex h-14 shrink-0 items-center gap-2 sm:gap-3 border-t border-line bg-surface/90 px-3 backdrop-blur-md">
        <button
          type="button"
          onClick={onExit}
          className="flex shrink-0 items-center gap-2 rounded-lg border border-line-strong p-2 text-[13px] sm:px-3 font-medium transition hover:border-accent/50 hover:bg-white/5"
        >
          <LayoutDashboard className="size-4 text-accent" aria-hidden />
          <span className="hidden sm:inline">Dashboard view</span>
        </button>

        {/* Dock pill */}
        <div
          role="toolbar"
          aria-label="Dock"
          className="mx-auto flex min-w-0 items-center gap-0.5 sm:gap-1 rounded-2xl border border-white/10 bg-white/5 px-1.5 py-1 backdrop-blur-xl"
        >
          {apps.map((a) => {
            const Icon = a.icon;
            const w = windows[a.id];
            const isActive = focused === a.id;
            return (
              <button
                key={a.id}
                type="button"
                title={a.label}
                aria-label={`${a.label}${w ? (w.minimized ? " (minimized)" : " (open)") : ""}`}
                onClick={() => dockClick(a.id)}
                className={cn(
                  "relative grid size-8 shrink-0 place-items-center rounded-xl sm:size-10 transition-all duration-150",
                  isActive
                    ? "bg-accent/15 text-accent scale-110"
                    : "text-muted hover:bg-white/10 hover:text-fg hover:scale-105",
                )}
              >
                <Icon className="size-5" aria-hidden />
                {w && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-1 rounded-full transition-all duration-150",
                      w.minimized
                        ? "w-1 bg-accent/40"
                        : isActive
                          ? "w-4 bg-accent"
                          : "w-1.5 bg-accent/60",
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>

        <span className="label-mono hidden w-[8.5rem] justify-end md:flex">{profile.name}</span>
      </footer>

      {overlay === "palette" && <CommandPalette items={paletteItems} onClose={closeOverlay} />}
      {overlay === "help" && <ShortcutsHelp onClose={closeOverlay} />}
    </div>
    </DesktopActionsCtx.Provider>
  );
}

export function Desktop({ onExit }: { onExit: () => void }) {
  return (
    <WindowManagerProvider>
      <ProjectIntentProvider>
        <DesktopInner onExit={onExit} />
      </ProjectIntentProvider>
    </WindowManagerProvider>
  );
}
