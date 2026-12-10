import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useScrollSteps } from "../hooks/use-scroll-steps";

describe("useScrollSteps", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("maps progress to steps with hysteresis", () => {
    const frames: FrameRequestCallback[] = [];
    Object.defineProperty(window, "requestAnimationFrame", {
      configurable: true,
      writable: true,
      value: vi.fn((callback: FrameRequestCallback) => {
        frames.push(callback);
        return frames.length;
      }),
    });
    Object.defineProperty(window, "cancelAnimationFrame", {
      configurable: true,
      writable: true,
      value: vi.fn(),
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: 1000,
    });

    let top = 0;
    const wrapper = document.createElement("div");
    wrapper.getBoundingClientRect = vi.fn(
      () =>
        ({
          top,
          height: 2000,
        }) as DOMRect,
    );
    const wrapperRef = { current: wrapper };
    const { result } = renderHook(() => useScrollSteps(wrapperRef, 7));

    const update = () => {
      act(() => {
        window.dispatchEvent(new Event("scroll"));
        frames.splice(0).forEach((callback) => callback(0));
      });
    };

    expect(result.current).toEqual({ step: 0, progress: 0 });

    top = -300;
    update();
    expect(result.current).toEqual({ step: 1, progress: 0.3 });

    top = -600;
    update();
    expect(result.current).toEqual({ step: 3, progress: 0.6 });

    top = -1000;
    update();
    expect(result.current).toEqual({ step: 6, progress: 1 });
  });

  it("waits for hysteresis before switching steps", () => {
    const frames: FrameRequestCallback[] = [];
    Object.defineProperty(window, "requestAnimationFrame", {
      configurable: true,
      writable: true,
      value: vi.fn((callback: FrameRequestCallback) => {
        frames.push(callback);
        return frames.length;
      }),
    });
    Object.defineProperty(window, "cancelAnimationFrame", {
      configurable: true,
      writable: true,
      value: vi.fn(),
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: 1000,
    });

    let top = 0;
    const wrapper = document.createElement("div");
    wrapper.getBoundingClientRect = vi.fn(() => ({ top, height: 2000 }) as DOMRect);
    const wrapperRef = { current: wrapper };
    const { result } = renderHook(() => useScrollSteps(wrapperRef, 7));

    const update = () => {
      act(() => {
        window.dispatchEvent(new Event("scroll"));
        frames.splice(0).forEach((callback) => callback(0));
      });
    };

    top = -240;
    update();
    expect(result.current.step).toBe(0);

    top = -250;
    update();
    expect(result.current.step).toBe(1);
  });

  it("does not re-render when the step and rounded progress stay unchanged", () => {
    const frames: FrameRequestCallback[] = [];
    Object.defineProperty(window, "requestAnimationFrame", {
      configurable: true,
      writable: true,
      value: vi.fn((callback: FrameRequestCallback) => {
        frames.push(callback);
        return frames.length;
      }),
    });
    Object.defineProperty(window, "cancelAnimationFrame", {
      configurable: true,
      writable: true,
      value: vi.fn(),
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      writable: true,
      value: 1000,
    });

    let top = 0;
    const wrapper = document.createElement("div");
    wrapper.getBoundingClientRect = vi.fn(() => ({ top, height: 2000 }) as DOMRect);
    const wrapperRef = { current: wrapper };
    const renderCount = vi.fn();
    renderHook(() => {
      renderCount();
      return useScrollSteps(wrapperRef, 7);
    });

    const update = () => {
      act(() => {
        window.dispatchEvent(new Event("scroll"));
        frames.splice(0).forEach((callback) => callback(0));
      });
    };

    top = -300;
    update();
    const countAfterStepChange = renderCount.mock.calls.length;

    top = -304;
    update();
    expect(renderCount).toHaveBeenCalledTimes(countAfterStepChange);
  });
});
