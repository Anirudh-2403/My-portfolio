"use client";

import { createContext, useCallback, useContext, useMemo, useReducer } from "react";
import type { ReactNode } from "react";
import { appMap } from "@/data/apps";
import type { AppId } from "@/data/apps";

export interface Bounds {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface WinState extends Bounds {
  id: AppId;
  z: number;
  minimized: boolean;
  maximized: boolean;
  /** Bounds to return to when restoring from maximized. */
  restore: Bounds | null;
}

interface State {
  windows: Partial<Record<AppId, WinState>>;
  topZ: number;
  /** Focused window id (null when none or all minimized). */
  focused: AppId | null;
  opened: number;
}

type Action =
  | { type: "open"; id: AppId; area: { w: number; h: number } }
  | { type: "close"; id: AppId }
  | { type: "minimize"; id: AppId }
  | { type: "focus"; id: AppId }
  | { type: "toggleMax"; id: AppId }
  | { type: "setBounds"; id: AppId; bounds: Partial<Bounds> };

function topVisible(windows: State["windows"]): AppId | null {
  const list = Object.values(windows).filter((w): w is WinState => !!w && !w.minimized);
  if (!list.length) return null;
  return list.sort((a, b) => b.z - a.z)[0].id;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "open": {
      const existing = state.windows[action.id];
      const z = state.topZ + 1;
      if (existing) {
        return {
          ...state,
          topZ: z,
          focused: action.id,
          windows: { ...state.windows, [action.id]: { ...existing, minimized: false, z } },
        };
      }
      const def = appMap[action.id];
      const w = Math.min(def.defaultSize.w, action.area.w - 24);
      const h = Math.min(def.defaultSize.h, action.area.h - 24);
      const step = state.opened % 6;
      const x = Math.max(12, Math.min(action.area.w - w - 12, 120 + step * 32));
      const y = Math.max(12, Math.min(action.area.h - h - 12, 48 + step * 32));
      return {
        ...state,
        topZ: z,
        focused: action.id,
        opened: state.opened + 1,
        windows: {
          ...state.windows,
          [action.id]: { id: action.id, x, y, w, h, z, minimized: false, maximized: false, restore: null },
        },
      };
    }
    case "close": {
      const windows = { ...state.windows };
      delete windows[action.id];
      return { ...state, windows, focused: topVisible(windows) };
    }
    case "minimize": {
      const win = state.windows[action.id];
      if (!win) return state;
      const windows = { ...state.windows, [action.id]: { ...win, minimized: true } };
      return { ...state, windows, focused: topVisible(windows) };
    }
    case "focus": {
      const win = state.windows[action.id];
      if (!win || state.focused === action.id) return state;
      const z = state.topZ + 1;
      return {
        ...state,
        topZ: z,
        focused: action.id,
        windows: { ...state.windows, [action.id]: { ...win, z } },
      };
    }
    case "toggleMax": {
      const win = state.windows[action.id];
      if (!win) return state;
      const z = state.topZ + 1;
      const next: WinState = win.maximized
        ? { ...win, ...(win.restore ?? {}), maximized: false, restore: null, z }
        : {
            ...win,
            maximized: true,
            restore: { x: win.x, y: win.y, w: win.w, h: win.h },
            z,
          };
      return {
        ...state,
        topZ: z,
        focused: action.id,
        windows: { ...state.windows, [action.id]: next },
      };
    }
    case "setBounds": {
      const win = state.windows[action.id];
      if (!win) return state;
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...win, ...action.bounds } },
      };
    }
  }
}

const initial: State = { windows: {}, topZ: 10, focused: null, opened: 0 };

interface Ctx {
  windows: Partial<Record<AppId, WinState>>;
  focused: AppId | null;
  open: (id: AppId, area: { w: number; h: number }) => void;
  close: (id: AppId) => void;
  minimize: (id: AppId) => void;
  focus: (id: AppId) => void;
  toggleMax: (id: AppId) => void;
  setBounds: (id: AppId, bounds: Partial<Bounds>) => void;
}

const WindowCtx = createContext<Ctx | null>(null);

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);

  const open = useCallback((id: AppId, area: { w: number; h: number }) => dispatch({ type: "open", id, area }), []);
  const close = useCallback((id: AppId) => dispatch({ type: "close", id }), []);
  const minimize = useCallback((id: AppId) => dispatch({ type: "minimize", id }), []);
  const focus = useCallback((id: AppId) => dispatch({ type: "focus", id }), []);
  const toggleMax = useCallback((id: AppId) => dispatch({ type: "toggleMax", id }), []);
  const setBounds = useCallback(
    (id: AppId, bounds: Partial<Bounds>) => dispatch({ type: "setBounds", id, bounds }),
    [],
  );

  const value = useMemo(
    () => ({ windows: state.windows, focused: state.focused, open, close, minimize, focus, toggleMax, setBounds }),
    [state.windows, state.focused, open, close, minimize, focus, toggleMax, setBounds],
  );

  return <WindowCtx.Provider value={value}>{children}</WindowCtx.Provider>;
}

export function useWindows() {
  const ctx = useContext(WindowCtx);
  if (!ctx) throw new Error("useWindows must be used inside WindowManagerProvider");
  return ctx;
}
