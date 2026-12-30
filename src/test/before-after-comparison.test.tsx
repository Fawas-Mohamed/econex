import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { BeforeAfterComparison } from "../components/before-after-comparison";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));

describe("Before & After comparison", () => {
  it("starts at the midpoint and exposes both supplied images", () => {
    render(<BeforeAfterComparison />);

    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "50");
    expect(
      screen.getByAltText(
        "Air conditioning unit before maintenance, with dirt and debris around its base",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(
        "Air conditioning unit after maintenance, clean and clear of surrounding debris",
      ),
    ).toBeInTheDocument();
  });

  it("supports keyboard movement and endpoint keys", () => {
    render(<BeforeAfterComparison />);
    const slider = screen.getByRole("slider");

    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(slider).toHaveAttribute("aria-valuenow", "52");

    fireEvent.keyDown(slider, { key: "End" });
    expect(slider).toHaveAttribute("aria-valuenow", "100");

    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(slider).toHaveAttribute("aria-valuenow", "100");
  });

  it.each(["mouse", "touch"] as const)("tracks a captured %s pointer", (pointerType) => {
    const { container } = render(<BeforeAfterComparison />);
    const viewport = container.querySelector<HTMLDivElement>(".before-after-viewport");
    if (!viewport) throw new Error("Comparison viewport was not rendered");
    const setPointerCapture = vi.fn();
    Object.defineProperty(viewport, "setPointerCapture", { value: setPointerCapture });
    vi.spyOn(viewport, "getBoundingClientRect").mockReturnValue({
      x: 100,
      y: 0,
      left: 100,
      top: 0,
      right: 500,
      bottom: 300,
      width: 400,
      height: 300,
      toJSON: () => ({}),
    });
    const slider = screen.getByRole("slider");
    const makePointerEvent = (type: string, clientX: number) => {
      const event = new MouseEvent(type, { bubbles: true, clientX, button: 0 });
      Object.defineProperties(event, {
        pointerId: { value: 1 },
        pointerType: { value: pointerType },
      });
      return event;
    };

    fireEvent(viewport, makePointerEvent("pointerdown", 200));
    fireEvent(viewport, makePointerEvent("pointermove", 340));

    expect(slider).toHaveAttribute("aria-valuenow", "60");
    expect(setPointerCapture).toHaveBeenCalledWith(1);
  });
});

it.each([0, 1, 50, 99, 100])("keeps the split and labels consistent at %i percent", (position) => {
  render(<BeforeAfterComparison />);
  const slider = screen.getByRole("slider");
  const viewport = slider.parentElement!;
  vi.spyOn(viewport, "getBoundingClientRect").mockReturnValue({ left: 0, width: 400 } as DOMRect);
  fireEvent(viewport, new MouseEvent("pointerdown", { bubbles: true, clientX: 4 * position }));
  expect(slider).toHaveAttribute("aria-valuenow", String(position));
  expect(slider.style.getPropertyValue("--split")).toBe(position + "%");
  expect(screen.queryByText("Before") !== null).toBe(position >= 25);
  expect(screen.queryByText("After") !== null).toBe(position <= 75);
  fireEvent.keyDown(slider, { key: "Home" });
  expect(screen.queryByText("Before")).toBeNull();
  expect(screen.getByText("After")).toBeVisible();
  fireEvent.keyDown(slider, { key: "End" });
  expect(screen.queryByText("After")).toBeNull();
  expect(screen.getByText("Before")).toBeVisible();
});
