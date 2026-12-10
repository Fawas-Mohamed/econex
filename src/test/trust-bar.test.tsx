import { render, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { TrustBar } from "../components/site";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
  useRouterState: () => "/",
  useHydrated: () => true,
}));

describe("TrustBar", () => {
  it("renders four items inside the explicit trust grid", () => {
    const { container } = render(<TrustBar />);
    const grid = container.querySelector(".trust-grid");

    expect(grid).not.toBeNull();
    expect(within(grid as HTMLElement).queryAllByRole("button")).toHaveLength(0);
    expect(grid?.querySelectorAll(".trust-item")).toHaveLength(4);
  });
});
