import { describe, it, expect } from "vitest";
import {
  contactSchema,
  bookingSteps,
  validateAttachments,
  MAX_IMAGE_BYTES,
} from "../lib/form-validation";
describe("Demonstration form rules", () => {
  const valid = {
    name: "Test Customer",
    phone: "0712345678",
    email: "test@example.com",
    service: "electrical",
    message: "Inspect an electrical fault in my home.",
    consent: true,
  };
  it("accepts Sri Lankan local phone format", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("accepts Sri Lankan international phone format", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "+94712345678" }).success).toBe(true);
  });
  it("rejects an incomplete telephone number", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "071111" }).success).toBe(false);
  });
  it("requires acknowledgement that requests are not sent", () => {
    expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
  });
  it("rejects unknown service selections", () => {
    expect(bookingSteps[0]!.safeParse({ service: "unknown" }).success).toBe(false);
  });
  it("does not accept a preferred date in the past", () => {
    expect(bookingSteps[4]!.safeParse({ date: "2000-01-01", time: "Morning" }).success).toBe(false);
  });
  it("limits attachments to four images", () => {
    expect(
      validateAttachments(Array.from({ length: 5 }, () => ({ type: "image/png", size: 100 }))),
    ).toBe("Choose up to 4 images.");
  });
  it("rejects files over five megabytes", () => {
    expect(validateAttachments([{ type: "image/jpeg", size: MAX_IMAGE_BYTES + 1 }])).toBe(
      "Each image must be 5 MB or smaller.",
    );
  });
  it("rejects non-image attachments", () => {
    expect(validateAttachments([{ type: "application/pdf", size: 100 }])).toBe(
      "Choose JPG, PNG or WebP images only.",
    );
  });
  it("accepts supported image previews", () => {
    expect(validateAttachments([{ type: "image/webp", size: MAX_IMAGE_BYTES }])).toBeNull();
  });
});
