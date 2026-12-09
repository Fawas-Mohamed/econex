export type SystemId =
  | "hvac-air-conditioning"
  | "plumbing"
  | "electrical"
  | "ventilation"
  | "refrigeration"
  | "building-maintenance";
export type Point3 = [number, number, number];
export type FloorSelection = "all" | "ground" | "first" | "second" | "roof";
export const buildingSystems: {
  id: SystemId;
  label: string;
  number: string;
  color: string;
  point: Point3;
  camera: Point3;
  target: Point3;
  description: string;
}[] = [
  {
    id: "hvac-air-conditioning",
    label: "HVAC",
    number: "01",
    color: "#00cbb0",
    point: [2.8, 6.35, 0.65],
    camera: [7.4, 7.6, 8.5],
    target: [2.5, 6.1, 0.3],
    description: "Rooftop condensers, indoor cooling units and illustrative refrigerant routes.",
  },
  {
    id: "plumbing",
    label: "Plumbing",
    number: "02",
    color: "#4ca9ed",
    point: [-2.05, 2.85, 1.55],
    camera: [-6.4, 5.2, 8.6],
    target: [-1.9, 2.7, 0.2],
    description: "Separate cold-water supply and drainage routes connect fixtures on both floors.",
  },
  {
    id: "electrical",
    label: "Electrical",
    number: "03",
    color: "#f4bc58",
    point: [0.2, 0.82, 1.92],
    camera: [5.4, 4.8, 8.6],
    target: [0.2, 2.0, 0.3],
    description: "Distribution board, rising cable tray and lighting circuits across the building.",
  },
  {
    id: "ventilation",
    label: "Ventilation",
    number: "04",
    color: "#ae95ed",
    point: [0.72, 6.65, -0.82],
    camera: [4.8, 8.5, 8],
    target: [0.5, 6.2, -0.6],
    description: "Supply and extract routes, ceiling diffusers and rooftop air equipment.",
  },
  {
    id: "building-maintenance",
    label: "Maintenance",
    number: "05",
    color: "#8acfc0",
    point: [2.5, 3.2, 1.9],
    camera: [6.8, 5.4, 8.2],
    target: [2.2, 3.1, 1.1],
    description: "Inspection points highlight key areas for routine building care.",
  },
  {
    id: "refrigeration",
    label: "Refrigeration",
    number: "06",
    color: "#42d9bd",
    point: [-2.2, 0.65, -0.8],
    camera: [-6.4, 3.2, 7.5],
    target: [-1.8, 0.9, -0.6],
    description: "Illustrative refrigeration equipment and insulated cooling connections.",
  },
];
export const OVERVIEW_CAMERA: Point3 = [10, 8, 13];
export const OVERVIEW_TARGET: Point3 = [0, 3.15, 0];
export function systemVisible(id: SystemId, selected: string, isolate: boolean) {
  return !isolate || id === selected;
}
export function floorOffset(floor: number, exploded: boolean) {
  return exploded ? floor * 0.65 : 0;
}
export function getSystem(id: string) {
  return buildingSystems.find((s) => s.id === id);
}
export function floorTarget(floor: FloorSelection) {
  const targets: Record<FloorSelection, number | null> = {
    all: null,
    ground: 0.8,
    first: 2.6,
    second: 4.4,
    roof: 5.9,
  };
  return targets[floor];
}
