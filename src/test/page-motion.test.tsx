import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FAQList } from "../components/site";
import { FilterPill, StickySectionNav, TiltCard } from "../components/motion-blocks";
import { BuildingMoment } from "../components/building-moment";
import { BookingWizard } from "../components/booking-wizard";
import { faqs } from "../data/content";
import { explorerChapters } from "../lib/explorer-chapters";
import { filterFaqItems } from "../lib/faq";
import { getIndustryNextIndex, shouldAutoCycle } from "../lib/industry";

describe("shared page motion", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("marks the current sticky section during scroll", async () => {
    render(
      <>
        <div id="first" />
        <div id="second" />
        <StickySectionNav
          items={[
            { id: "first", label: "First" },
            { id: "second", label: "Second" },
          ]}
        />
      </>,
    );

    vi.spyOn(document.getElementById("first")!, "getBoundingClientRect").mockReturnValue({
      top: -100,
    } as DOMRect);
    vi.spyOn(document.getElementById("second")!, "getBoundingClientRect").mockReturnValue({
      top: 120,
    } as DOMRect);
    fireEvent.scroll(window);

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Second" })).toHaveAttribute(
        "aria-current",
        "location",
      ),
    );
  });

  it("filters FAQ items and highlights the search match", () => {
    expect(filterFaqItems(faqs, "General", "EverBreeze Comfort")).toHaveLength(1);
    render(<FAQList items={[faqs[0]!]} query="EverBreeze Comfort" />);
    expect(screen.getAllByText("EverBreeze Comfort", { selector: "mark" })).toHaveLength(2);
  });

  it("keeps only one FAQ answer open", async () => {
    render(<FAQList items={faqs.slice(0, 2)} />);
    const firstSummary = screen.getByText(faqs[0]!.q).closest("summary")!;
    const secondSummary = screen.getByText(faqs[1]!.q).closest("summary")!;

    fireEvent.click(firstSummary);
    await waitFor(() => expect(firstSummary.closest("details")).toHaveAttribute("open"));
    fireEvent.click(secondSummary);
    await waitFor(() => {
      expect(firstSummary.closest("details")).not.toHaveAttribute("open");
      expect(secondSummary.closest("details")).toHaveAttribute("open");
    });
  });

  it("keeps filter pill selection and callback behavior", () => {
    const onSelect = vi.fn();
    render(
      <FilterPill
        options={["All spaces", "Residential", "Commercial"]}
        selected="All spaces"
        label="Filter projects"
        onSelect={onSelect}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Commercial" }));
    expect(onSelect).toHaveBeenCalledWith("Commercial");
  });

  it("derives the filter indicator from the active button offsets", async () => {
    const { container } = render(
      <FilterPill
        options={["All spaces", "Residential", "Commercial"]}
        selected="Residential"
        label="Filter projects"
        onSelect={vi.fn()}
      />,
    );
    const activeButton = screen.getByRole("button", { name: "Residential" });
    Object.defineProperties(activeButton, {
      offsetLeft: { configurable: true, value: 37 },
      offsetTop: { configurable: true, value: 11 },
      offsetWidth: { configurable: true, value: 124 },
      offsetHeight: { configurable: true, value: 44 },
    });

    fireEvent(window, new Event("resize"));

    await waitFor(() =>
      expect(container.querySelector(".filter-pill-indicator")).toHaveStyle({
        transform: "translate(37px, 11px)",
        width: "124px",
        height: "44px",
        opacity: "1",
      }),
    );
  });

  it("does no tilt update under reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
    } as MediaQueryList);
    const { container } = render(<TiltCard>Card</TiltCard>);
    const card = container.querySelector(".tilt-card") as HTMLElement;
    fireEvent.pointerMove(card, {
      pointerType: "mouse",
      clientX: 20,
      clientY: 20,
    });
    expect(card.style.getPropertyValue("--tilt-x")).toBe("");
  });

  it("forwards link props through TiltCard", () => {
    render(
      <TiltCard as="a" href="/services/hvac-air-conditioning">
        HVAC
      </TiltCard>,
    );

    expect(screen.getByRole("link", { name: "HVAC" })).toHaveAttribute(
      "href",
      "/services/hvac-air-conditioning",
    );
  });

  it("maps service slugs to the right 3D system", () => {
    expect(
      explorerChapters.find((chapter) => chapter.serviceSlug === "fan-coil-preventive-maintenance")
        ?.modelSystem,
    ).toBe("hvac-air-conditioning");
    expect(
      explorerChapters.find((chapter) => chapter.serviceSlug === "fan-coil-retrofit"),
    ).toBeUndefined();
    expect(
      explorerChapters.find((chapter) => chapter.serviceSlug === "other-services"),
    ).toBeUndefined();
  });

  it("renders the static fallback when WebGL is unavailable", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    render(
      <BuildingMoment image="/fallback.png" imageAlt="Static fallback" allowOverview={false} />,
    );
    expect(screen.getByAltText("Static fallback")).toBeInTheDocument();
  });

  it("uses industry keyboard and pause rules", () => {
    expect(getIndustryNextIndex(0, "ArrowRight", 6)).toBe(1);
    expect(getIndustryNextIndex(0, "End", 6)).toBe(5);
    expect(shouldAutoCycle(false, false)).toBe(true);
    expect(shouldAutoCycle(true, false)).toBe(false);
    expect(shouldAutoCycle(false, true)).toBe(false);
  });

  it("keeps wizard validation before advancing", () => {
    render(<BookingWizard initialService="" />);
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));
    expect(screen.getAllByText("Select a service category.")).toHaveLength(2);
  });
});
