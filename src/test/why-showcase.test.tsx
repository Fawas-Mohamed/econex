import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WhyShowcase } from "../components/why-showcase";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));

function getRow(container: HTMLElement, title: string) {
  const row = [...container.querySelectorAll<HTMLButtonElement>(".why-showcase-row")].find((item) =>
    item.textContent?.includes(title),
  );
  if (!row) throw new Error(`Missing row: ${title}`);
  return row;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("WhyShowcase", () => {
  it("renders five list rows and five cards with the first row active", () => {
    const { container } = render(<WhyShowcase />);

    expect(container.querySelectorAll(".why-showcase-row")).toHaveLength(5);
    expect(container.querySelectorAll(".why-card")).toHaveLength(5);
    expect(getRow(container, "Condominium HVAC service options")).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("makes row 3 active and changes the front card", () => {
    const { container } = render(<WhyShowcase />);

    fireEvent.click(getRow(container, "Property-specific requirements"));

    expect(getRow(container, "Property-specific requirements")).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(
      screen.getByRole("article", { name: "Property-specific requirements" }),
    ).toBeInTheDocument();
  });

  it("advances on animation end and wraps from 5 to 1", () => {
    const { container } = render(<WhyShowcase />);

    fireEvent.animationEnd(screen.getByTestId("why-progress"));
    expect(getRow(container, "Start with your requirements")).toHaveAttribute(
      "aria-current",
      "true",
    );

    fireEvent.click(getRow(container, "A preventive approach"));
    fireEvent.animationEnd(screen.getByTestId("why-progress"));
    expect(getRow(container, "Condominium HVAC service options")).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("toggles the pause button and stops autoplay while paused", () => {
    const { container } = render(<WhyShowcase />);
    const pause = screen.getByRole("button", { name: "Pause slideshow" });

    fireEvent.click(pause);
    expect(screen.getByRole("button", { name: "Play slideshow" })).toBeInTheDocument();

    fireEvent.animationEnd(screen.getByTestId("why-progress"));
    expect(getRow(container, "Condominium HVAC service options")).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("does not autoplay under reduced motion", () => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => true,
      })),
    });
    const { container } = render(<WhyShowcase />);

    fireEvent.animationEnd(screen.getByTestId("why-progress"));
    expect(getRow(container, "Condominium HVAC service options")).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("moves to the next item with ArrowDown", () => {
    const { container } = render(<WhyShowcase />);
    const firstRow = getRow(container, "Condominium HVAC service options");

    firstRow.focus();
    fireEvent.keyDown(firstRow, { key: "ArrowDown" });

    const nextRow = getRow(container, "Start with your requirements");
    expect(nextRow).toHaveFocus();
    expect(nextRow).toHaveAttribute("aria-current", "true");
  });
});
