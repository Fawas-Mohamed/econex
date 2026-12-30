import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmergencyDispatch } from "../components/emergency-dispatch";
import { FanCoilQuoteForm } from "../components/fan-coil-quote-form";
import { ScopeEstimator } from "../components/scope-estimator";

describe("Step 3 enquiry experiences", () => {
  it("offers only the approved property classifications and preserves the selection when navigating back", () => {
    render(<ScopeEstimator />);
    expect(screen.getByRole("radio", { name: "High-Rise Residential" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Commercial Units" })).toBeInTheDocument();
    expect(
      screen.queryByRole("radio", { name: /Townhouse|Mid-Rise|Mixed/i }),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Commercial Units" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("radio", { name: /In-Suite Maintenance/ }));
    expect(
      screen.getByRole("radio", { name: /Fan Coil Preventive Maintenance/ }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("radio", { name: "Commercial Units" })).toBeChecked();
  });

  it("does not invent service options in the unconfirmed preventive-maintenance category", () => {
    render(<ScopeEstimator />);
    fireEvent.click(screen.getByRole("radio", { name: "High-Rise Residential" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.click(screen.getByRole("radio", { name: /Preventive Maintenance/ }));
    expect(screen.getByText(/No additional services are confirmed/i)).toBeInTheDocument();
    expect(screen.queryByRole("radio", { name: "Humidifier Maintenance" })).not.toBeInTheDocument();
  });

  it("requires Fan Coil quote details, accepts multiple units per suite, and shows honest prototype completion", () => {
    render(<FanCoilQuoteForm />);
    const data = new FormData(screen.getByRole("form") as HTMLFormElement);
    expect(data.get("categorySlug")).toBe("in-suite-maintenance");
    expect(data.get("service")).toBe("fan-coil-preventive-maintenance");
    fireEvent.click(screen.getByRole("button", { name: /Review details/i }));
    expect(screen.getByText("Select a property classification.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Property classification/), {
      target: { value: "High-Rise Residential" },
    });
    fireEvent.change(screen.getByLabelText(/Building address/), {
      target: { value: "100 Main Street, Toronto" },
    });
    fireEvent.change(screen.getByLabelText(/Contact name/), { target: { value: "A Customer" } });
    fireEvent.change(screen.getByLabelText(/Contact email/), {
      target: { value: "a@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Contact number/), {
      target: { value: "+1 (416) 555-0199" },
    });
    fireEvent.change(screen.getByLabelText(/Number of floors/), { target: { value: "12" } });
    fireEvent.change(screen.getByLabelText(/Type of in-suite HVAC equipment/), {
      target: { value: "not-sure" },
    });
    fireEvent.change(screen.getByLabelText(/Total number of suites/), { target: { value: "10" } });
    fireEvent.change(screen.getByLabelText(/Total number of in-suite HVAC units/), {
      target: { value: "20" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Review details/i }));
    expect(screen.getByText("20")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: /Complete demonstration/i }));
    expect(screen.getByText(/Your information has not been sent or saved/i)).toBeInTheDocument();
  });

  it("keeps emergency dispatch on the current page and exposes only an unconfigured state", () => {
    render(<EmergencyDispatch />);
    fireEvent.click(screen.getByRole("button", { name: /Emergency Dispatch Phone details/i }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "Emergency phone number awaiting confirmation.",
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Emergency Dispatch Phone details/i }),
    ).toHaveAttribute("aria-expanded", "true");
  });
});
