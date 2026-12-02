"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { useModal } from "./useModal";

export const shortcuts: { keys: string[]; label: string }[] = [
  { keys: ["Ctrl / ⌘", "K"], label: "Search apps and projects" },
  { keys: ["?"], label: "Show this help" },
  { keys: ["Alt", "W"], label: "Close the focused window" },
  { keys: ["Alt", "M"], label: "Minimize the focused window" },
  { keys: ["Alt", "Enter"], label: "Maximize or restore the focused window" },
  { keys: ["Alt", "."], label: "Switch to the next window" },
  { keys: ["Esc"], label: "Close this panel or the search" },
];

export function ShortcutsHelp({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  useModal(panel, onClose);

  return (
    <div className="fixed inset-0 z-[1100] grid place-items-center p-4">
      <button
        type="button"
        aria-label="Close shortcuts"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-title"
        className="relative w-full max-w-md rounded-2xl border border-line-strong bg-surface shadow-window"
      >
        <div className="flex items-center border-b border-line px-5 py-3">
          <h2 id="shortcuts-title" className="label-mono !text-accent">
            Keyboard shortcuts
          </h2>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close shortcuts"
            className="ml-auto grid size-8 place-items-center rounded-lg text-muted hover:bg-white/10 hover:text-fg"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <dl className="divide-y divide-line px-5">
          {shortcuts.map((s) => (
            <div key={s.label} className="flex items-center justify-between gap-4 py-3">
              <dt className="text-sm text-fg/90">{s.label}</dt>
              <dd className="flex shrink-0 items-center gap-1">
                {s.keys.map((k) => (
                  <kbd
                    key={k}
                    className="rounded-md border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[13px] text-muted"
                  >
                    {k}
                  </kbd>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="px-5 py-3 font-mono text-[13px] text-dim">Terminal: Tab completes, ↑/↓ history, Ctrl+L clears.</p>
      </div>
    </div>
  );
}
