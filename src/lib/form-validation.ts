import { z } from "zod";
import { services, serviceCategories } from "../data/content";
import { clientConfig, propertyClassifications } from "../data/client-config";

const name = z
  .string()
  .trim()
  .min(2, "Enter at least 2 characters.")
  .max(100, "Use 100 characters or fewer.")
  .regex(/\p{L}/u, "Enter a name with at least one letter.");
const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Enter a valid email address.").max(255));

export function normalizePhoneNumber(value: string) {
  return value.trim().replace(/[\s().-]/g, "");
}

export function isValidInternationalPhone(value: string) {
  const normalized = normalizePhoneNumber(value);
  if (/^\+1/.test(normalized)) return /^\+1[2-9]\d{2}[2-9]\d{6}$/.test(normalized);
  if (normalized.startsWith("+")) return /^\+[1-9]\d{7,14}$/.test(normalized);
  return /^(?:1)?[2-9]\d{2}[2-9]\d{6}$/.test(normalized);
}

const phone = z
  .string()
  .trim()
  .transform(normalizePhoneNumber)
  .refine(isValidInternationalPhone, "Enter a valid phone number with country code where needed.");
const message = z
  .string()
  .trim()
  .min(10, "Describe your requirement in at least 10 characters.")
  .max(2000, "Use 2,000 characters or fewer.");
const address = z
  .string()
  .trim()
  .min(5, "Enter the property address.")
  .max(300, "Use 300 characters or fewer.")
  .refine((value) => !/^[\p{N}\s]+$/u.test(value), "Include the street or location in your address.");
const propertyClassification = z.enum(propertyClassifications, {
  error: "Select a property classification.",
});

function serviceMatchesCategory(categorySlug: string, serviceSlug: string) {
  if (categorySlug === "preventive-maintenance" && serviceSlug === "") return true;
  return services.some(
    (service) => service.categorySlug === categorySlug && service.slug === serviceSlug,
  );
}

const categorySlug = z
  .string()
  .refine((value) => serviceCategories.some((category) => category.slug === value), {
    message: "Select a service category.",
  });
const positiveWholeNumber = (label: string, max?: number) =>
  z
    .string()
    .trim()
    .regex(/^\d+$/, `Enter a whole number for ${label}.`)
    .refine((value) => Number.isSafeInteger(Number(value)) && Number(value) > 0, {
      message: `Enter a positive whole number for ${label}.`,
    })
    .refine((value) => max === undefined || Number(value) <= max, {
      message: `Enter a number from 1 to ${max} for ${label}.`,
    });

export const contactSchema = z
  .object({
    name,
    phone,
    email,
    categorySlug: z.string().max(100).default(""),
    service: z.string().max(100).default(""),
    message,
    consent: z.literal(true, { error: "Please acknowledge that this request is not sent." }),
  })
  .superRefine((data, ctx) => {
    if (data.service && !serviceMatchesCategory(data.categorySlug, data.service)) {
      ctx.addIssue({
        code: "custom",
        path: ["service"],
        message: "Choose a service in the selected category.",
      });
    }
  });

export const quoteSchema = contactSchema
  .extend({
    company: z.string().trim().max(100),
    property: propertyClassification,
    address,
    budget: z.string().max(100),
    timing: z.string().max(100),
  })
  .superRefine((data, ctx) => {
    if (!categorySlug.safeParse(data.categorySlug).success) {
      ctx.addIssue({
        code: "custom",
        path: ["categorySlug"],
        message: "Select a service category.",
      });
    }
    if (!serviceMatchesCategory(data.categorySlug, data.service)) {
      ctx.addIssue({
        code: "custom",
        path: ["service"],
        message:
          "Choose an available service in this category or describe your Preventive Maintenance requirement.",
      });
    }
  });

const bookingCategoryStep = z
  .object({ categorySlug, service: z.string() })
  .superRefine((data, ctx) => {
    if (!serviceMatchesCategory(data.categorySlug, data.service)) {
      ctx.addIssue({
        code: "custom",
        path: ["service"],
        message: "Choose a service in this category.",
      });
    }
  });

const bookingConsent = z.literal(true, {
  error: "Please acknowledge that the request is not sent.",
});

export const bookingSteps = [
  bookingCategoryStep,
  z.object({ property: propertyClassification }),
  z.object({
    description: z
      .string()
      .trim()
      .min(10, "Describe the issue in at least 10 characters.")
      .max(2000, "Use 2,000 characters or fewer."),
  }),
  z.object({ address }),
  z.object({
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.")
      .refine(
        (value) => value >= new Date().toISOString().slice(0, 10),
        "Choose today or a future date.",
      ),
    time: z.enum(["Morning", "Afternoon", "Flexible"], { error: "Select a time preference." }),
  }),
  z.object({ name, phone, email }),
  z.object({
    consent: bookingConsent,
  }),
];

