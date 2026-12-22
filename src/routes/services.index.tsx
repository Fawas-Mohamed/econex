import { createFileRoute } from "@tanstack/react-router";
import { ServiceCatalog } from "../components/service-catalog";
import { pageHead } from "../data/content";

export const Route = createFileRoute("/services/")({
  head: () =>
    pageHead(
      "Services",
      "Explore EverBreeze Comfort in-suite maintenance, preventive maintenance, project solutions, and repair services.",
    ),
  component: ServiceCatalog,
});
