import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRouter,
  createRootRoute,
  RouterProvider,
  Outlet,
} from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { Navbar, Footer } from "../components/site";
import { clientConfig } from "../data/client-config";
import { clientInformation } from "../data/content";
import { brand } from "../data/brand";

const messaging = vi.hoisted(() => ({ href: null as string | null }));
vi.mock(import("../data/client-config"), async (importOriginal) => {
  const config = await importOriginal();
  return {
    ...config,
    clientConfig: {
      ...config.clientConfig,
      get whatsappHref() {
        return messaging.href;
      },
    },
  };
});

vi.mock("../routes/__root", () => ({
  Route: createRootRoute({
    component: () => (
      <>
        <Navbar />
        <Outlet />
        <Footer />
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
}

it.each([false, true])("uses the approved artwork in both placements (dark=%s)", async (dark) => {
  document.documentElement.classList.toggle("dark", dark);
  try {
    await visit("/contact");
    for (const parent of [".logo-wrap", ".footer-logo"]) {
      const image = document.querySelector(parent + " img");
      expect(image).toHaveAttribute("src", brand.logos.onLight);
      expect(image).toHaveAttribute("alt", brand.logoAlt);
    }
  } finally {
    document.documentElement.classList.remove("dark");
  }
});

it("omits unconfigured messaging and keeps the general phone", async () => {
  await visit("/contact");
  expect(screen.queryByText(/message us|messaging channel/i)).toBeNull();
  expect(document.querySelector(".footer-whatsapp")).toBeNull();
  expect(document.querySelector(".contact-method-grid a")).toHaveAttribute(
    "href",
    "tel:" + clientConfig.contactPhone.e164,
  );
});

it("renders a keyboard accessible link only when configured", async () => {
  const previous = messaging.href;
  try {
    messaging.href = window.location.href;
    await visit("/contact");
    const link = within(document.querySelector<HTMLElement>(".contact-method-grid")!).getByRole(
      "link",
      { name: /WhatsApp EverBreeze Comfort/ },
    );
    expect(link).toHaveAttribute("href", clientConfig.whatsappHref);
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    link.focus();
    expect(link).toHaveFocus();
  } finally {
    messaging.href = previous;
  }
});

it("omits the entire empty credentials section", async () => {
  await visit("/about");
  expect(document.querySelector("#clients")).toBeNull();
  expect(screen.queryByText(/pending EverBreeze Comfort approval/i)).toBeNull();
});

it("renders only groups with configured entries", async () => {
  const group = clientInformation[1];
  group.items.push("Test-only entry");
  try {
    await visit("/about");
    expect(document.querySelectorAll(".client-information-card")).toHaveLength(1);
    expect(screen.getByText("Test-only entry")).toBeVisible();
    expect(screen.getByRole("heading", { name: group.title })).toBeVisible();
  } finally {
    group.items.pop();
  }
});

it("retains customer guidance and quote navigation without the internal note", async () => {
  await visit("/services/fan-coil-preventive-maintenance");
  expect(screen.getByRole("heading", { name: "What customers can expect" })).toBeVisible();
  expect(screen.getByText(/Discuss access and equipment details first/)).toBeVisible();
  expect(screen.getByRole("link", { name: /Request a maintenance quote/ })).toHaveAttribute(
    "href",
    "/request-quote/fan-coil-maintenance",
  );
  expect(document.body.textContent).not.toMatch(
    /supplied repository|original field checklist|adapted reference process/i,
  );
});