export const bookingSchema = z
  .object({
    categorySlug,
    service: z.string(),
    property: propertyClassification,
    description: message,
    address,
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .refine((value) => value >= new Date().toISOString().slice(0, 10)),
    time: z.enum(["Morning", "Afternoon", "Flexible"]),
    name,
    phone,
    email,
    consent: bookingConsent,
  })
  .superRefine((data, ctx) => {
    if (!serviceMatchesCategory(data.categorySlug, data.service)) {
      ctx.addIssue({
        code: "custom",
        path: ["service"],
        message: "Choose a service in the selected category.",
      });
    }
  });

export const scopeEstimatorSteps = [
  z.object({ property: propertyClassification }),
  bookingCategoryStep,
  z
    .object({
      address,
      requirement: message,
      equipment: z.string().max(100),
      suiteCount: z.string().optional(),
      unitCount: z.string().optional(),
      notes: z.string().trim().max(1000, "Use 1,000 characters or fewer."),
    })
    .superRefine((data, ctx) => {
      for (const field of ["suiteCount", "unitCount"] as const) {
        if (
          data[field] &&
          !positiveWholeNumber(field === "suiteCount" ? "suite count" : "unit count").safeParse(
            data[field],
          ).success
        ) {
          ctx.addIssue({
            code: "custom",
            path: [field],
            message: `Enter a positive whole number for ${field === "suiteCount" ? "suite count" : "unit count"}.`,
          });
        }
      }
    }),
  z.object({ name, email, phone }),
  z.object({
    consent: z.literal(true, { error: "Please acknowledge that this is a demonstration." }),
  }),
];

export const scopeEstimatorSchema = z
  .object({
    property: propertyClassification,
    categorySlug,
    service: z.string(),
    address,
    requirement: message,
    equipment: z.string().max(100),
    suiteCount: z.string(),
    unitCount: z.string(),
    notes: z.string().trim().max(1000),
    name,
    email,
    phone,
    consent: z.literal(true),
  })
  .superRefine((data, ctx) => {
    if (!serviceMatchesCategory(data.categorySlug, data.service)) {
      ctx.addIssue({
        code: "custom",
        path: ["service"],
        message: "Choose a service in the selected category.",
      });
    }
    for (const field of ["suiteCount", "unitCount"] as const) {
      if (
        data[field] &&
        !positiveWholeNumber(field === "suiteCount" ? "suite count" : "unit count").safeParse(
          data[field],
        ).success
      ) {
        ctx.addIssue({
          code: "custom",
          path: [field],
          message: `Enter a positive whole number for ${field === "suiteCount" ? "suite count" : "unit count"}.`,
        });
      }
    }
  });

const fanCoilQuoteFields = z.object({
  property: propertyClassification,
  buildingAddress: address,
  contactName: name,
  contactEmail: email,
  contactNumber: phone,
  floors: positiveWholeNumber("number of floors", clientConfig.maxBuildingFloors),
  equipment: z
    .string()
    .refine(
      (value) => clientConfig.fanCoilEquipmentOptions.some((option) => option.value === value),
      "Select the equipment type.",
    ),
  otherEquipment: z.string().trim().max(100, "Use 100 characters or fewer."),
  suites: positiveWholeNumber("total number of suites"),
  units: positiveWholeNumber("total number of in-suite HVAC units"),
});

function validateOtherEquipment(
  data: { equipment: string; otherEquipment: string },
  ctx: z.RefinementCtx,
) {
  if (data.equipment === "other" && data.otherEquipment.length < 2) {
    ctx.addIssue({
      code: "custom",
      path: ["otherEquipment"],
      message: "Describe the equipment type.",
    });
  }
}

export const fanCoilQuoteDetailsSchema = fanCoilQuoteFields.superRefine(validateOtherEquipment);
export const fanCoilQuoteSchema = fanCoilQuoteFields
  .extend({
    consent: z.literal(true, { error: "Please acknowledge that this is a demonstration." }),
  })
  .superRefine(validateOtherEquipment);

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_IMAGES = 4;
export function validateAttachments(files: Pick<File, "type" | "size">[], existingCount = 0) {
  if (files.length + existingCount > MAX_IMAGES) return "Choose up to 4 images.";
  for (const file of files) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
      return "Choose JPG, PNG or WebP images only.";
    if (file.size > MAX_IMAGE_BYTES) return "Each image must be 5 MB or smaller.";
  }
  return null;
}
