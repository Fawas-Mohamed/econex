import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { getClientGroups, images, pageHead } from "../data/content";
import { Eyebrow, FinalCTA, PageHero, Process } from "../components/site";
import { WhyShowcase } from "../components/why-showcase";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Learn about EverBreeze Comfort and its condominium HVAC maintenance, project and repair enquiry categories in Canada.",
    ),
  component: About,
});

function About() {
  const groups = getClientGroups();
  return (
    <>
      <PageHero
        label="ABOUT EBC"
        title={
          <>
            Who we are, and how we <em>approach your space.</em>
          </>
        }
        description="EverBreeze Comfort presents condominium HVAC maintenance, project and repair services for Canadian properties."
        image={images.architecture}
        actions={
          <Link to="/services" className="button">
            Explore services <ArrowUpRight size={18} />
          </Link>
        }
        scrollCue
      />

      <section id="who-we-are" className="section">
        <div className="container content-two">
          <div>
            <Eyebrow>WHO WE ARE</Eyebrow>
            <h2>
              Building care with <em>a connected view.</em>
            </h2>
            <p>
              EverBreeze Comfort’s service catalogue is organised around in-suite maintenance,
              preventive maintenance, HVAC project solutions, and repair and services. Individual
              scope and availability should be confirmed for each property.
            </p>
            <ul className="check-list">
              <li>
                <Check size={18} />
                Residential and commercial service requirements
              </li>
              <li>
                <Check size={18} />
                Four service categories
              </li>
              <li>
                <Check size={18} />A connected view of the systems in a property
              </li>
            </ul>
          </div>
          <div className="parallax-frame">
            <img
              src={images.why}
              alt="Building equipment being inspected and maintained"
              width="768"
              height="1024"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section
        id="why-econex"
        className="section services-section"
        aria-label="Why EverBreeze Comfort"
      >
        <div className="container">
          <WhyShowcase />
        </div>
      </section>

      <section id="our-approach" className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>OUR APPROACH</Eyebrow>
              <h2>
                Understand first. <em>Then plan the work.</em>
              </h2>
              <p>
                Start with your property and requirements, then consider appropriate next steps.
              </p>
            </div>
          </div>
          <Process />
        </div>
      </section>

      {groups.length > 0 && (
        <section id="clients" className="section services-section">
          <div className="container">
            <div className="section-heading">
              <h2>Relationships and credentials</h2>
            </div>
            <div className="client-information-grid">
              {groups.map((group) => (
                <section className="client-information-card" key={group.id} aria-labelledby={group.id}>
                  <h3 id={group.id}>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>
      )}
      <FinalCTA />
    </>
  );
}
