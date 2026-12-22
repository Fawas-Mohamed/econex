import { describe, expect, it } from "vitest";
import {
  fanCoilMaintenanceSteps,
  fanCoilRepairPaths,
  serviceCategories,
  services,
} from "../data/content";

describe("EverBreeze Comfort service catalogue", () => {
  it("exposes the four approved top-level categories", () => {
    expect(serviceCategories.map(({ title }) => title)).toEqual([
      "In-Suite Maintenance",
      "Preventive Maintenance",
      "Project Solutions",
      "Repair and Services",
    ]);
  });

  it("contains all fourteen specified individual services with unique slugs", () => {
    expect(services).toHaveLength(14);
    expect(new Set(services.map(({ slug }) => slug)).size).toBe(services.length);
    expect(services.map(({ title }) => title)).toEqual([
      "Fan Coil Preventive Maintenance",
      "Heat Pump Preventive Maintenance",
      "Dryer Vent Preventive Maintenance",
      "ERV Preventive Maintenance",
      "Hallway Grille Cleaning",
      "Fan Coil Retrofit",
      "Heat Pump Replacement",
      "Fan Coil Repair and Replacement",
      "Actuator Replacement",
      "Heat Pump Repair and Replacement",
      "Drain Pan Restoration",
      "HVAC Mold Remediation",
      "Thermostat Installation and Replacement",
      "Emergency HVAC Repair",
    ]);
  });

  it("keeps maintenance and repair entries within approved categories", () => {
    expect(
      services.filter((service) => service.categorySlug === "in-suite-maintenance"),
    ).toHaveLength(5);
    expect(
      services.filter((service) => service.categorySlug === "preventive-maintenance"),
    ).toHaveLength(0);
    expect(services.filter((service) => service.categorySlug === "project-solutions")).toHaveLength(
      2,
    );
    expect(
      services.filter((service) => service.categorySlug === "repair-and-services"),
    ).toHaveLength(7);
    expect(
      services.some(({ slug }) =>
        ["electrical", "plumbing", "refrigeration", "building-maintenance"].includes(slug),
      ),
    ).toBe(false);
    expect(
      services
        .find(({ slug }) => slug === "erv-preventive-maintenance")
        ?.features.join(" ")
        .toLowerCase(),
    ).not.toContain("humidifier");
  });

  it("includes eight adapted fan coil maintenance steps", () => {
    expect(fanCoilMaintenanceSteps).toHaveLength(8);
    expect(fanCoilMaintenanceSteps.map(([title]) => title)).toEqual([
      "Prepare the suite",
      "Review the filter and grilles",
      "Care for the coil",
      "Check the drain path",
      "Inspect the blower",
      "Observe airflow and temperature",
      "Review water-side components",
      "Record findings",
    ]);
  });

  it("keeps the known-work and symptom-guided fan coil paths distinct", () => {
    expect(fanCoilRepairPaths.known).toContain("Actuator replacement");
    expect(fanCoilRepairPaths.symptoms).toContain("Water leakage");
    expect(fanCoilRepairPaths.known).not.toContain("Water leakage");
    expect(fanCoilRepairPaths.symptoms).not.toContain("Fan coil replacement");
  });
});
