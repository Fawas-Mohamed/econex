import { describe, expect, it } from "vitest";
import { shouldHideHeader } from "../components/site";

describe("shouldHideHeader", () => {
  it("does not hide the header while the explorer is pinned", () => {
    expect(
      shouldHideHeader({
        current: 900,
        previous: 800,
        open: false,
        mega: false,
        headerHasFocus: false,
        isExplorerPinned: true,
      }),
    ).toBe(false);
  });
});
