"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

/** Lets the palette tell the Projects app which project to show. */
interface ProjectIntent {
  slug: string | null;
  nonce: number;
  show: (slug: string) => void;
}

const Ctx = createContext<ProjectIntent | null>(null);

export function ProjectIntentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ slug: string | null; nonce: number }>({ slug: null, nonce: 0 });
  const value = useMemo(
    () => ({ ...state, show: (slug: string) => setState((s) => ({ slug, nonce: s.nonce + 1 })) }),
    [state],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProjectIntent() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useProjectIntent must be used inside ProjectIntentProvider");
  return ctx;
}
