import { act, render, renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useCountUp, useReveal } from "../components/reveal";

function RevealHarness() {
  const ref = useReveal();
  return <div ref={ref} data-testid="reveal-target" />;
}

function setReducedMotion(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion") ? matches : false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => true,
    })),
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  document.documentElement.classList.remove("js-motion");
});

describe("useReveal", () => {
  it("reveals on intersect and disconnects after the first reveal", () => {
    setReducedMotion(false);
    let callback: IntersectionObserverCallback | undefined;
    const disconnect = vi.fn();

    class TestIntersectionObserver {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe() {}
      unobserve() {}
      disconnect = disconnect;
      takeRecords() {
        return [];
      }
      root = null;
      rootMargin = "";
      thresholds = [];
    }
    vi.stubGlobal("IntersectionObserver", TestIntersectionObserver);

    render(<RevealHarness />);
    const target = screen.getByTestId("reveal-target");
    expect(target).not.toHaveClass("is-revealed");

    act(() => {
      callback?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });

    expect(target).toHaveClass("is-revealed");
    expect(disconnect).toHaveBeenCalledOnce();
  });

  it("reveals immediately when reduced motion is set", () => {
    setReducedMotion(true);
    render(<RevealHarness />);

    expect(screen.getByTestId("reveal-target")).toHaveClass("is-revealed");
  });
});

describe("useCountUp", () => {
  it("ends at the exact target", () => {
    setReducedMotion(false);
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn((callback: FrameRequestCallback) => {
        frames.push(callback);
        return frames.length;
      }),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());

    const { result } = renderHook(() => useCountUp(12, { duration: 100, start: true }));
    expect(result.current).toBe(0);

    act(() => frames.shift()?.(0));
    act(() => frames.shift()?.(100));

    expect(result.current).toBe(12);
  });

  it("returns the target immediately under reduced motion", () => {
    setReducedMotion(true);
    const { result } = renderHook(() => useCountUp(12, { start: true }));

    expect(result.current).toBe(12);
  });
});
