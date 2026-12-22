import { fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { serviceCategories } from "../data/content";
import { ServiceShowcase } from "../components/service-showcase";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    to,
    params,
    children,
  }: {
    to: string;
    params?: { slug: string };
    children: ReactNode;
  }) => <a href={to === "/services/$slug" ? `/services/${params?.slug}` : to}>{children}</a>,
}));

describe("ServiceShowcase", () => {
  it("renders one panel per service with the first panel open", () => {
    render(<ServiceShowcase />);

    const panels = screen.getAllByRole("article");
    expect(panels).toHaveLength(serviceCategories.length);
    expect(within(panels[0]!).getByRole("button")).toHaveAttribute("aria-expanded", "true");
  });

  it("focuses or clicks another panel so it is the only expanded panel", () => {
    render(<ServiceShowcase />);
    const buttons = screen.getAllByRole("button");

    fireEvent.focus(buttons[1]!);
    expect(buttons[1]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[0]).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(buttons[2]!);
    expect(buttons[2]).toHaveAttribute("aria-expanded", "true");
    expect(buttons[1]).toHaveAttribute("aria-expanded", "false");
    expect(screen.getAllByRole("button", { expanded: true })).toHaveLength(1);
  });

  it("links the open panel to its service details", () => {
    render(<ServiceShowcase />);

    expect(screen.getByRole("link", { name: "View category" })).toHaveAttribute(
      "href",
      `/services/${serviceCategories[0]!.slug}`,
    );
  });

  it("moves focus to the next panel with ArrowRight", () => {
    render(<ServiceShowcase />);
    const buttons = screen.getAllByRole("button");

    buttons[0]!.focus();
    fireEvent.keyDown(buttons[0]!, { key: "ArrowRight" });

    expect(buttons[1]).toHaveFocus();
  });
});
