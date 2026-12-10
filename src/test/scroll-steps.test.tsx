import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useScrollSteps } from "../hooks/use-scroll-steps";

describe("useScrollSteps", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("selects a step from the sentinel crossing the viewport middle", () => {
    let callback: IntersectionObserverCallback | undefined;
    const observe = vi.fn();
    class MockIntersectionObserver {
      constructor(
        nextCallback: IntersectionObserverCallback,
        public options?: IntersectionObserverInit,
      ) {
        callback = nextCallback;
      }
      observe = observe;
      disconnect = vi.fn();
      unobserve = vi.fn();
      takeRecords = vi.fn(() => []);
      root = null;
      rootMargin = "";
      thresholds = [];
    }
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn(() => 1),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());

    const wrapper = document.createElement("div");
    const sentinels = Array.from({ length: 7 }, (_, step) => {
      const sentinel = document.createElement("div");
      sentinel.dataset.scrollStep = String(step);
      wrapper.append(sentinel);
      return sentinel;
    });
    wrapper.getBoundingClientRect = vi.fn(() => ({ top: -300, height: 2000 }) as DOMRect);
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: 1000,
    });

    const wrapperRef = { current: wrapper };
    const { result } = renderHook(() => useScrollSteps(wrapperRef, 7));

    expect(observe).toHaveBeenCalledTimes(7);
    expect(wrapper.style.getPropertyValue("--tour-progress")).toBe("0.3");

    act(() => {
      callback?.(
        [
          {
            target: sentinels[3]!,
            isIntersecting: true,
            intersectionRatio: 1,
          } as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver,
      );
    });

    expect(result.current.step).toBe(3);
  });
});
