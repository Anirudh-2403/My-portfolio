"use client";

import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import * as m from "motion/react-m";
import { Maximize2, Minimize2 } from "lucide-react";
import { appMap } from "@/data/apps";
import { cn } from "@/lib/cn";
import { useWindows } from "./WindowManager";
import type { WinState } from "./WindowManager";

type Edge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

const edgeStyles: Record<Edge, string> = {
  n: "left-2 right-2 top-0 h-1.5 cursor-ns-resize",
  s: "bottom-0 left-2 right-2 h-1.5 cursor-ns-resize",
  e: "bottom-2 right-0 top-2 w-1.5 cursor-ew-resize",
  w: "bottom-2 left-0 top-2 w-1.5 cursor-ew-resize",
  ne: "right-0 top-0 size-4 cursor-nesw-resize",
  nw: "left-0 top-0 size-4 cursor-nwse-resize",
  se: "bottom-0 right-0 size-4 cursor-nwse-resize",
  sw: "bottom-0 left-0 size-4 cursor-nesw-resize",
};

interface Props {
  win: WinState;
  area: { w: number; h: number };
  focused: boolean;
  mobile?: boolean;
  children: ReactNode;
}

export function Window({ win, area, focused, mobile = false, children }: Props) {
  const fill = mobile || win.maximized;
  const { close, minimize, focus, toggleMax, setBounds } = useWindows();
  const def = appMap[win.id];
  const Icon = def.icon;
  const drag = useRef<{ px: number; py: number; x: number; y: number } | null>(null);

  const clampX = (x: number, w: number) => Math.min(Math.max(x, 80 - w), area.w - 80);
  const clampY = (y: number) => Math.min(Math.max(y, 0), area.h - 40);

  function onTitleDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0 || fill) return;
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { px: e.clientX, py: e.clientY, x: win.x, y: win.y };
  }
  function onTitleMove(e: ReactPointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d) return;
    setBounds(win.id, {
      x: clampX(d.x + e.clientX - d.px, win.w),
      y: clampY(d.y + e.clientY - d.py),
    });
  }
  function onTitleUp(e: ReactPointerEvent<HTMLDivElement>) {
    drag.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  }

  function startResize(edge: Edge) {
    return (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 || fill) return;
      e.stopPropagation();
      focus(win.id);
      const target = e.currentTarget;
      target.setPointerCapture(e.pointerId);
      const start = { px: e.clientX, py: e.clientY, ...win };
      const min = def.minSize;

      const move = (ev: PointerEvent) => {
        const dx = ev.clientX - start.px;
        const dy = ev.clientY - start.py;
        let { x, y, w, h } = start;
        if (edge.includes("e")) w = Math.max(min.w, start.w + dx);
        if (edge.includes("s")) h = Math.max(min.h, start.h + dy);
        if (edge.includes("w")) {
          w = Math.max(min.w, start.w - dx);
          x = start.x + (start.w - w);
        }
        if (edge.includes("n")) {
          h = Math.max(min.h, start.h - dy);
          y = Math.max(0, start.y + (start.h - h));
          h = start.y + start.h - y;
        }
        setBounds(win.id, { x, y, w, h });
      };
      const up = (ev: PointerEvent) => {
        target.removeEventListener("pointermove", move);
        target.removeEventListener("pointerup", up);
        target.removeEventListener("pointercancel", up);
        if (target.hasPointerCapture(ev.pointerId)) target.releasePointerCapture(ev.pointerId);
      };
      target.addEventListener("pointermove", move);
      target.addEventListener("pointerup", up);
      target.addEventListener("pointercancel", up);
    };
  }

  const frame = fill
    ? { left: 0, top: 0, width: area.w, height: area.h }
    : { left: win.x, top: win.y, width: win.w, height: win.h };

  return (
    <m.section
      role="dialog"
      aria-label={def.label}
      aria-hidden={win.minimized || undefined}
      data-window={win.id}
      data-focused={focused || undefined}
      onPointerDownCapture={() => focus(win.id)}
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      animate={
        win.minimized
          ? { opacity: 0, scale: 0.9, y: 40 }
          : { opacity: 1, scale: 1, y: 0 }
      }
      exit={{ opacity: 0, scale: 0.94, y: 8 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      style={{ ...frame, zIndex: win.z, pointerEvents: win.minimized ? "none" : "auto" }}
      className={cn(
        "absolute flex flex-col overflow-hidden border bg-surface/[0.97] shadow-window backdrop-blur-xl",
        fill ? "rounded-none" : "rounded-xl",
        focused ? "border-line-strong" : "border-line opacity-95",
      )}
    >
      <div
        onPointerDown={onTitleDown}
        onPointerMove={onTitleMove}
        onPointerUp={onTitleUp}
        onPointerCancel={onTitleUp}
        onDoubleClick={() => !mobile && toggleMax(win.id)}
        className={cn(
          "flex h-10 shrink-0 touch-none select-none items-center gap-2 border-b border-line bg-surface-2/80 px-3",
          fill ? "cursor-default" : "cursor-grab active:cursor-grabbing",
        )}
      >
        {/* Traffic-light controls — left side */}
        {/* Each button is a 28px (mobile 36px) hit area around a 14px dot. */}
        <div className="group/tl flex items-center">
          <button
            type="button"
            aria-label={`Close ${def.label}`}
            onClick={() => close(win.id)}
            className="group/b grid size-9 shrink-0 place-items-center sm:size-7"
          >
            <span aria-hidden className="grid size-3.5 place-items-center rounded-full bg-red-500/70 text-[9px] font-bold leading-none text-red-950 transition group-hover/b:bg-red-500">
              <span className="opacity-0 group-hover/tl:opacity-100">×</span>
            </span>
          </button>
          <button
            type="button"
            aria-label={`Minimize ${def.label}`}
            onClick={() => minimize(win.id)}
            className="group/b grid size-9 shrink-0 place-items-center sm:size-7"
          >
            <span aria-hidden className="grid size-3.5 place-items-center rounded-full bg-yellow-400/70 text-[9px] font-bold leading-none text-yellow-950 transition group-hover/b:bg-yellow-400">
              <span className="opacity-0 group-hover/tl:opacity-100">−</span>
            </span>
          </button>
          {!mobile && (
          <button
            type="button"
            aria-label={win.maximized ? `Restore ${def.label}` : `Maximize ${def.label}`}
            onClick={() => toggleMax(win.id)}
            className="group/b grid size-7 shrink-0 place-items-center"
          >
            <span aria-hidden className="grid size-3.5 place-items-center rounded-full bg-accent/60 transition group-hover/b:bg-accent">
              <span className="opacity-0 group-hover/tl:opacity-100">
                {win.maximized ? <Minimize2 className="size-2 text-lime-950" /> : <Maximize2 className="size-2 text-lime-950" />}
              </span>
            </span>
          </button>
          )}
        </div>
        {/* App icon + title centred */}
        <div className="flex flex-1 items-center justify-center gap-1.5 overflow-hidden">
          <Icon className={cn("size-3.5 shrink-0", focused ? "text-accent" : "text-dim")} aria-hidden />
          <h2 className="label-mono truncate !text-fg/70">{def.label}</h2>
        </div>
        {/* spacer to balance the left traffic lights */}
        <div className={cn("shrink-0", mobile ? "w-[4.5rem]" : "w-[5.25rem]")} aria-hidden />
      </div>

      <div tabIndex={0} className="scroll-pane min-h-0 flex-1 overflow-auto focus-visible:outline-offset-[-2px]">
        {children}
      </div>

      {!fill &&
        (Object.keys(edgeStyles) as Edge[]).map((edge) => (
          <div
            key={edge}
            aria-hidden
            onPointerDown={startResize(edge)}
            className={cn("absolute z-10 touch-none", edgeStyles[edge])}
          />
        ))}
    </m.section>
  );
}
