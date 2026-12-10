import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  BuildingExplorer,
  ModelControls,
  ServiceNavigation,
} from "../components/building-explorer";

const mockUseMediaQuery = vi.hoisted(() => vi.fn(() => false));
const mockShouldOfferMobile3d = vi.hoisted(() => vi.fn(() => false));
const mockWebglAvailable = vi.hoisted(() => vi.fn(() => false));

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
  ClientOnly: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

vi.mock("../hooks/use-media-query", () => ({
  useMediaQuery: mockUseMediaQuery,
}));

vi.mock("../lib/webgl", () => ({
  webglAvailable: mockWebglAvailable,
}));

vi.mock("../lib/mobile-3d", () => ({
  shouldOfferMobile3d: mockShouldOfferMobile3d,
}));

vi.mock("../components/building-scene", () => ({
  default: ({ quality, onReady }: { quality?: string; onReady?: () => void }) => (
    <div data-testid="mock-building-scene" data-quality={quality}>
      <button type="button" onClick={onReady}>
        Mark scene ready
      </button>
    </div>
  ),
}));

beforeEach(() => {
  sessionStorage.clear();
  mockUseMediaQuery.mockReset().mockReturnValue(false);
  mockShouldOfferMobile3d.mockReset().mockReturnValue(false);
  mockWebglAvailable.mockReset().mockReturnValue(false);
});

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

  describe("ServiceNavigation", () => {
    it("moves focus with arrow, Home and End keys", () => {
      render(<ServiceNavigation selected={null} step={0} onSelect={vi.fn()} />);
      const buttons = screen.getAllByRole("button");

      buttons[0]!.focus();
      fireEvent.keyDown(buttons[0]!, { key: "ArrowDown" });
      expect(buttons[1]).toHaveFocus();

      fireEvent.keyDown(buttons[1]!, { key: "End" });
      expect(buttons[5]).toHaveFocus();

      fireEvent.keyDown(buttons[5]!, { key: "Home" });
      expect(buttons[0]).toHaveFocus();
    });

    it("shows Overview at step zero and n / 6 afterward", () => {
      const { rerender } = render(
        <ServiceNavigation selected={null} step={0} onSelect={vi.fn()} />,
      );
      expect(screen.getByText("Overview")).toBeInTheDocument();

      rerender(<ServiceNavigation selected={null} step={3} onSelect={vi.fn()} />);
      expect(screen.getByText("3 / 6")).toBeInTheDocument();
    });

    it("renders number, icon chip and label as separate row elements", () => {
      render(<ServiceNavigation selected={null} step={0} onSelect={vi.fn()} />);
      const row = screen.getByRole("button", { name: /HVAC/ });
      expect(row.querySelector(".tour-rail__number")).toHaveTextContent("01");
      expect(row.querySelector(".tour-rail__icon")).toBeInTheDocument();
      expect(row.querySelector(".tour-rail__label")).toHaveTextContent("HVAC");
    });
  });

  describe("BuildingExplorer tap mode", () => {
    it("renders below 700px without sentinels", () => {
      render(<BuildingExplorer />);
      expect(screen.getByTestId("building-static-fallback")).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Explore the building in 3D" }),
      ).not.toBeInTheDocument();
      expect(screen.queryByTestId("explorer-sentinel")).not.toBeInTheDocument();
    });

    it("offers 3D when mobile gating passes", async () => {
      mockShouldOfferMobile3d.mockReturnValue(true);
      render(<BuildingExplorer />);

      await waitFor(() =>
        expect(
          screen.getByRole("button", { name: "Explore the building in 3D" }),
        ).toBeInTheDocument(),
      );
    });

    it("mounts and closes the mocked mobile scene", async () => {
      mockShouldOfferMobile3d.mockReturnValue(true);
      render(<BuildingExplorer />);

      const explore = await screen.findByRole("button", {
        name: "Explore the building in 3D",
      });
      fireEvent.click(explore);

      expect(await screen.findByTestId("mock-building-scene")).toHaveAttribute(
        "data-quality",
        "mobile",
      );
      expect(screen.getByTestId("building-canvas-wrapper")).toHaveClass(
        "tour-model__canvas--loading",
      );
      expect(screen.getByTestId("building-static-fallback")).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Mark scene ready" }));
      await waitFor(
        () => expect(screen.queryByTestId("building-static-fallback")).not.toBeInTheDocument(),
        { timeout: 1000 },
      );
      expect(screen.getByTestId("building-canvas-wrapper")).toHaveClass("tour-model__canvas--live");

      fireEvent.click(screen.getByRole("button", { name: "Close 3D" }));
      expect(screen.getByTestId("building-static-fallback")).toBeInTheDocument();
      expect(screen.queryByTestId("mock-building-scene")).not.toBeInTheDocument();
    });

    describe("BuildingExplorer stage", () => {
      it("renders model, rail, info, controls and footer as direct grid children", () => {
        mockUseMediaQuery.mockReturnValue(true);
        render(<BuildingExplorer />);

        const model = screen.getByTestId("building-viewer");
        const rail = screen.getByRole("navigation", { name: "Explore building systems" });
        const info = screen.getByRole("complementary");
        const controls = screen.getByRole("button", { name: "Explore building" }).parentElement;
        const footer = screen.getByRole("button", { name: "Skip the tour" }).parentElement;

        expect(model.parentElement).toHaveClass("explorer-workspace");
        expect(rail.parentElement).toHaveClass("explorer-workspace");
        expect(info.parentElement).toHaveClass("explorer-workspace");
        expect(controls).toHaveClass("tour-controls");
        expect(controls?.parentElement).toHaveClass("explorer-workspace");
        expect(footer).toHaveClass("tour-footer");
        expect(footer?.parentElement).toHaveClass("explorer-workspace");
        mockUseMediaQuery.mockReturnValue(false);
      });
    });
  });
});
