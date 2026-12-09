import { z } from "zod";
import { districts, services } from "../data/content";
const name = z
  .string()
  .trim()
  .min(2, "Enter at least 2 characters.")
  .max(100, "Use 100 characters or fewer.");
const phone = z
  .string()
  .trim()
  .regex(
    /^(?:0[1-9]\d{8}|\+94[1-9]\d{8})$/,
    "Enter a Sri Lankan number such as 0712345678 or +94712345678.",
  );
const email = z.email("Enter a valid email address.").max(255);
export const contactSchema = z.object({
  name,
  phone,
  email,
  service: z.string().max(100),
  message: z
    .string()
    .trim()
    .min(10, "Describe your requirement in at least 10 characters.")
    .max(2000, "Use 2,000 characters or fewer."),
  consent: z.literal(true, { error: "Please acknowledge that this request is not sent." }),
});
export const quoteSchema = contactSchema.extend({
  company: z.string().trim().max(100),
  property: z.enum(["Residential", "Commercial", "Other"]),
  district: z.string().refine((d) => districts.includes(d), "Select a district."),
  service: z
    .string()
    .refine((s) => services.some((x) => x.slug === s) || s === "multiple", "Select a service."),
  budget: z.string().max(100),
  timing: z.string().max(100),
});
export const bookingSteps = [
  z.object({
    service: z.string().refine((s) => services.some((x) => x.slug === s), "Select a service."),
  }),
  z.object({
    property: z.enum(["Residential", "Commercial", "Other"], { error: "Select a property type." }),
  }),
  z.object({
    description: z
      .string()
      .trim()
      .min(10, "Describe the issue in at least 10 characters.")
      .max(2000, "Use 2,000 characters or fewer."),
  }),
  z.object({
    district: z.string().refine((d) => districts.includes(d), "Select a district."),
    address: z.string().trim().min(5, "Enter the property address.").max(300),
  }),
  z.object({
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.")
      .refine((d) => d >= new Date().toISOString().slice(0, 10), "Choose today or a future date."),
    time: z.enum(["Morning", "Afternoon", "Flexible"], { error: "Select a time preference." }),
  }),
  z.object({ name, phone, email }),
  z.object({
    consent: z.literal(true, { error: "Please acknowledge that the request is not sent." }),
  }),
];
export const bookingSchema = bookingSteps.reduce((a, s) => a.extend(s.shape), z.object({}));
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_IMAGES = 4;
export function validateAttachments(files: Pick<File, "type" | "size">[], existingCount = 0) {
  if (files.length + existingCount > MAX_IMAGES) return "Choose up to 4 images.";
  for (const f of files) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(f.type))
      return "Choose JPG, PNG or WebP images only.";
    if (f.size > MAX_IMAGE_BYTES) return "Each image must be 5 MB or smaller.";
  }
  return null;
}
