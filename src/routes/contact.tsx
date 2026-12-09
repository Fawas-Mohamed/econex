import { createFileRoute } from "@tanstack/react-router";
import { MapPin, ArrowUpRight } from "lucide-react";
import { pageHead } from "../data/content";
import { PageHero } from "../components/site";
import { EnquiryForm } from "../components/enquiry-form";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Us",
      "Contact EcoNex Air Systems at Kandy Road, Colombo, on +94 71 111 1111.",
    ),
  component: Contact,
});
function Contact() {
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
      />
      <section className="section">
        <div className="container contact-layout">
          <div>
            <div className="contact-item">
              <h3>Call us</h3>
              <a href="tel:+14164538380"> +1 (416) 453-8380</a>
            </div>
            <div className="contact-item">
              <h3>Message us</h3>
              <a href="https://wa.me/14164538380" target="_blank" rel="noreferrer">
                WhatsApp EcoNex ↗
              </a>
            </div>
            <div className="contact-item">
              <h3>Our address</h3>
              <strong>Kandy Road, Colombo</strong>
              <p>Sri Lanka</p>
            </div>
            <div className="contact-item">
              <h3>Email & business hours</h3>
              <p>Official email address and opening hours await confirmation.</p>
            </div>
            <div className="map-placeholder">
              <MapPin size={30} />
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
