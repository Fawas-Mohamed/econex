import { describe, expect, it } from "vitest";
import { buildBreadcrumbs } from "../lib/breadcrumbs";
import { projects, services } from "../data/content";

describe("buildBreadcrumbs", () => {
  it.each([
    ["/services", "Services"],
    ["/projects", "Projects"],
    ["/about", "About"],
    ["/maintenance", "Maintenance"],
    ["/industries", "Industries"],
    ["/contact", "Contact"],
    ["/faq", "FAQ"],
    ["/book-service", "Book a Service"],
    ["/request-quote", "Request a Quote"],
    ["/privacy-policy", "Privacy Policy"],
    ["/terms", "Terms"],
  ])("builds the route map crumb for %s", (path, label) => {
    expect(buildBreadcrumbs(path)).toEqual([{ label: "Home", href: "/" }, { label }]);
  });

  it("uses the service title for dynamic service routes", () => {
    const service = services[0]!;
    expect(buildBreadcrumbs(`/services/${service.slug}`)).toEqual([
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: service.title },
    ]);
  });

  it("uses the project title for dynamic project routes", () => {
    const project = projects[0]!;
    expect(buildBreadcrumbs(`/projects/${project.slug}`)).toEqual([
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects" },
      { label: project.title },
    ]);
  });
});
