import architecture from "../assets/hero-building.png";
import hvac from "../assets/svc-hvac.webp";
import maintenance from "../assets/svc-building-maintenance.webp";
import ventilation from "../assets/svc-ventilation.webp";
import installationRepair from "../assets/svc-installation-repair.webp";
import why from "../assets/why-econex.webp";
import residential from "../assets/residential.webp";
import villa from "../assets/proj-villa.png";
import { AirVent, Droplets, Building2, Wind, Wrench, Settings2 } from "lucide-react";
export const images = {
  architecture,
  hvac,
  electrical: installationRepair,
  maintenance,
  why,
  residential,
  villa,
};
export const serviceCategories = [
  {
    slug: "in-suite-maintenance",
    title: "In-Suite Maintenance",
    short: "Planned care for equipment inside condominium suites.",
    description:
      "Explore preventive maintenance for fan coils, heat pumps, ERVs, dryer vents and hallway grilles.",
    image: hvac,
    icon: AirVent,
  },
  {
    slug: "preventive-maintenance",
    title: "Preventive Maintenance",
    short: "A planned approach to equipment care.",
    description:
      "Discuss a maintenance program for your property. The exact building-wide service classification is awaiting EverBreeze Comfort confirmation.",
    image: maintenance,
    icon: Building2,
  },
  {
    slug: "project-solutions",
    title: "Project Solutions",
    short: "Plan equipment retrofit and replacement work.",
    description: "Explore fan coil retrofit and heat pump replacement project enquiries.",
    image: installationRepair,
    icon: Wrench,
  },
  {
    slug: "repair-and-services",
    title: "Repair and Services",
    short: "Get help with HVAC faults, replacements and urgent issues.",
    description: "Explore repair and service options for condominium HVAC equipment.",
    image: ventilation,
    icon: Settings2,
  },
] as const;
export type ServiceCategory = (typeof serviceCategories)[number];

const categoryTitle = (slug: string) =>
  serviceCategories.find((category) => category.slug === slug)!.title;
const item = (
  slug: string,
  number: string,
  title: string,
  categorySlug: string,
  short: string,
  description: string,
  image: string,
  icon: typeof AirVent,
  features: string[],
  problems: string[],
  benefit: string,
) => ({
  slug,
  number,
  title,
  categorySlug,
  category: categoryTitle(categorySlug),
  short,
  description,
  image,
  icon,
  features,
  problems,
  benefit,
});

