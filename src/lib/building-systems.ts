export type SystemId = "hvac-air-conditioning" | "plumbing" | "electrical" | "ventilation";
export type Point3 = [number, number, number];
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
    color: "#23cbb4",
    point: [3, 0.55, 0.85],
    camera: [6.8, 3.3, 6.2],
    target: [2.4, 0.9, 0.3],
    description: "Outdoor condenser, indoor cooling units and insulated refrigerant lines.",
  },
  {
    id: "plumbing",
    label: "Plumbing",
    number: "02",
    color: "#4ca9ed",
    point: [-1.55, 1.05, -0.62],
    camera: [-5.3, 3.8, 6],
    target: [-1.9, 1.1, 0.2],
    description: "Separate cold-water supply and drainage routes connect fixtures on both floors.",
  },
  {
    id: "electrical",
    label: "Electrical",
    number: "03",
    color: "#f4bc58",
    point: [0.2, 0.82, 1.64],
    camera: [4, 3.5, 6.5],
    target: [0.2, 1.4, 0.3],
    description: "Distribution board, rising cable tray and lighting circuits across the building.",
  },
  {
    id: "ventilation",
    label: "Ventilation",
    number: "04",
    color: "#ae95ed",
    point: [0.72, 4, -0.82],
    camera: [4.5, 6.2, 6],
    target: [0.5, 3.3, -0.6],
    description: "Supply and extract ducts, ceiling diffusers and a rooftop air-handling unit.",
  },
];
export const OVERVIEW_CAMERA: Point3 = [8.5, 6.5, 10.5];
export const OVERVIEW_TARGET: Point3 = [0, 1.6, 0];
export function systemVisible(id: SystemId, selected: string, isolate: boolean) {
  return !isolate || id === selected;
}
export function floorOffset(floor: number, exploded: boolean) {
  return exploded ? floor * 0.75 : 0;
}
export function getSystem(id: string) {
  return buildingSystems.find((s) => s.id === id);
}
