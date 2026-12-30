import {
  createRouter,
  createMemoryHistory,
  RouterProvider,
  createRootRoute,
  Outlet,
} from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { it, expect, vi } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { services, serviceCategories } from "../data/content";
import { Navbar } from "../components/site";
import { RevealGroup } from "../components/reveal";

vi.mock("../routes/__root", () => ({
  Route: createRootRoute({
    component: () => (
      <>
        <Navbar />
        <Outlet />
      </>
    ),
  }),
}));

async function visit(entry: string) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [entry] }),
  });
  await router.load();
  render(<RouterProvider router={router} />);
  return router;
}

const links = (selector: string) =>
  Array.from(document.querySelectorAll(selector), (a) => a.getAttribute("href"));
it("renders all 14 unique service destinations in the catalogue and menu", async () => {
  const router = await visit("/services");
  const expected = services.map((s) => "/services/" + s.slug);
  expect(new Set(expected).size).toBe(14);
  expect(links(".service-grid a")).toEqual(expected);
  for (const path of expected)
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe("/services/$slug");
  fireEvent.click(screen.getByRole("button", { name: "Services" }));
  expect(links(".mega-service-link").sort()).toEqual([...expected].sort());
});

it.each(serviceCategories)(
  "filters $slug and links to both breadcrumb parents",
  async ({ slug, title }) => {
    await visit("/services/" + slug);
    expect(links(".service-grid a")).toEqual(
      services.filter((s) => s.categorySlug === slug).map((s) => "/services/" + s.slug),
    );
    const nav = within(screen.getByRole("navigation", { name: "Breadcrumb" }));
    expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(nav.getByRole("link", { name: "Services" })).toHaveAttribute("href", "/services");
    expect(nav.getByText(title)).toHaveAttribute("aria-current", "page");
  },
);

it("caps only the stagger and preserves short groups", () => {
  const { container } = render(
    <RevealGroup stagger={20}>
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i}>{i}</span>
      ))}
    </RevealGroup>,
  );
  const delays = Array.from(container.querySelectorAll("span"), (el) =>
    el.style.getPropertyValue("--reveal-delay"),
  );
  expect(delays.slice(0, 4)).toEqual(["0ms", "20ms", "40ms", "60ms"]);
  expect(delays[13]).toBe("140ms");
});

it("keeps the complete native property prompt and both choices in the responsive grid", async () => {
  await visit("/request-quote");
  const property = screen.getByRole("combobox", { name: /Property classification/ });
  expect(property.closest(".project-context .form-grid")).toBeTruthy();
  expect(property).toHaveDisplayValue("Select a property classification");
  for (const value of ["Commercial Units", "High-Rise Residential"]) {
    fireEvent.change(property, { target: { value } });
    expect(property).toHaveDisplayValue(value);
  }
  expect(screen.getByRole("combobox", { name: /Service category/ })).toHaveValue("");
});