export const services = [
  item(
    "fan-coil-preventive-maintenance",
    "01",
    "Fan Coil Preventive Maintenance",
    "in-suite-maintenance",
    "Keep your in-suite fan coil clean, checked and ready for seasonal use.",
    "A maintenance visit can include accessible filter and grille care, coil and drain inspection, airflow checks and a clear record of observed conditions. Final scope depends on the equipment and approved EverBreeze Comfort procedures.",
    hvac,
    AirVent,
    [
      "Filter and grille inspection",
      "Coil and drain care",
      "Blower and water-side visual checks",
      "Airflow and temperature observations",
    ],
    [
      "Reduced airflow",
      "Unusual noise",
      "Water around the unit",
      "Inconsistent heating or cooling",
      "Musty odours",
    ],
    "A planned inspection can identify visible maintenance needs and provide a clearer record of the unit's condition.",
  ),
  item(
    "heat-pump-preventive-maintenance",
    "02",
    "Heat Pump Preventive Maintenance",
    "in-suite-maintenance",
    "Plan routine attention for an in-suite heat pump.",
    "A preventive visit is an opportunity to review accessible filters, airflow, controls and visible equipment condition. Service scope is confirmed against the installed model.",
    hvac,
    AirVent,
    [
      "Filter and airflow review",
      "Accessible component inspection",
      "Control operation observations",
    ],
    ["Reduced airflow", "Unusual noise", "Inconsistent temperatures"],
    "Routine attention helps property teams and residents understand equipment condition.",
  ),
  item(
    "dryer-vent-preventive-maintenance",
    "03",
    "Dryer Vent Preventive Maintenance",
    "in-suite-maintenance",
    "Keep the dryer exhaust path on the maintenance plan.",
    "Arrange an assessment of the accessible dryer vent path and discuss cleaning requirements for the suite or building.",
    ventilation,
    Wind,
    ["Accessible vent path review", "Cleaning scope discussion", "Condition notes"],
    ["Longer drying times", "Visible lint", "Poor exhaust flow"],
    "A clear maintenance scope helps address lint and airflow concerns.",
  ),
  item(
    "erv-preventive-maintenance",
    "04",
    "ERV Preventive Maintenance",
    "in-suite-maintenance",
    "Support the condition and airflow of an in-suite energy recovery ventilator.",
    "ERV maintenance can include filter and core review, accessible condensate care, fan inspection and control observations, subject to the unit manufacturer's instructions and approved EverBreeze Comfort scope.",
    ventilation,
    Wind,
    [
      "Filter inspection",
      "Core condition review",
      "Accessible drain and pan check",
      "Fan and control observations",
    ],
    ["Stuffy rooms", "Dust around grilles", "Unusual operating noise", "Persistent odours"],
    "A planned review helps make visible ERV maintenance needs easier to understand.",
  ),
  item(
    "hallway-grille-cleaning",
    "05",
    "Hallway Grille Cleaning",
    "in-suite-maintenance",
    "Coordinate cleaning of accessible hallway grilles.",
    "Discuss a building or suite program for cleaning accessible hallway grilles. Access, surfaces and the exact cleaning scope should be confirmed before scheduling.",
    ventilation,
    Wind,
    ["Access and surface review", "Cleaning scope confirmation", "Program coordination"],
    ["Visible dust", "Airflow concerns", "Grille buildup"],
    "A defined scope supports consistent maintenance coordination.",
  ),
  item(
    "fan-coil-retrofit",
    "06",
    "Fan Coil Retrofit",
    "project-solutions",
    "Discuss a planned fan coil retrofit for your property.",
    "A retrofit enquiry starts with the building context, existing equipment and project requirements. Scope, feasibility and next steps require property-specific review.",
    hvac,
    Wrench,
    [
      "Review building and equipment context",
      "Discuss project requirements",
      "Confirm a property-specific scope",
    ],
    ["Ageing equipment", "Repeated repair needs", "Planned system upgrades"],
    "A structured enquiry gives the project team the information needed to discuss next steps.",
  ),
  item(
    "heat-pump-replacement",
    "07",
    "Heat Pump Replacement",
    "project-solutions",
    "Plan a heat pump replacement enquiry around the existing installation.",
    "Share the equipment and property context so replacement requirements can be reviewed. No savings, timing or suitability are assumed before assessment.",
    hvac,
    Wrench,
    ["Review existing equipment", "Discuss site requirements", "Confirm project scope"],
    ["Equipment at end of service life", "Recurring performance issues", "Planned replacement"],
    "A project discussion can clarify the information needed to assess replacement options.",
  ),
  item(
    "fan-coil-repair-replacement",
    "08",
    "Fan Coil Repair and Replacement",
    "repair-and-services",
    "Describe a known repair requirement or tell us what you are noticing.",
    "Start with the work you believe is needed, or choose symptoms to help describe the issue. These selections guide an enquiry and do not diagnose the fault.",
    hvac,
    Wrench,
    [
      "Fan coil repair enquiry",
      "Fan coil replacement enquiry",
      "Actuator replacement enquiry",
      "Describe another requirement",
    ],
    [
      "Unusual equipment noise",
      "Unit not switching on",
      "Unit not switching off",
      "Reduced airflow",
      "Water leakage",
      "Heating or cooling concerns",
    ],
    "Clear observations help frame an enquiry. Equipment assessment is needed to establish the cause.",
  ),
  item(
    "actuator-replacement",
    "09",
    "Actuator Replacement",
    "repair-and-services",
    "Enquire about an actuator that may need attention.",
    "Describe the equipment and observed behaviour. The cause and required component should be confirmed through an appropriate assessment.",
    hvac,
    Wrench,
    ["Equipment details", "Observed operation", "Repair requirement review"],
    ["Heating or cooling not responding", "Valve operation concerns", "Unusual cycling"],
    "A focused enquiry can help identify the equipment information needed for review.",
  ),
  item(
    "heat-pump-repair-replacement",
    "10",
    "Heat Pump Repair and Replacement",
    "repair-and-services",
    "Discuss a heat pump fault or replacement requirement.",
    "Share the symptoms or known work requirement so the equipment and appropriate next steps can be reviewed.",
    hvac,
    Wrench,
    ["Repair enquiry", "Replacement enquiry", "Equipment and symptom details"],
    ["Unusual noise", "Reduced airflow", "Inconsistent temperatures"],
    "An assessment helps distinguish the reported symptom from its cause.",
  ),
  item(
    "drain-pan-restoration",
    "11",
    "Drain Pan Restoration",
    "repair-and-services",
    "Enquire about a damaged or deteriorated HVAC drain pan.",
    "Describe visible condition or water concerns. The pan, drain and surrounding equipment require review before a restoration scope can be confirmed.",
    maintenance,
    Droplets,
    ["Condition review", "Water concern description", "Restoration scope discussion"],
    ["Water around equipment", "Visible corrosion", "Recurring drain concerns"],
    "A prompt, clear enquiry helps communicate visible water and equipment conditions.",
  ),
  item(
    "hvac-mold-remediation",
    "12",
    "HVAC Mold Remediation",
    "repair-and-services",
    "Request a review of visible mould or persistent musty odours around HVAC equipment.",
    "Describe what you have observed. The presence, extent and appropriate remediation approach require qualified on-site assessment; symptoms alone do not confirm mould.",
    ventilation,
    Wind,
    ["Describe observed conditions", "Share equipment context", "Request an assessment"],
    ["Musty odours", "Visible growth", "Recurring moisture"],
    "A professional assessment is needed before deciding on remediation work.",
  ),
  item(
    "thermostat-installation-replacement",
    "13",
    "Thermostat Installation and Replacement",
    "repair-and-services",
    "Enquire about installing or replacing an HVAC thermostat.",
    "Share the existing thermostat and equipment details, if known. Compatibility and installation requirements need to be confirmed for the system.",
    hvac,
    Settings2,
    ["Existing equipment details", "Installation enquiry", "Replacement enquiry"],
    ["Controls not responding", "Inconsistent setpoint behaviour", "Planned thermostat change"],
    "Equipment details help establish the information needed to review compatibility.",
  ),
  item(
    "emergency-hvac-repair",
    "14",
    "Emergency HVAC Repair",
    "repair-and-services",
    "Describe an urgent HVAC issue and request contact about next steps.",
    "For immediate danger, follow building emergency procedures and contact local emergency services. Website enquiries are demonstrations and are not monitored dispatch; urgent availability must be confirmed directly with EverBreeze Comfort.",
    hvac,
    Wrench,
    [
      "Describe the urgent issue",
      "Share the equipment and property context",
      "Confirm a direct contact route",
    ],
    ["Active water leak", "No heating or cooling", "Equipment stopped operating"],
    "Use a confirmed direct contact route for urgent service; this demonstration form does not dispatch a technician.",
  ),
];
export type Service = (typeof services)[number];
export const fanCoilMaintenanceSteps = [
  [
    "Prepare the suite",
    "Confirm access, isolate equipment power where appropriate and protect nearby finishes.",
  ],
  [
    "Review the filter and grilles",
    "Inspect the filter and accessible supply and return grilles; clean or replace only as the approved scope allows.",
  ],
  [
    "Care for the coil",
    "Inspect and clean accessible coil surfaces using methods and products compatible with the equipment.",
  ],
  [
    "Check the drain path",
    "Review the drain pan and condensate line, clear accessible debris and check the float switch where fitted.",
  ],
  [
    "Inspect the blower",
    "Look over the blower wheel, motor and mounts for visible buildup, noise or vibration concerns.",
  ],
  [
    "Observe airflow and temperature",
    "Check operation and note airflow or temperature observations where access and conditions allow.",
  ],
  [
    "Review water-side components",
    "Visually check accessible valves, hoses and insulation for wear or signs of seepage.",
  ],
  [
    "Record findings",
    "Summarise completed work, observations and items that may need further assessment.",
  ],
] as const;
export const fanCoilRepairPaths = {
  known: [
    "Fan coil repair",
    "Fan coil replacement",
    "Actuator replacement",
    "Other identified work",
  ],
  symptoms: [
    "Unusual equipment noise",
    "Unit not switching on",
    "Unit not switching off",
    "Reduced airflow",
    "Water leakage",
    "Heating or cooling problem",
    "Other symptom",
  ],
} as const;
export const getServiceCategoryPath = (slug: string) => `/services/${slug}` as const;

