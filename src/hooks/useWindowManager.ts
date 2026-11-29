"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import type { WindowState } from "@/constants/portfolio";

type DragState = { startX: number; startY: number; origX: number; origY: number } | null;

/** Height of the desktop menu bar; a window's top edge can't be dragged above it. */
const MENU_BAR_HEIGHT = 28;
/** Space kept clear at the bottom of the screen so the title bar stays above the dock. */
const BOTTOM_RESERVED_PX = 110;
/** How much of the window stays on screen when dragged off the left or right edge. */
const MIN_VISIBLE_PX = 80;

interface UseWindowManagerConfig {
  defaultWidth: number;
  defaultHeight?: number;
  isMobile: boolean;
  mounted: boolean;
  initialState?: WindowState;
  initialOffset?: { x: number; y: number };
}

interface UseWindowManagerReturn {
  state: WindowState;
  setState: React.Dispatch<React.SetStateAction<WindowState>>;
  offset: { x: number; y: number };
  ref: React.RefObject<HTMLDivElement>;
  minimize: () => string;
  maximize: () => void;
  restore: () => void;
  close: () => void;
  open: () => void;
  resetPosition: () => void;
  handleDragStart: (e: React.MouseEvent) => void;
  getWindowStyle: () => React.CSSProperties;
}

export function useWindowManager(config: UseWindowManagerConfig): UseWindowManagerReturn {
  const { defaultWidth, isMobile, mounted, initialState = "closed", initialOffset } = config;

  const [state, setState] = useState<WindowState>(initialState);
  const [offset, setOffset] = useState(initialOffset ?? { x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState>(null);
  const isInitialRenderRef = useRef(true);

  useEffect(() => {
    isInitialRenderRef.current = false;
  }, []);

  const handleDragStart = useCallback(
    (e: React.MouseEvent) => {
      if (state === "maximized") return;
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origX: offset.x,
        origY: offset.y,
      };
      // Where the window sits when the drag starts, used to keep it reachable:
      // the title bar (the only drag handle) must never slide under the menu
      // bar or off the bottom, and some of the window must stay on screen
      // horizontally, or there'd be no way to grab it again.
      const rect = ref.current?.getBoundingClientRect();
      const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
      const onMove = (ev: MouseEvent) => {
        if (!dragRef.current) return;
        let dx = ev.clientX - dragRef.current.startX;
        let dy = ev.clientY - dragRef.current.startY;
        if (rect) {
          dx = clamp(dx, MIN_VISIBLE_PX - rect.right, window.innerWidth - MIN_VISIBLE_PX - rect.left);
          dy = clamp(dy, MENU_BAR_HEIGHT - rect.top, window.innerHeight - BOTTOM_RESERVED_PX - rect.top);
        }
        setOffset({
          x: dragRef.current.origX + dx,
          y: dragRef.current.origY + dy,
        });
      };
      const onUp = () => {
        dragRef.current = null;
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
      };
      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    },
    [state, offset]
  );

  const minimize = useCallback(() => {
    setState("minimized");
    return "minimized";
  }, []);

  const maximize = useCallback(() => {
    setState((prev) => (prev === "maximized" ? "open" : "maximized"));
  }, []);

  const restore = useCallback(() => {
    setState("open");
  }, []);

  const close = useCallback(() => {
    setState("closed");
  }, []);

  const open = useCallback(() => {
    setState("open");
  }, []);

  const resetPosition = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  const getWindowStyle = useCallback((): React.CSSProperties => {
    if (isMobile || state === "maximized") {
      return {
        position: "fixed",
        inset: 0,
        zIndex: 200,
        width: "100%",
        height: "100%",
        borderRadius: 0,
        animation: mounted && !isInitialRenderRef.current ? "windowOpen 0.25s ease" : "none",
        transition: "none",
      };
    }
    if (state === "minimized" || state === "closed") {
      return {
        position: "absolute",
        left: "50%",
        bottom: "60px",
        transform: "translateX(-50%) scale(0.1)",
        opacity: 0,
        pointerEvents: "none",
        transition: "all 0.35s cubic-bezier(0.2, 0, 0, 1)",
      };
    }
    return {
      position: "absolute",
      left: "50%",
      top: "50%",
      transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
      width: `min(${defaultWidth}px, calc(100vw - 48px))`,
      maxHeight: "calc(100vh - 120px)",
      transition: "none",
    };
  }, [isMobile, state, mounted, defaultWidth, offset]);

  return {
    state,
    setState,
    offset,
    ref,
    minimize,
    maximize,
    restore,
    close,
    open,
    resetPosition,
    handleDragStart,
    getWindowStyle,
  };
}
