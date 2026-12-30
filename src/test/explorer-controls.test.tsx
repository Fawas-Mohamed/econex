import { act, within, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  BuildingExplorer,
  ModelControls,
  ServiceNavigation,
} from "../components/building-explorer";

const scroll = vi.hoisted(() => ({ step: 0 }));
vi.mock("../hooks/use-scroll-steps", () => ({ useScrollSteps: () => scroll }));
const mockUseMediaQuery = vi.hoisted(() => vi.fn(() => false));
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

vi.mock("../components/building-scene", () => ({
  default: ({
    quality,
    onReady,
    selected,
    floor,
    exploded,
    shell,
    isolate,
    onContextLost,
  }: React.ComponentProps<typeof import("../components/building-scene").default>) => (
    <div
      data-testid="mock-building-scene"
      data-quality={quality}
      data-system={selected}
      data-floor={floor}
      data-separated={exploded}
      data-shell={shell}
      data-isolated={isolate}
    >
      <button onClick={onContextLost}>Lose context</button>
      <button type="button" onClick={onReady}>
        Mark scene ready
      </button>
    </div>
  ),
}));

beforeEach(() => {
  scroll.step = 0;
  sessionStorage.clear();
  mockUseMediaQuery.mockReset().mockReturnValue(false);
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
});

describe("3D-only home explorer", () => {
  it.each([true, false])(
    "starts in 3D even with a previous opt-out (desktop=%s)",
    async (desktop) => {
      sessionStorage.setItem("econex-explorer-3d", "off");
      mockWebglAvailable.mockReturnValue(true);
      mockUseMediaQuery.mockReturnValue(desktop);
      render(<BuildingExplorer />);
      const viewer = screen.getByTestId("building-viewer");
      const scene = await screen.findByTestId("mock-building-scene");
      expect(scene).toHaveAttribute("data-quality", desktop ? "high" : "mobile");
      expect(viewer.querySelector("img")).toBeNull();
      expect(screen.queryByText(/static view|close 3d|explore in 3d/i)).toBeNull();
      expect(screen.queryByRole("combobox")).toBeNull();
      fireEvent.click(screen.getByText("Mark scene ready"));
      expect(screen.getByRole("combobox")).toBeVisible();
      expect(screen.queryAllByTestId("explorer-sentinel")).toHaveLength(desktop ? 7 : 0);
      const layout = viewer.parentElement;
      expect(layout).toHaveClass(desktop ? "explorer-workspace" : "explorer-tap-layout");
      expect(screen.getByRole("complementary").parentElement).toBe(layout);
      expect(screen.getByRole("combobox").closest(".tour-controls")?.parentElement).toBe(layout);
      expect(screen.getByRole("navigation").parentElement).toBe(layout);
      expect(
        screen.getByRole("button", { name: "Skip the tour" }).parentElement?.parentElement,
      ).toBe(layout);
    },
  );

  it("retries an unavailable WebGL context without an image mode", async () => {
    render(<BuildingExplorer />);
    expect(screen.getByText(/WebGL/)).toBeVisible();
    expect(screen.queryByRole("img")).toBeNull();
    mockWebglAvailable.mockReturnValue(true);
    fireEvent.click(screen.getByRole("button", { name: "Retry 3D" }));
    expect(await screen.findByTestId("mock-building-scene")).toBeVisible();
  });
});

describe("Explorer model availability and manual selection", () => {
  it.each([true, false])(
    "lists six unique systems when WebGL is unavailable (desktop=%s)",
    (desktop) => {
      mockUseMediaQuery.mockReturnValue(desktop);
      render(<BuildingExplorer />);
      expect(screen.getByText("6 connected systems")).toBeVisible();
      const labels = within(screen.getByRole("complementary"))
        .getAllByRole("listitem")
        .map((item) => item.textContent);
      expect(labels).toEqual([
        "HVAC",
        "Plumbing",
        "Electrical",
        "Ventilation",
        "Maintenance",
        "Refrigeration",
      ]);
      expect(screen.queryByRole("combobox")).toBeNull();
      expect(
        screen.queryByRole("button", { name: /Separate floors|Glazing|Isolate system/ }),
      ).toBeNull();
      expect(screen.getByText(/WebGL/)).toBeVisible();
    },
  );

  it("describes electrical systems without advertising a repair service", () => {
    render(<BuildingExplorer />);
    fireEvent.click(screen.getByRole("button", { name: /Electrical/ }));
    const info = within(screen.getByRole("complementary"));
    expect(info.getByText(/qualified electrical provider/)).toBeVisible();
    expect(info.getByRole("link")).toHaveAttribute("href", "/faq");
    expect(info.queryByText("Service capabilities")).toBeNull();
  });

  it.each([true, false])(
    "keeps model controls and system state independent (desktop=%s)",
    async (desktop) => {
      mockUseMediaQuery.mockReturnValue(desktop);
      mockWebglAvailable.mockReturnValue(true);
      const old = HTMLElement.prototype.scrollIntoView;
      HTMLElement.prototype.scrollIntoView = vi.fn();
      try {
        const { rerender } = render(<BuildingExplorer />);
        const scene = await screen.findByTestId("mock-building-scene");
        expect(screen.queryByRole("combobox")).toBeNull();
        fireEvent.click(screen.getByText("Mark scene ready"));
        const press = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));
        press(/HVAC/);
        press(/Glazing/);
        press(/Separate floors/);
        press(/Isolate system/);
        expect(scene).toHaveAttribute("data-shell", "false");
        expect(scene).toHaveAttribute("data-separated", "true");
        expect(scene).toHaveAttribute("data-isolated", "true");
        for (const [label, id, value] of [
          [/HVAC/, "hvac-air-conditioning", "ground"],
          [/Plumbing/, "plumbing", "roof"],
        ] as const) {
          press(label);
          fireEvent.change(screen.getByRole("combobox"), { target: { value } });
          scroll.step++;
          rerender(<BuildingExplorer />);
          expect(scene).toHaveAttribute("data-system", id);
          expect(scene).toHaveAttribute("data-floor", value);
        }
        fireEvent.click(screen.getByText("Lose context"));
        expect(screen.queryByRole("combobox")).toBeNull();
        expect(screen.queryByRole("img")).toBeNull();
        fireEvent.click(screen.getByRole("button", { name: "Retry 3D" }));
        expect(await screen.findByTestId("mock-building-scene")).toHaveAttribute(
          "data-system",
          "plumbing",
        );
      } finally {
        HTMLElement.prototype.scrollIntoView = old;
      }
    },
  );

  it("stops mobile rotation after manual selection", async () => {
    mockWebglAvailable.mockReturnValue(true);
    render(<BuildingExplorer />);
    const ready = await screen.findByText("Mark scene ready");
    vi.useFakeTimers();
    try {
      fireEvent.click(ready);
      act(() => vi.advanceTimersByTime(6100));
      expect(screen.getByRole("button", { name: /Plumbing/ })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      fireEvent.click(screen.getByRole("button", { name: /HVAC/ }));
      act(() => vi.advanceTimersByTime(13000));
      expect(screen.getByRole("button", { name: /HVAC/ })).toHaveAttribute("aria-pressed", "true");
    } finally {
      vi.useRealTimers();
    }
  });
});
