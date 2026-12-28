import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const styles = readFileSync(resolve(process.cwd(), "src/styles.css"), "utf8");
const site = readFileSync(resolve(process.cwd(), "src/components/site.tsx"), "utf8");

describe("homepage theme styling", () => {
  it("defines separate light and dark homepage intro treatments", () => {
    expect(styles).toContain(".dark .story-panel--intro .hero-shade");
    expect(styles).toContain(":root:not(.dark) .story-panel--intro");
    expect(styles).toContain(":root:not(.dark) .story-panel--intro .hero-shade");
  });

  it("uses the existing root dark class and does not replace the theme system", () => {
    expect(styles).toContain(".dark .story-panel--intro");
    expect(site).toContain('document.documentElement.classList.toggle("dark", next)');
  });

  it("uses the light header logo in every theme", () => {
    expect(site).toContain('<BrandLogo background="light"');
  });

  it("keeps emergency dispatch controls readable in the light homepage hero", () => {
    expect(styles).toContain(":root:not(.dark) .story-panel--intro .home-service-emergency");
    expect(styles).toContain(":root:not(.dark) .story-panel--intro .home-service-emergency strong");
  });

  it("matches internal-page header logos to the homepage logo treatment", () => {
    expect(styles).toContain(".site-header:not(.home-header) .logo-wrap");
    expect(styles).toContain(".site-header:not(.home-header) .logo-wrap .brand-logo--light");
  });

  it("defines matching theme-aware shared PageHero treatments", () => {
    expect(styles).toContain(".dark .page-hero");
    expect(styles).toContain(":root:not(.dark) .page-hero");
  });
});
