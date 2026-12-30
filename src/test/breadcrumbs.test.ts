import { describe, expect, it } from "vitest";
import { buildBreadcrumbs } from "../lib/breadcrumbs";
import { projects, serviceCategories, services } from "../data/content";

describe("buildBreadcrumbs", () => {
  it("keeps home and unknown paths safe", () => {
    expect(buildBreadcrumbs("/")).toEqual([{ label: "Home" }]);
    expect(buildBreadcrumbs("/unknown")).toEqual([{ label: "Home", href: "/" }]);
    expect(buildBreadcrumbs("/services/unknown")).toEqual([
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
    ]);
  });

  it.each(serviceCategories)("uses the category label for $slug", ({ slug, title }) => {
    expect(buildBreadcrumbs("/services/" + slug + "/")).toEqual([
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: title },
    ]);
  });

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
