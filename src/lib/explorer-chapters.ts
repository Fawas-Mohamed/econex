import { services } from "../data/content";
import type { SystemId } from "./building-systems";

type ExplorerChapterConfig = {
  id: string;
  number: string;
  label: string;
  serviceSlug: string;
  modelSystem: SystemId | null;
  modelNote?: string;
};

const chapterConfigs = [
  {
    id: "hvac",
    number: "01",
    label: "HVAC",
    serviceSlug: "hvac-air-conditioning",
    modelSystem: "hvac-air-conditioning",
  },
  {
    id: "plumbing",
    number: "02",
    label: "Plumbing",
    serviceSlug: "plumbing",
    modelSystem: "plumbing",
  },
  {
    id: "electrical",
    number: "03",
    label: "Electrical",
    serviceSlug: "electrical",
    modelSystem: "electrical",
  },
  {
    id: "ventilation",
    number: "04",
    label: "Ventilation",
    serviceSlug: "ventilation",
    modelSystem: "ventilation",
  },
  {
    id: "building-maintenance",
    number: "05",
    label: "Maintenance",
    serviceSlug: "building-maintenance",
    modelSystem: null,
    modelNote:
      "The illustrative model does not contain a separate maintenance component; the viewer returns to the complete building overview.",
  },
  {
    id: "refrigeration",
    number: "06",
    label: "Refrigeration",
    serviceSlug: "refrigeration",
    modelSystem: null,
    modelNote:
      "Refrigeration equipment is not modeled separately; the viewer does not imply that the air-conditioning components shown represent refrigeration units.",
  },
] satisfies ExplorerChapterConfig[];

export const explorerChapters = chapterConfigs.map((chapter) => {
  const service = services.find((item) => item.slug === chapter.serviceSlug);
  if (!service) {
    throw new Error(`Missing service content for explorer chapter "${chapter.id}".`);
  }

  return {
    ...chapter,
    heading: service.short,
    description: service.description,
    capabilities: service.features,
  };
});

export type ExplorerChapter = (typeof explorerChapters)[number];
