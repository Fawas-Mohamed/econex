import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../data/content";
import { PageHero } from "../components/site";
import { FanCoilQuoteForm } from "../components/fan-coil-quote-form";

export const Route = createFileRoute("/request-quote/fan-coil-maintenance")({
  head: () =>
    pageHead(
      "Fan Coil Preventive Maintenance Quote",
      "Prepare a demonstration building information request for fan coil preventive maintenance.",
    ),
  component: FanCoilQuotePage,
});

function FanCoilQuotePage() {
  return (
    <>
      <PageHero
        label="FAN COIL PREVENTIVE MAINTENANCE"
        title={
          <>
            Share your building <em>details.</em>
          </>
        }
        description="Provide the building and equipment information that would help frame a maintenance quotation enquiry."
      />
      <section className="section">
        <div className="container fan-coil-quote-container">
          <FanCoilQuoteForm />
        </div>
      </section>
    </>
  );
}
