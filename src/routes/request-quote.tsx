import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { images, pageHead } from "../data/content";
import { PageHero, Eyebrow } from "../components/site";
import { EnquiryForm } from "../components/enquiry-form";
import { clientConfig } from "../data/client-config";
export const Route = createFileRoute("/request-quote")({
  head: () =>
    pageHead(
      "Request a Quote",
      "Prepare a demonstration quote request for condominium HVAC maintenance, projects or repairs.",
    ),
  component: Quote,
});
function Quote() {
  return (
    <>
      <PageHero
        label="REQUEST A QUOTE"
        title={
          <>
            The right solution.
            <br />
            <em>Starts with your requirements.</em>
          </>
        }
        description="Describe your project, property or maintenance needs. Explore the information that helps shape a considered quotation."
        image={images.residential}
      />
      <section className="section">
        <div className="container contact-layout">
          <div>
            <Eyebrow>A CLEARER START</Eyebrow>
            <h2>
              Give us the
              <br />
              <em>bigger picture.</em>
            </h2>
            <p className="section-intro">
              A useful enquiry starts with a little context. Share what matters about your space and
              the work you are considering.
            </p>
            <ul className="check-list">
              {[
                "Your property and location",
                "The systems or services involved",
                "The issue or intended outcome",
                "Any timing considerations",
              ].map((x) => (
                <li key={x}>
                  <Check size={18} />
                  {x}
                </li>
              ))}
            </ul>
            <div className="draft-notice">
              No prices or commitments are generated here. This demonstration does not send a
              request or create a quotation.
            </div>
            <a href={`tel:${clientConfig.contactPhone.e164}`} className="text-link">
              Existing general contact number: {clientConfig.contactPhone.display}
            </a>
          </div>
          <EnquiryForm quote />
        </div>
      </section>
    </>
  );
}
