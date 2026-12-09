import { describe, it, expect } from "vitest";
import { buildingSystems, systemVisible, floorOffset, getSystem } from "../lib/building-systems";
import { explorerChapters } from "../lib/explorer-chapters";
import { services } from "../data/content";
describe("Building explorer systems", () => {
  it("shows HVAC, plumbing, electrical and ventilation", () => {
    expect(buildingSystems.map((s) => s.id)).toEqual([
      "hvac-air-conditioning",
      "plumbing",
      "electrical",
      "ventilation",
    ]);
  });
  it("isolating hides every other system", () => {
    expect(systemVisible("plumbing", "electrical", true)).toBe(false);
    expect(systemVisible("electrical", "electrical", true)).toBe(true);
  });
  it("all systems stay visible without isolation", () => {
    expect(systemVisible("plumbing", "electrical", false)).toBe(true);
  });
  it("separating floors lifts upper floors only", () => {
    expect(floorOffset(0, true)).toBe(0);
    expect(floorOffset(1, true)).toBeGreaterThan(0);
    expect(floorOffset(1, false)).toBe(0);
  });
  it("each system links to an existing service page", () => {
    expect(getSystem("ventilation")?.label).toBe("Ventilation");
    expect(getSystem("unknown")).toBeUndefined();
  });
  it("maps six service chapters to valid service routes and only models existing systems", () => {
    expect(explorerChapters).toHaveLength(6);
    expect(new Set(explorerChapters.map((chapter) => chapter.id)).size).toBe(6);
    expect(
      explorerChapters.every((chapter) =>
        services.some((service) => service.slug === chapter.serviceSlug),
      ),
    ).toBe(true);
    expect(
      explorerChapters.flatMap((chapter) => (chapter.modelSystem ? [chapter.modelSystem] : [])),
    ).toEqual(buildingSystems.map((system) => system.id));
    expect(
      explorerChapters
        .filter((chapter) => !chapter.modelSystem)
        .every((chapter) => Boolean(chapter.modelNote)),
    ).toBe(true);
    expect(
      explorerChapters.every((chapter) => {
        const service = services.find((item) => item.slug === chapter.serviceSlug);
        return (
          service !== undefined &&
          chapter.heading === service.short &&
          chapter.description === service.description &&
          chapter.capabilities === service.features
        );
      }),
    ).toBe(true);
  });
});
