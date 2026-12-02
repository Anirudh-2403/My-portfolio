"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { complete, prompt, run, welcome } from "@/lib/terminal";
import type { Line } from "@/lib/terminal";
import { cn } from "@/lib/cn";

const kindClass: Record<Line["kind"], string> = {
  in: "text-fg",
  out: "text-fg/85",
  err: "text-red-400",
  head: "font-semibold text-accent",
  dim: "text-dim",
};

export function TerminalApp() {
  const [lines, setLines] = useState<Line[]>(welcome);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  function submit() {
    const input = value;
    const echo: Line = { kind: "in", text: `${prompt} ${input}` };
    if (!input.trim()) {
      setLines((l) => [...l, echo]);
      return;
    }
    const result = run(input);
    setHistory((h) => [...h, input]);
    setCursor(null);
    setValue("");
    setLines((l) => (result.clear ? [] : [...l, echo, ...result.lines]));
    if (result.open) window.open(result.open, "_blank", "noopener,noreferrer");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor === null) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue("");
      } else {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const { value: v, options } = complete(value);
      if (options.length > 1) {
        setLines((l) => [
          ...l,
          { kind: "in", text: `${prompt} ${value}` },
          { kind: "dim", text: options.join("  ") },
        ]);
      }
      setValue(v);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  }

  return (
    <div
      className="min-h-full bg-bg/60 p-4 font-mono text-[13px] leading-relaxed"
      onClick={() => {
        if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
      }}
    >
      <div role="log" aria-live="polite" aria-label="Terminal output">
        {lines.map((l, i) => (
          <div key={i} className={cn("min-h-[1.4em] whitespace-pre-wrap break-words", kindClass[l.kind])}>
            {l.text}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <label htmlFor="term-input" className="shrink-0 text-accent">
          {prompt}
        </label>
        <input
          id="term-input"
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-base text-fg caret-accent outline-none sm:text-[13px]"
        />
      </div>
      <div ref={endRef} />
    </div>
  );
}