export const whyPoints = [
  {
    id: "connected-services",
    number: "01",
    title: "Condominium HVAC service options",
    description: "In-suite care, preventive maintenance, project enquiries and repair services.",
    image: maintenance,
    accent: "#00cbb0",
  },
  {
    id: "understand-the-requirement",
    number: "02",
    title: "Start with your requirements",
    description: "Understand the property and the issue before considering the work required.",
    image: installationRepair,
    accent: "#f4bc58",
  },
  {
    id: "residential-commercial",
    number: "03",
    title: "Property-specific requirements",
    description: "Discuss the building, equipment and scope before planning work.",
    image: residential,
    accent: "#4ca9ed",
  },
  {
    id: "multi-system-requirements",
    number: "04",
    title: "Start with the equipment",
    description: "Share what is installed and what you have observed to help frame an enquiry.",
    image: images.electrical,
    accent: "#ae95ed",
  },
  {
    id: "building-maintenance-services",
    number: "05",
    title: "A preventive approach",
    description: "Discuss a planned maintenance approach for the property with EverBreeze Comfort.",
    image: maintenance,
    accent: "#8acfc0",
  },
] as const;

export const heroSlogans: readonly [] | readonly [string, string, string, string, string] = [];

export const clientInformation = [
  { id: "major-clients", title: "Major clients", items: [] as string[] },
  { id: "certifications", title: "Certifications", items: [] as string[] },
  { id: "memberships", title: "Memberships", items: [] as string[] },
  { id: "property-management", title: "Property management companies", items: [] as string[] },
] as const;
export function getClientGroups() {
  return clientInformation.filter((group) => group.items.length > 0);
}

