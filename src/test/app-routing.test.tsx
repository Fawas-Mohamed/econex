import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it.each([
    "/services",
    "/services/electrical",
    "/services/in-suite-maintenance",
    "/services/preventive-maintenance",
    "/services/project-solutions",
    "/services/repair-and-services",
    "/services/fan-coil-preventive-maintenance",
    "/services/fan-coil-repair-replacement",
    "/about",
    "/projects",
    "/projects/tropical-villa",
    "/scope-estimator",
    "/maintenance",
    "/industries",
    "/book-service",
    "/request-quote",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms",
  ])("matches the requested website page %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
