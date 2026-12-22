import { createFileRoute } from "@tanstack/react-router";
import { images, pageHead } from "../data/content";
import { PageHero } from "../components/site";
import { LegalReading } from "../components/legal-reading";
import { clientConfig } from "../data/client-config";
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms & Conditions",
      "Terms for using the EverBreeze Comfort demonstration website and its sample request flows.",
    ),
  component: Terms,
});
function Terms() {
  return (
    <>
      <PageHero
        label="WEBSITE INFORMATION"
        title="Terms & Conditions"
        description="Please understand the scope of this demonstration before preparing a request."
        image={images.architecture}
      />
      <section className="section">
        <div className="container">
          <LegalReading>
            <div className="draft-notice">
              Draft for owner review. Final company service terms, guarantees and cancellation
              policies have not been supplied.
            </div>
            <h2>Demonstration website</h2>
            <p>
              This website presents EverBreeze Comfort service information and frontend
              demonstrations of enquiry preparation. Completing a demonstration form does not send
              information to EverBreeze Comfort, reserve an appointment, create a contract or
              confirm a price.
            </p>
            <h2>Service information</h2>
            <p>
              Descriptions provide a general overview. Actual work depends on an assessment of the
              property, equipment and requirements. Scope, timing, pricing and any service terms
              must be agreed directly with EverBreeze Comfort.
            </p>
            <h2>Illustrative content</h2>
            <p>
              Project scenarios and architectural images are illustrative. They do not establish a
              completed EverBreeze Comfort project, client relationship, equipment specification or
              verified result. Team profiles, certifications and customer reviews are not claimed
              unless approved and confirmed.
            </p>
            <h2>Reference numbers and dates</h2>
            <p>
              Any demonstration reference number is temporary and cannot be used to track a real
              request. Selecting a preferred date or time does not indicate availability or reserve
              a visit.
            </p>
            <h2>Safe use</h2>
            <p>
              Website information is not a substitute for a professional inspection. Do not attempt
              to repair live electrical systems or other hazardous equipment. In an emergency,
              contact the appropriate local emergency service.
            </p>
            <h2>External links</h2>
            <p>
              External links open third-party services with their own terms. EverBreeze Comfort
              contact methods are separate from this website’s unsent demonstration forms.
            </p>
            <h2>Contact</h2>
            <p>
              EverBreeze Comfort. General phone:{" "}
              <a href={`tel:${clientConfig.contactPhone.e164}`}>
                {clientConfig.contactPhone.display}
              </a>
              .
            </p>
          </LegalReading>
        </div>
      </section>
    </>
  );
}
