import { describe, expect, it } from "vitest";
import { shouldOfferMobile3d } from "../lib/mobile-3d";

const happyPath = {
  webgl: true,
  saveData: false,
  effectiveType: "4g",
  deviceMemory: 4,
  hardwareConcurrency: 4,
  reducedMotion: false,
};

describe("shouldOfferMobile3d", () => {
  it("returns false when Data Saver is enabled", () => {
    expect(shouldOfferMobile3d({ ...happyPath, saveData: true })).toBe(false);
  });

  it("returns false for slow-2g and 2g connections", () => {
    expect(shouldOfferMobile3d({ ...happyPath, effectiveType: "slow-2g" })).toBe(false);
    expect(shouldOfferMobile3d({ ...happyPath, effectiveType: "2g" })).toBe(false);
  });

  it("returns false with 2 GB of device memory", () => {
    expect(shouldOfferMobile3d({ ...happyPath, deviceMemory: 2 })).toBe(false);
  });

  it("returns false with 2 hardware threads", () => {
    expect(shouldOfferMobile3d({ ...happyPath, hardwareConcurrency: 2 })).toBe(false);
  });

  it("returns false when reduced motion is preferred", () => {
    expect(shouldOfferMobile3d({ ...happyPath, reducedMotion: true })).toBe(false);
  });

  it("returns false without WebGL", () => {
    expect(shouldOfferMobile3d({ ...happyPath, webgl: false })).toBe(false);
  });

  it("returns true for a capable device", () => {
    expect(shouldOfferMobile3d(happyPath)).toBe(true);
  });
});
