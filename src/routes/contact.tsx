import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, ArrowUpRight, Phone, MessageCircle, Mail, Copy } from "lucide-react";
import { images, pageHead } from "../data/content";
import { PageHero } from "../components/site";
import { EnquiryForm } from "../components/enquiry-form";
import { AnimatedIcon, SpotlightCard } from "../components/motion-blocks";
import { clientConfig } from "../data/client-config";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Us",
      "Contact EverBreeze Comfort using the existing general contact options.",
    ),
  component: Contact,
});
function Contact() {
  const [copyStatus, setCopyStatus] = useState("");
  const phone = clientConfig.contactPhone.display;

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopyStatus("Copied");
    } catch {
      const input = document.createElement("textarea");
      input.value = phone;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      const copied = document.execCommand("copy");
      input.remove();
      setCopyStatus(copied ? "Copied" : "Copy unavailable");
    }
  };

  return (
    <>
      <PageHero
        label="CONTACT EBC"
        title={
          <>
            Your next step
            <br />
            starts with <em>a conversation.</em>
          </>
        }
        description="Tell us about your space and the support you need. Get in touch directly, or explore the demonstration enquiry form."
        image={images.residential}
      />
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-left">
            <div className="contact-method-grid">
              <SpotlightCard className="contact-item">
                <AnimatedIcon icon={Phone} animation="wiggle" size={28} />
                <h3>Call us</h3>
                <a href={`tel:${clientConfig.contactPhone.e164}`}>{phone}</a>
                <button type="button" className="copy-button" onClick={copyPhone}>
                  <Copy size={15} /> Copy
                </button>
                <span role="status">{copyStatus}</span>
              </SpotlightCard>
              <SpotlightCard className="contact-item">
                <AnimatedIcon icon={MessageCircle} animation="pulse" size={28} />
                <h3>Message us</h3>
                {clientConfig.whatsappHref ? (
                  <a href={clientConfig.whatsappHref} target="_blank" rel="noreferrer">
                    WhatsApp EverBreeze Comfort ↗
                  </a>
                ) : (
                  <p>Messaging channel awaiting confirmation.</p>
                )}
              </SpotlightCard>
              <SpotlightCard className="contact-item">
                <AnimatedIcon icon={MapPin} animation="float" size={28} />
                <h3>Our address</h3>
                <p>Official business address awaiting confirmation.</p>
              </SpotlightCard>
              <SpotlightCard className="contact-item">
                <AnimatedIcon icon={Mail} animation="pulse" size={28} />
                <h3>Email & business hours</h3>
                <p>Official email address and opening hours await confirmation.</p>
              </SpotlightCard>
            </div>
            <div className="location-card">
              <div className="location-rings" aria-hidden="true">
                <span />
                <span />
                <MapPin size={30} />
              </div>
              <h3>Location details</h3>
              <p>The official business address and map pin are awaiting confirmation.</p>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
