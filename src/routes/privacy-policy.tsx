import { createFileRoute } from "@tanstack/react-router";
import { images, pageHead } from "../data/content";
import { PageHero } from "../components/site";
import { LegalReading } from "../components/legal-reading";
import { clientConfig } from "../data/client-config";
export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "Privacy information for the EverBreeze Comfort frontend demonstration website.",
    ),
  component: Privacy,
});
function Privacy() {
  return (
    <>
      <PageHero
        label="WEBSITE INFORMATION"
        title="Privacy Policy"
        description="Information about how this demonstration handles the information you enter."
        image={images.architecture}
      />
      <section className="section">
        <div className="container">
          <LegalReading>
            <div className="draft-notice">
              Draft for owner review. This describes the current frontend demonstration, not a final
              approved company privacy policy.
            </div>
            <h2>Information you enter</h2>
            <p>
              Service requests, quote enquiries and contact forms on this website are
              demonstrations. Information entered in them is held temporarily in the page and is not
              submitted to EverBreeze Comfort. Reloading or leaving the form clears that
              demonstration information.
            </p>
            <h2>Image attachments</h2>
            <p>
              Images selected in the booking demonstration are previewed on your device. They are
              not uploaded to EverBreeze Comfort or stored by this website’s booking form.
            </p>
            <h2>Theme preference</h2>
            <p>
              This website uses browser storage to remember your light or dark theme preference. The
              preference does not contain your name, contact details or service enquiry.
            </p>
            <h2>External services and links</h2>
            <p>
              Fonts and website images may be loaded from external hosting services. Opening
              WhatsApp or Google Maps leaves this website and is subject to those services’ own
              privacy policies. A phone link asks your device to initiate a call.
            </p>
            <h2>Before live enquiries are enabled</h2>
            <p>
              The owner should approve a final privacy policy explaining any future collection,
              delivery, retention and deletion of enquiry information. No real enquiry delivery is
              currently enabled.
            </p>
            <h2>Contact</h2>
            <p>
              EverBreeze Comfort. General phone:{" "}
              <a href={`tel:${clientConfig.contactPhone.e164}`}>
                {clientConfig.contactPhone.display}
              </a>
              . The official business address and privacy email address are awaiting confirmation.
            </p>
          </LegalReading>
        </div>
      </section>
    </>
  );
}
