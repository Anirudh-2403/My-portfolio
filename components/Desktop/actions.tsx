"use client";

import { createContext, useContext } from "react";
import type { AppId } from "@/data/apps";

/** Desktop-level actions that app windows (e.g. Welcome) can call. */
export interface DesktopActions {
  launch: (id: AppId) => void;
  exit: () => void;
  search: () => void;
}

export const DesktopActionsCtx = createContext<DesktopActions | null>(null);

export function useDesktopActions() {
  const ctx = useContext(DesktopActionsCtx);
  if (!ctx) throw new Error("useDesktopActions must be used inside Desktop");
  return ctx;
}