export const projects = [
  {
    slug: "tropical-villa",
    title: "Comfort for a tropical home",
    category: "HVAC & Air Conditioning",
    property: "Residential",
    image: images.villa,
    description:
      "An illustrative residential scenario exploring air conditioning and everyday indoor comfort in a tropical home.",
    scope: [
      "Review room cooling requirements",
      "Consider equipment positioning",
      "Plan routine maintenance",
    ],
  },
  {
    slug: "commercial-building",
    title: "A better-working building",
    category: "Building Maintenance",
    property: "Commercial",
    image: images.maintenance,
    description:
      "An illustrative commercial scenario showing coordinated care for a building’s essential systems.",
    scope: [
      "Inspect essential systems",
      "Identify maintenance priorities",
      "Coordinate ongoing property care",
    ],
  },
  {
    slug: "residential-electrical",
    title: "Power for everyday living",
    category: "Electrical",
    property: "Residential",
    image: images.electrical,
    description:
      "An illustrative electrical maintenance scenario, focused on understanding the needs of a residential property.",
    scope: [
      "Review the existing installation",
      "Investigate reported faults",
      "Identify appropriate repair work",
    ],
  },
];
export const industryServices = {
  "Homes & apartments": ["fan-coil-preventive-maintenance", "heat-pump-preventive-maintenance"],
  "Offices & workplaces": [],
  "Retail & commercial": [],
  "Hospitality properties": [],
  "Facilities & warehouses": [],
  "Food & beverage spaces": [],
} as const;
export const faqs = [
  {
    category: "General",
    q: "What services does EverBreeze Comfort offer?",
    a: "EverBreeze Comfort service enquiries cover in-suite maintenance, preventive maintenance, project solutions, and repair and services. The exact scope should be confirmed for each property.",
  },
  {
    category: "General",
    q: "Do you work with homes and businesses?",
    a: "The service offering covers both residential and commercial property requirements. The scope of any work needs to be discussed for your property.",
  },
  {
    category: "HVAC",
    q: "What can cause an air conditioner to cool poorly?",
    a: "Restricted filters, airflow issues, equipment faults and other factors can affect cooling. An inspection is needed to determine the cause rather than assuming a repair.",
  },
  {
    category: "Plumbing",
    q: "What should I do if I notice a water leak?",
    a: "If safe, isolate the affected water supply and avoid nearby electrical equipment. Describe the location and extent of the leak when preparing your service enquiry.",
  },
  {
    category: "Electrical",
    q: "Can I request help with electrical faults?",
    a: "The current catalogue focuses on condominium HVAC maintenance, projects and repairs. For an electrical concern, contact the appropriate qualified provider; never attempt to repair live equipment.",
  },
  {
    category: "Maintenance",
    q: "Why consider preventive maintenance?",
    a: "Routine inspections can identify wear and small issues before they cause wider disruption. The appropriate schedule depends on the equipment and how it is used.",
  },
  {
    category: "Booking",
    q: "Does this website confirm an appointment?",
    a: "No. This is a frontend demonstration. You can prepare and review a request, but it is not sent to EverBreeze Comfort and no appointment is reserved.",
  },
  {
    category: "Commercial services",
    q: "Can I request a quote for several systems?",
    a: "Yes. The quote demonstration lets you describe a multi-system project or maintenance requirement. A real scope and quotation would need to be agreed directly with EverBreeze Comfort.",
  },
];
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | EverBreeze Comfort` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | EverBreeze Comfort` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export const districts = [
  "Ampara",
  "Anuradhapura",
  "Badulla",
  "Batticaloa",
  "Colombo",
  "Galle",
  "Gampaha",
  "Hambantota",
  "Jaffna",
  "Kalutara",
  "Kandy",
  "Kegalle",
  "Kilinochchi",
  "Kurunegala",
  "Mannar",
  "Matale",
  "Matara",
  "Monaragala",
  "Mullaitivu",
  "Nuwara Eliya",
  "Polonnaruwa",
  "Puttalam",
  "Ratnapura",
  "Trincomalee",
  "Vavuniya",
];
