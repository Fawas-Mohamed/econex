import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, ArrowUpRight, Phone, MessageCircle, Mail, Copy } from "lucide-react";
import { images, pageHead } from "../data/content";
import { PageHero } from "../components/site";
import { EnquiryForm } from "../components/enquiry-form";
import { AnimatedIcon, SpotlightCard } from "../components/motion-blocks";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Us",
      "Contact EcoNex Air Systems at Kandy Road, Colombo, on +94 71 111 1111.",
    ),
  component: Contact,
});
function Contact() {
  const [copyStatus, setCopyStatus] = useState("");
  const phone = "+1 (416) 453-8380";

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
        label="CONTACT ECONEX"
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
                <a href="tel:+14164538380">{phone}</a>
                <button type="button" className="copy-button" onClick={copyPhone}>
                  <Copy size={15} /> Copy
                </button>
                <span role="status">{copyStatus}</span>
              </SpotlightCard>
              <SpotlightCard className="contact-item">
                <AnimatedIcon icon={MessageCircle} animation="pulse" size={28} />
                <h3>Message us</h3>
                <a href="https://wa.me/14164538380" target="_blank" rel="noreferrer">
                  WhatsApp EcoNex ↗
                </a>
              </SpotlightCard>
              <SpotlightCard className="contact-item">
                <AnimatedIcon icon={MapPin} animation="float" size={28} />
                <h3>Our address</h3>
                <strong>Kandy Road, Colombo</strong>
                <p>Sri Lanka</p>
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
              <h3>Find us in Colombo.</h3>
              <p>Open an address search. An exact map pin has not been confirmed.</p>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=Kandy%20Road%2C%20Colombo%2C%20Sri%20Lanka"
                target="_blank"
                rel="noreferrer"
              >
                Open Google Maps <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
