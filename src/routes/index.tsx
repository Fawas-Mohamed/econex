import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus, ArrowRight } from "lucide-react";
import { images, pageHead, faqs } from "../data/content";
import { Eyebrow, SectionHeading, FinalCTA, FAQList, Process, TrustBar } from "../components/site";
import { BuildingExplorer } from "../components/building-explorer";
import { BeforeAfterComparison } from "../components/before-after-comparison";
import { HeroStory } from "../components/hero-story";
import { ServiceShowcase } from "../components/service-showcase";
import { WhyShowcase } from "../components/why-showcase";
import { Reveal, RevealGroup } from "../components/reveal";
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
            label="INTERACTIVE BUILDING EXPLORER"
            title={
              <>
                The systems behind
                <br />
                <em>every space.</em>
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
      <section id="services" className="section services-section">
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
          <ServiceShowcase />
        </div>
      </section>
      <section className="section why-section">
        <div className="container">
          <WhyShowcase />
        </div>
      </section>
      <section id="how-we-work" className="section">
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
        <RevealGroup>
          <Reveal as="div" variant="up" className="solution-panel">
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
          </Reveal>
          <Reveal as="div" variant="up" className="solution-panel">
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
          </Reveal>
        </RevealGroup>
      </section>
      <BeforeAfterComparison />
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
        <Reveal as="div" variant="up" className="container faq-home">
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
        </Reveal>
      </section>
      <FinalCTA />
    </>
  );
}
