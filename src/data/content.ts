import logo from "../assets/econex-logo.png.asset.json";
import architecture from "../assets/hero-building.png";
import hvac from "../assets/svc-hvac.webp";
import plumbing from "../assets/svc-plumbing.webp";
import electrical from "../assets/svc-electrical.webp";
import maintenance from "../assets/svc-building-maintenance.webp";
import ventilation from "../assets/svc-ventilation.webp";
import refrigeration from "../assets/svc-refrigeration.webp";
import installationRepair from "../assets/svc-installation-repair.webp";
import otherServices from "../assets/svc-other.webp";
import why from "../assets/why-econex.webp";
import expertise from "../assets/expertise.webp";
import residential from "../assets/residential.webp";
import villa from "../assets/proj-villa.png";
import {
  AirVent,
  Droplets,
  Zap,
  Building2,
  Wind,
  Snowflake,
  Wrench,
  Settings2,
} from "lucide-react";
export const images = {
  architecture,
  logo: logo.url,
  hvac,
  electrical,
  maintenance,
  why,
  residential,
  villa,
};
export const services = [
  {
    slug: "hvac-air-conditioning",
    number: "01",
    title: "HVAC & Air Conditioning",
    short: "Comfort, perfectly engineered.",
    description:
      "Create a comfortable indoor environment with air conditioning installation, diagnostics, repairs and preventive care.",
    image: hvac,
    icon: AirVent,
    category: "Comfort",
    features: [
      "Air conditioning installation",
      "Cooling performance diagnostics",
      "Filter and coil cleaning",
      "Preventive system maintenance",
    ],
    problems: [
      "Uneven cooling or weak airflow",
      "Unusual noises and water leaks",
      "Higher energy use",
    ],
    benefit:
      "A more comfortable space, with a system maintained for dependable everyday performance.",
  },
  {
    slug: "plumbing",
    number: "02",
    title: "Plumbing",
    short: "Reliable flow. Everyday peace of mind.",
    description:
      "Practical solutions for water supply, drainage and plumbing systems in homes and commercial properties.",
    image: plumbing,
    icon: Droplets,
    category: "Essential systems",
    features: [
      "Leak inspection and repair",
      "Water supply installations",
      "Drainage troubleshooting",
      "Fixture replacement",
    ],
    problems: ["Leaking pipes and fittings", "Low water pressure", "Slow or blocked drainage"],
    benefit: "Help protect your property and keep everyday water systems working properly.",
  },
  {
    slug: "electrical",
    number: "03",
    title: "Electrical",
    short: "Powering safer, better spaces.",
    description:
      "Thoughtful electrical installation, fault finding and maintenance for the systems your property relies on.",
    image: electrical,
    icon: Zap,
    category: "Essential systems",
    features: [
      "Electrical fault diagnosis",
      "Lighting installation",
      "Distribution board inspection",
      "Wiring and system maintenance",
    ],
    problems: ["Repeated circuit trips", "Faulty lighting or outlets", "Ageing wiring"],
    benefit: "A considered approach to the electrical needs of your property.",
  },
  {
    slug: "building-maintenance",
    number: "04",
    title: "Building Maintenance",
    short: "Complete care for your property.",
    description:
      "Coordinated building care that brings your property’s essential maintenance requirements together.",
    image: maintenance,
    icon: Building2,
    category: "Property care",
    features: [
      "Building condition inspections",
      "Routine property upkeep",
      "Coordinated repairs",
      "Preventive maintenance planning",
    ],
    problems: [
      "Recurring maintenance issues",
      "Uncoordinated repair work",
      "Wear across building systems",
    ],
    benefit: "Make property care easier with an organised approach to maintenance.",
  },
  {
    slug: "ventilation",
    number: "05",
    title: "Ventilation",
    short: "Better air. Better environments.",
    description:
      "Ventilation installation and maintenance that helps your spaces breathe, from domestic rooms to commercial facilities.",
    image: ventilation,
    icon: Wind,
    category: "Comfort",
    features: [
      "Ventilation system installation",
      "Extractor fan maintenance",
      "Airflow checks",
      "Ductwork inspection",
    ],
    problems: ["Stale indoor air", "Excess humidity", "Poor extraction"],
    benefit: "Improve airflow and support a more comfortable indoor environment.",
  },
  {
    slug: "refrigeration",
    number: "06",
    title: "Refrigeration",
    short: "Keeping the right temperature.",
    description:
      "Installation, inspection and repair support for refrigeration equipment in residential and commercial settings.",
    image: refrigeration,
    icon: Snowflake,
    category: "Comfort",
    features: [
      "Equipment installation",
      "Temperature troubleshooting",
      "Refrigeration repairs",
      "Preventive equipment care",
    ],
    problems: [
      "Inconsistent temperatures",
      "Unexpected equipment noise",
      "Frost or condensation issues",
    ],
    benefit: "Practical equipment care for the cooling your home or business depends on.",
  },
  {
    slug: "installation-repair",
    number: "07",
    title: "Installation & Repair",
    short: "Set up right. Put right.",
    description:
      "Professional support for new equipment installations and repairs to existing building systems.",
    image: installationRepair,
    icon: Wrench,
    category: "Property care",
    features: [
      "Equipment assessment",
      "New system installation",
      "Existing equipment repairs",
      "Post-installation checks",
    ],
    problems: [
      "Equipment that no longer performs",
      "Replacement requirements",
      "Unfinished installation work",
    ],
    benefit: "An appropriate solution based on the condition and requirements of your equipment.",
  },
  {
    slug: "other-services",
    number: "08",
    title: "Other Services",
    short: "Your requirement. Our attention.",
    description:
      "Have a property requirement that does not fit a category? Describe it so the appropriate next steps can be discussed.",
    image: otherServices,
    icon: Settings2,
    category: "Property care",
    features: [
      "Individual requirement review",
      "Property support enquiries",
      "Multi-system requirements",
      "Scope assessment",
    ],
    problems: [
      "Unclear maintenance requirements",
      "Several issues across systems",
      "A specialised property concern",
    ],
    benefit: "Start with a clear understanding of your requirement before deciding on a solution.",
  },
];
export type Service = (typeof services)[number];

