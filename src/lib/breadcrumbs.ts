import { projects, serviceCategories, services } from "../data/content";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export const breadcrumbRouteMap: Record<string, string> = {
  "/services": "Services",
  "/services/$slug": "Services",
  "/projects": "Projects",
  "/projects/$slug": "Projects",
  "/about": "About",
  "/maintenance": "Maintenance",
  "/industries": "Industries",
  "/contact": "Contact",
  "/faq": "FAQ",
  "/book-service": "Book a Service",
  "/request-quote": "Request a Quote",
  "/privacy-policy": "Privacy Policy",
  "/terms": "Terms",
};

function getDynamicTitle(pathname: string): string | undefined {
  const segments = pathname.split("/").filter(Boolean);
  const [section, slug] = segments;
  if (!slug) return undefined;

  if (section === "services") {
    return (
      serviceCategories.find((category) => category.slug === slug)?.title ??
      services.find((service) => service.slug === slug)?.title
    );
  }
  if (section === "projects") {
    return projects.find((project) => project.slug === slug)?.title;
  }
  return undefined;
}

export function buildBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  if (normalizedPath === "/") return [{ label: "Home" }];

  const segments = normalizedPath.split("/").filter(Boolean);
  const section = segments[0];
  const routeKey =
    segments.length > 1 && (section === "services" || section === "projects")
      ? `/${section}/$slug`
      : `/${section}`;
  const sectionLabel = breadcrumbRouteMap[routeKey];

  if (!sectionLabel) return [{ label: "Home", href: "/" }];

  if (segments.length > 1) {
    const currentLabel = getDynamicTitle(normalizedPath);
    if (section === "services" && !currentLabel) {
      return [{ label: "Home", href: "/" }, { label: sectionLabel, href: "/services" }];
    }
    return [
      { label: "Home", href: "/" },
      { label: sectionLabel, href: `/${section}` },
      { label: currentLabel ?? sectionLabel },
    ];
  }

  return [{ label: "Home", href: "/" }, { label: sectionLabel }];
}
