import { services } from "../data/content";
import type { SystemId } from "./building-systems";

type ExplorerChapterConfig = {
  id: string;
  number: string;
  label: string;
  serviceSlug: string;
  modelSystem: SystemId;
};

const chapterConfigs = [
  {
    id: "hvac",
    number: "01",
    label: "HVAC",
    serviceSlug: "fan-coil-preventive-maintenance",
    modelSystem: "hvac-air-conditioning",
  },
  {
    id: "plumbing",
    number: "02",
    label: "Plumbing",
    serviceSlug: "drain-pan-restoration",
    modelSystem: "plumbing",
  },
  {
    id: "electrical",
    number: "03",
    label: "Electrical",
    serviceSlug: "actuator-replacement",
    modelSystem: "electrical",
  },
  {
    id: "ventilation",
    number: "04",
    label: "Ventilation",
    serviceSlug: "erv-preventive-maintenance",
    modelSystem: "ventilation",
  },
  {
    id: "building-maintenance",
    number: "05",
    label: "Maintenance",
    serviceSlug: "hallway-grille-cleaning",
    modelSystem: "building-maintenance",
  },
  {
    id: "refrigeration",
    number: "06",
    label: "Refrigeration",
    serviceSlug: "heat-pump-replacement",
    modelSystem: "refrigeration",
  },
] satisfies ExplorerChapterConfig[];

export const explorerChapters = chapterConfigs.map((chapter) => {
  const service = services.find((item) => item.slug === chapter.serviceSlug);
  if (!service) {
    throw new Error(`Missing service content for explorer chapter "${chapter.id}".`);
  }

  return {
    ...chapter,
    icon: service.icon,
    heading: service.short,
    description: service.description,
    capabilities: service.features,
  };
});

export type ExplorerChapter = (typeof explorerChapters)[number];