export const whyPoints = [
  {
    id: "professional-expertise",
    number: "01",
    title: "Professional expertise",
    // Placeholder copy awaiting owner approval.
    description: "A considered, knowledgeable approach to every property.",
    image: expertise,
    accent: "#00cbb0",
  },
  {
    id: "practical-solutions",
    number: "02",
    title: "Reliable, practical solutions",
    // Placeholder copy awaiting owner approval.
    description: "Practical ideas shaped around the requirements of your space.",
    image: installationRepair,
    accent: "#f4bc58",
  },
  {
    id: "quality-workmanship",
    number: "03",
    title: "Quality workmanship",
    // Placeholder copy awaiting owner approval.
    description: "Careful work with attention to the details that matter.",
    image: why,
    accent: "#4ca9ed",
  },
  {
    id: "customer-focused-service",
    number: "04",
    title: "Customer-focused service",
    // Placeholder copy awaiting owner approval.
    description: "Clear communication and thoughtful support throughout.",
    image: residential,
    accent: "#ae95ed",
  },
  {
    id: "complete-building-care",
    number: "05",
    title: "Complete building care",
    // Placeholder copy awaiting owner approval.
    description: "A connected perspective across your property’s essential systems.",
    image: maintenance,
    accent: "#8acfc0",
  },
] as const;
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
  "Homes & apartments": ["hvac-air-conditioning", "plumbing", "electrical"],
  "Offices & workplaces": ["hvac-air-conditioning", "ventilation"],
  "Retail & commercial": ["electrical", "hvac-air-conditioning"],
  "Hospitality properties": ["hvac-air-conditioning", "plumbing", "electrical"],
  "Facilities & warehouses": ["building-maintenance", "electrical"],
  "Food & beverage spaces": ["refrigeration", "ventilation"],
} as const;
export const faqs = [
  {
    category: "General",
    q: "What services does EcoNex offer?",
    a: "EcoNex offers HVAC and air conditioning, plumbing, electrical, building maintenance, ventilation, refrigeration, installation and repair, and other property services.",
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
    a: "Yes. Electrical fault diagnosis is part of the service offering. Do not attempt to repair live electrical equipment yourself.",
  },
  {
    category: "Maintenance",
    q: "Why consider preventive maintenance?",
    a: "Routine inspections can identify wear and small issues before they cause wider disruption. The appropriate schedule depends on the equipment and how it is used.",
  },
  {
    category: "Booking",
    q: "Does this website confirm an appointment?",
    a: "No. This is a frontend demonstration. You can prepare and review a request, but it is not sent to EcoNex and no appointment is reserved.",
  },
  {
    category: "Commercial services",
    q: "Can I request a quote for several systems?",
    a: "Yes. The quote demonstration lets you describe a multi-system project or maintenance requirement. A real scope and quotation would need to be agreed directly with EcoNex.",
  },
];
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | EcoNex Air Systems` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | EcoNex Air Systems` },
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
