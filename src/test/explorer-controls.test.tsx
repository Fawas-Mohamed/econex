import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { ModelControls } from "../components/building-explorer";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
  ClientOnly: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

describe("ModelControls", () => {
  it("renders the remaining controls without zoom buttons", () => {
    render(
      <ModelControls
        floor="all"
        onFloorChange={vi.fn()}
        exploded={false}
        onExplodedChange={vi.fn()}
        shell
        onShellChange={vi.fn()}
        isolate={false}
        onIsolateChange={vi.fn()}
        hasSelection={false}
        onReset={vi.fn()}
      />,
    );

    expect(screen.queryByRole("button", { name: "Zoom in" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Zoom out" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Glazing" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Separate floors" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Isolate system" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Reset camera" })).toBeInTheDocument();
  });
});
