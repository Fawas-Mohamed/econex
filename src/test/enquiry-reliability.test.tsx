import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { EnquiryForm } from "../components/enquiry-form";
import { BookingWizard } from "../components/booking-wizard";
import { ScopeEstimator } from "../components/scope-estimator";
import {
  contactSchema,
  quoteSchema,
  bookingSteps,
  scopeEstimatorSteps,
} from "../lib/form-validation";

vi.mock("@tanstack/react-router", () => ({ Link: "a" }));

const contact = {
  name: "John Smith",
  email: "qa@example.com",
  phone: "4165550123",
  message: "Routine maintenance required",
  consent: true,
};
const quote = {
  ...contact,
  categorySlug: "preventive-maintenance",
  property: "Commercial Units",
  address: "123 Main Street",
  budget: "",
  timing: "",
  company: "",
};
const change = (field: Element, value: string) => fireEvent.change(field, { target: { value } });
const fill = (label: RegExp, value: string) => change(screen.getByLabelText(label), value);
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const next = () => click("Continue");

it.each(["blank", "disabled", "selected", "cleared"])(
  "submits a contact with category %s",
  (mode) => {
    render(<EnquiryForm />);
    const [category, service] = screen.getAllByRole("combobox");
    if (mode === "disabled") category!.setAttribute("disabled", "");
    if (mode === "selected" || mode === "cleared") {
      change(category!, "in-suite-maintenance");
      change(service!, "fan-coil-preventive-maintenance");
      if (mode === "cleared") change(category!, "");
    }
    fill(/Contact name/, contact.name);
    fill(/Phone number/, contact.phone);
    fill(/Email address/, contact.email);
    fill(/Your message/, contact.message);
    fireEvent.click(screen.getByRole("checkbox"));
    click("Prepare demonstration enquiry");
    expect(screen.getByText("Demonstration complete")).toHaveFocus();
  },
);

it("accepts a description for locked maintenance only, retaining required data", () => {
  expect(quoteSchema.parse(quote)).toMatchObject({ ...quote, service: "" });
  for (const invalid of [
    { message: "" },
    { categorySlug: undefined },
    { categorySlug: "in-suite-maintenance" },
    { service: "stale" },
    { address: "" },
  ]) {
    expect(quoteSchema.safeParse({ ...quote, ...invalid }).success).toBe(false);
  }
  render(<EnquiryForm quote />);
  change(screen.getByRole("combobox", { name: /Service category/ }), quote.categorySlug);
  expect(screen.getAllByRole("combobox")[2]).toBeDisabled();
  click("Prepare demonstration quote");
  expect(screen.queryByText("Demonstration complete")).toBeNull();
  for (const [key, value] of Object.entries(quote)) {
    if (typeof value === "string" && value)
      change(document.querySelector('[name="' + key + '"]')!, value);
  }
  fireEvent.click(screen.getByRole("checkbox"));
  click("Prepare demonstration quote");
  expect(screen.getByText("Demonstration complete")).toHaveFocus();
});

it.each(["John Smith", "Mohamed Fawas", "Anne-Marie", "O'Neil", "\u674e\u660e", "Zo\u00eb"])(
  "accepts %s",
  (name) => {
    expect(contactSchema.safeParse({ ...contact, name }).success).toBe(true);
  },
);
it.each(["123456", "12", "", "\u0661\u0662"])("rejects invalid name %s", (name) => {
  expect(contactSchema.safeParse({ ...contact, name }).success).toBe(false);
});
it.each([
  "123 Main Street",
  "No. 24, Lake Road",
  "Apt 2B, 3-5 St. John's Rd",
  "\u6771\u4eac\u90fd 1-2-3",
  "123456",
  "",
  "12345",
])("checks address %s in both wizards", (address) => {
  const valid = !!address && !/^\d+$/.test(address);
  expect(bookingSteps[3]!.safeParse({ address }).success).toBe(valid);
  expect(
    scopeEstimatorSteps[2]!.safeParse({
      address,
      requirement: contact.message,
      equipment: "",
      notes: "",
    }).success,
  ).toBe(valid);
});

it.each(["booking", "scope"])("focuses %s completion only after review consent", (flow) => {
  const booking = flow === "booking";
  const scroll = vi.fn();
  const original = HTMLElement.prototype.scrollIntoView;
  HTMLElement.prototype.scrollIntoView = scroll;
  try {
    if (booking) {
      render(<BookingWizard initialService="fan-coil-preventive-maintenance" />);
      next();
      click(quote.property);
      next();
      fill(/Describe the issue/, contact.message);
      next();
      fill(/Property address/, quote.address);
      next();
      fill(/Preferred date/, "2099-01-01");
      click("Morning");
      next();
    } else {
      render(<ScopeEstimator />);
      fireEvent.click(screen.getByRole("radio", { name: quote.property }));
      next();
      fireEvent.click(screen.getByRole("radio", { name: /Preventive Maintenance/ }));
      next();
      fill(/Building address/, quote.address);
      fill(/Describe your requirement/, contact.message);
      next();
    }
    fill(/Full name|Contact name/, contact.name);
    fill(/Phone number/, contact.phone);
    fill(/Email address|Contact email/, contact.email);
    next();
    const submit = booking ? "Prepare demo request" : "Complete demonstration";
    click(submit);
    expect(screen.getByText(/Please acknowledge/)).toBeVisible();
    expect(screen.queryByText(/Invalid input/)).toBeNull();
    expect(scroll).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("checkbox"));
    click(submit);
    expect(screen.getByText("Demonstration complete")).toHaveFocus();
    expect(scroll).toHaveBeenCalledTimes(1);
  } finally {
    HTMLElement.prototype.scrollIntoView = original;
  }
});
