import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Plus, ArrowRight } from "lucide-react";
import { images, pageHead, projects, faqs } from "../data/content";
import {
  Eyebrow,
  SectionHeading,
  ServiceGrid,
  FinalCTA,
  FAQList,
  Process,
  TrustBar,
} from "../components/site";
import { BuildingExplorer } from "../components/building-explorer";
import { HeroStory } from "../components/hero-story";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Engineering Better Living",
      "Professional HVAC, plumbing, electrical and building maintenance solutions for residential and commercial spaces in Sri Lanka.",
    ),
  component: Home,
});
function Home() {
  return (
    <>
      <HeroStory />
      <TrustBar />
      <section id="explore" className="section explorer-section">
        <div className="container">
          <SectionHeading
            label="THE SYSTEMS BEHIND YOUR SPACE"
            title={
              <>
                One building.
                <br />
                <em>Connected expertise.</em>
              </>
            }
            description="Look beyond the walls. Discover how our expertise brings every part of your building together."
          >
            <span className="technical-label">
              INTERACTIVE SYSTEM EXPLORER <Plus size={16} />
            </span>
          </SectionHeading>
          <BuildingExplorer />
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <SectionHeading
            label="WHAT WE DO"
            title={
              <>
                Expert care.
                <br />
                <em>Every essential system.</em>
              </>
            }
            description="From a single repair to complete building care, find the right solution for your space."
          >
            <Link to="/services" className="text-link">
              All our services <ArrowUpRight size={19} />
            </Link>
          </SectionHeading>
          <ServiceGrid />
        </div>
      </section>
      <section className="section why-section">
        <div className="container why-grid">
          <div className="why-image">
            <img
              src={images.why}
              alt="Detailed HVAC equipment inspection"
              loading="lazy"
              width="768"
              height="1024"
            />
            <div className="image-caption">
              <span>PRECISION IN EVERY DETAIL</span>
              <Plus size={22} />
            </div>
          </div>
          <div>
            <Eyebrow>WHY ECONEX</Eyebrow>
            <h2>
              More than a repair.
              <br />
              <em>A better way to care.</em>
            </h2>
            <p className="section-intro">
              Your building is more than a collection of systems. It’s where life happens. We bring
              a thoughtful, complete approach to keeping it working.
            </p>
            {[
              "Professional expertise",
              "Reliable, practical solutions",
              "Quality workmanship",
              "Customer-focused service",
              "Complete building care",
            ].map((v, i) => (
              <div className="why-item" key={v}>
                <span>0{i + 1}</span>
                <h3>{v}</h3>
                <Check size={18} />
              </div>
            ))}
            <Link to="/about" className="text-link">
              Get to know EcoNex <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            label="A CLEAR PATH FORWARD"
            title={
              <>
                Good work starts
                <br />
                with <em>understanding.</em>
              </>
            }
            description="A thoughtful process. From your first enquiry to the final detail."
          />
          <Process />
        </div>
      </section>
      <section className="solutions-section">
        <div className="solution-panel">
          <img
            src={images.residential}
            alt="Tropical residential property"
            loading="lazy"
            width="768"
            height="960"
          />
          <div>
            <Eyebrow>01 / RESIDENTIAL</Eyebrow>
            <h2>
              For the place
              <br />
              you call <em>home.</em>
            </h2>
            <p>Comfort, convenience and care for everyday living.</p>
            <Link to="/industries" className="text-link">
              Residential solutions <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
        <div className="solution-panel">
          <img
            src={images.maintenance}
            alt="Commercial building infrastructure"
            loading="lazy"
            width="1024"
            height="768"
          />
          <div>
            <Eyebrow>02 / COMMERCIAL</Eyebrow>
            <h2>
              For spaces that
              <br />
              mean <em>business.</em>
            </h2>
            <p>Connected expertise to keep your operations moving.</p>
            <Link to="/industries" className="text-link">
              Commercial solutions <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            label="SPACES & POSSIBILITIES"
            title={
              <>
                Our expertise.
                <br />
                <em>In perspective.</em>
              </>
            }
            description="Illustrative project scenarios — not verified EcoNex client projects."
          >
            <Link to="/projects" className="text-link">
              Explore projects <ArrowUpRight size={18} />
            </Link>
          </SectionHeading>
          <div className="project-grid">
            {projects.slice(0, 2).map((p) => (
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="project-card"
                key={p.slug}
              >
                <img src={p.image} alt={p.title} loading="lazy" width="1024" height="768" />
                <div>
                  <span className="technical-label">{p.property} / ILLUSTRATIVE CONCEPT</span>
                  <h3>
                    {p.title}
                    <ArrowUpRight size={24} />
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section maintenance-feature">
        <div className="container maintenance-grid">
          <div>
            <Eyebrow>CARE TODAY. CONFIDENCE TOMORROW.</Eyebrow>
            <h2>
              Stay a step ahead.
              <br />
              <em>Maintain what matters.</em>
            </h2>
            <p>
              Small checks can make a meaningful difference. Discover a proactive approach to caring
              for your building’s essential systems.
            </p>
            <Link to="/maintenance" className="button">
              Explore Maintenance <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="maintenance-list">
            {[
              "HVAC system maintenance",
              "Plumbing inspections",
              "Electrical maintenance",
              "Ventilation checks",
              "Complete building care",
            ].map((v) => (
              <div key={v}>
                <Check size={19} />
                {v}
                <ArrowUpRight size={16} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container people-grid">
          <div>
            <Eyebrow>THE PEOPLE BEHIND THE WORK</Eyebrow>
            <h2>
              Human expertise.
              <br />
              <em>Thoughtful service.</em>
            </h2>
            <p>
              Meet the professionals behind EcoNex. Official team profiles and photographs will be
              shared here once approved.
            </p>
            <Link to="/about" className="text-link">
              About our approach <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="review-empty">
            <span className="quote-mark">“</span>
            <Eyebrow>CUSTOMER PERSPECTIVES</Eyebrow>
            <h3>
              Real experiences.
              <br />
              Real confidence.
            </h3>
            <p>
              We believe feedback should speak for itself. Verified customer reviews are awaiting
              approval — no sample reviews presented as real.
            </p>
          </div>
        </div>
      </section>
      <section className="expertise-strip">
        <img
          src={images.electrical}
          alt="Electrical testing equipment"
          loading="lazy"
          width="1024"
          height="768"
        />
        <div className="container">
          <Eyebrow>OUR EXPERTISE</Eyebrow>
          <h2>
            Behind every better space,
            <br />
            <em>there’s thoughtful engineering.</em>
          </h2>
          <Link className="button" to="/services">
            Explore our capabilities <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="container faq-home">
          <div>
            <Eyebrow>A LITTLE CLARITY</Eyebrow>
            <h2>
              Good questions.
              <br />
              <em>Clear answers.</em>
            </h2>
            <Link to="/faq" className="text-link">
              All frequently asked questions <ArrowRight size={18} />
            </Link>
          </div>
          <FAQList items={faqs.slice(0, 4)} />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
