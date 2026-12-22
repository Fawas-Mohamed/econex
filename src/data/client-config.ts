export const clientConfig = {
  // Existing general contact number from the current site; it is not the emergency dispatch number.
  contactPhone: {
    display: "+1 (416) 453-8380",
    e164: "+14164538380",
  },
  emergencyDispatchPhone: null as string | null,
  whatsappHref: null as string | null,
  contactEmail: null as string | null,
  maxBuildingFloors: 200,
  fanCoilEquipmentOptions: [
    { value: "fan-coil", label: "Fan coil unit" },
    { value: "heat-pump", label: "Heat pump" },
    { value: "erv", label: "ERV" },
    { value: "other", label: "Other" },
    { value: "not-sure", label: "Not sure" },
  ],
} as const;

export const propertyClassifications = ["High-Rise Residential", "Commercial Units"] as const;
export type PropertyClassification = (typeof propertyClassifications)[number];

export const prototypeCompletionMessage =
  "Thank you for exploring the EverBreeze Comfort enquiry experience. This is a demonstration form. Your information has not been sent or saved, and no service request or appointment has been created.";
