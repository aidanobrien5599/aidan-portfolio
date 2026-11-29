import { renderHook, render, screen, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { useWindowManager } from "./useWindowManager";
import type { WindowState } from "@/constants/portfolio";

// Renders the style produced during an actual React render/commit, not a
// fresh post-effect call to getWindowStyle() — the two can legitimately
// differ (see the tests below), and only the former reflects what a real
// browser paints.
function TestWindow(props: {
  isMobile: boolean;
  mounted: boolean;
  initialState?: WindowState;
}) {
  const wm = useWindowManager({ defaultWidth: 680, ...props });
  return <div data-testid="win" style={wm.getWindowStyle()} />;
}

describe("useWindowManager", () => {
  it("defaults offset to {0,0} when initialOffset is not provided", () => {
    const { result } = renderHook(() =>
      useWindowManager({ defaultWidth: 680, isMobile: false, mounted: true })
    );
    expect(result.current.offset).toEqual({ x: 0, y: 0 });
  });

  it("uses initialOffset as the starting offset when provided", () => {
    const { result } = renderHook(() =>
      useWindowManager({
        defaultWidth: 680,
        isMobile: false,
        mounted: true,
        initialOffset: { x: 28, y: 56 },
      })
    );
    expect(result.current.offset).toEqual({ x: 28, y: 56 });
  });

  it("does not play the windowOpen animation on the render that first mounts already maximized", () => {
    render(<TestWindow isMobile={false} mounted initialState="maximized" />);
    expect(screen.getByTestId("win").style.animation).toBe("none");
  });

  it("plays the windowOpen animation when maximize() is called after mount", () => {
    const { result, rerender } = renderHook(() =>
      useWindowManager({ defaultWidth: 680, isMobile: false, mounted: true, initialState: "open" })
    );
    expect(result.current.getWindowStyle().animation).toBeUndefined();

    act(() => {
      result.current.maximize();
    });
    rerender();

    expect(result.current.getWindowStyle().animation).toBe("windowOpen 0.25s ease");
  });
});

describe("useWindowManager dragging", () => {
  // A 700x860 window whose top edge sits at y=40, on a 1600x1000 screen.
  function setupDrag() {
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1600 });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 1000 });
    const hook = renderHook(() =>
      useWindowManager({ defaultWidth: 700, isMobile: false, mounted: true, initialState: "open" })
    );
    const el = document.createElement("div");
    el.getBoundingClientRect = () =>
      ({ top: 40, left: 450, right: 1150, bottom: 900, width: 700, height: 860, x: 450, y: 40, toJSON: () => ({}) }) as DOMRect;
    (hook.result.current.ref as { current: HTMLDivElement | null }).current = el;
    const drag = (from: { x: number; y: number }, to: { x: number; y: number }) => {
      act(() => {
        hook.result.current.handleDragStart({ clientX: from.x, clientY: from.y } as React.MouseEvent);
      });
      act(() => {
        document.dispatchEvent(new MouseEvent("mousemove", { clientX: to.x, clientY: to.y }));
        document.dispatchEvent(new MouseEvent("mouseup"));
      });
    };
    return { hook, drag };
  }

  it("moves the window by the drag distance", () => {
    const { hook, drag } = setupDrag();
    drag({ x: 500, y: 50 }, { x: 560, y: 130 });
    expect(hook.result.current.offset).toEqual({ x: 60, y: 80 });
  });

  it("never lets the title bar go above the menu bar", () => {
    const { hook, drag } = setupDrag();
    drag({ x: 500, y: 50 }, { x: 500, y: -400 });
    // top was 40; the menu bar ends at 28, so it can move up at most 12px.
    expect(hook.result.current.offset.y).toBe(-12);
  });

  it("keeps the title bar above the dock when dragged far down", () => {
    const { hook, drag } = setupDrag();
    drag({ x: 500, y: 50 }, { x: 500, y: 5000 });
    expect(40 + hook.result.current.offset.y).toBe(1000 - 110);
  });

  it("keeps part of the window on screen horizontally", () => {
    const { hook, drag } = setupDrag();
    drag({ x: 500, y: 50 }, { x: -5000, y: 50 });
    expect(1150 + hook.result.current.offset.x).toBeGreaterThanOrEqual(80);
    drag({ x: 500, y: 50 }, { x: 9000, y: 50 });
    expect(450 + hook.result.current.offset.x).toBeLessThanOrEqual(1600 - 80);
  });
});
