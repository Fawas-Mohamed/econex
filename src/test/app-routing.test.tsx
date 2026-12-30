import { QueryClient } from "@tanstack/react-query";
import {
  createRouter,
  createMemoryHistory,
  RouterProvider,
  rootRouteId,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Keep the real routes and loaders, but omit the HTML shell and external styles in jsdom.
vi.mock("../routes/__root", async () => {
  const { createRootRoute } = await import("@tanstack/react-router");
  return { Route: createRootRoute() };
});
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
    "/request-quote/fan-coil-maintenance",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms",
  ])("matches the requested website page %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

it.each(["/services/fan-coil-preventive-maintenance", "/request-quote/fan-coil-maintenance"])(
  "opens the specialist quote from %s",
  async (entry) => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: [entry] }),
    });
    render(<RouterProvider router={router} />);
    if (entry.startsWith("/services")) {
      fireEvent.click(await screen.findByRole("link", { name: /Request a maintenance quote/ }));
    }
    const form = await screen.findByRole("form", { name: "Building and contact details" });
    expect(form).toHaveFormValues({
      categorySlug: "in-suite-maintenance",
      service: "fan-coil-preventive-maintenance",
    });
    expect(router.state.location.pathname).toBe("/request-quote/fan-coil-maintenance");
  },
);
