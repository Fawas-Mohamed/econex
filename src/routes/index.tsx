import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus, ArrowRight } from "lucide-react";
import { images, pageHead, faqs } from "../data/content";
import { Eyebrow, SectionHeading, FinalCTA, FAQList, Process, TrustBar } from "../components/site";
import { BuildingExplorer } from "../components/building-explorer";
import { BeforeAfterComparison } from "../components/before-after-comparison";
import { HeroStory } from "../components/hero-story";
import { ServiceShowcase } from "../components/service-showcase";
import { Reveal, RevealGroup } from "../components/reveal";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Engineering Better Living",
      "Explore condominium HVAC in-suite maintenance, preventive maintenance, project solutions and repair services in Canada.",
    ),
  component: Home,
});
function Home() {
  return (
    <>
      <HeroStory />
      <TrustBar />
      <section
        className="section home-destinations"
        aria-label="EverBreeze Comfort information and destinations"
      >
        <div className="container">
          <SectionHeading
            label="DISCOVER EBC"
            title={
              <>
                Property care, <em>made clearer.</em>
              </>
            }
            description="Learn about our services, approach, and the information available for your property."
          />
          <div className="home-destination-grid">
            <Link to="/about" className="home-destination-card">
              <div className="home-destination-card-inner">
                <div className="home-destination-card-face home-destination-card-front">
                  <img
                    src={images.architecture}
                    alt="Modern building exterior"
                    loading="lazy"
                    width="800"
                    height="560"
                  />
                  <div className="home-destination-card-copy">
                    <span>01 / ABOUT US</span>
                    <h3>Who we are</h3>
                    <p>
                      Meet EverBreeze Comfort and explore our connected building service portfolio.
                    </p>
                    <b>
                      About EverBreeze Comfort <ArrowUpRight size={18} />
                    </b>
                  </div>
                </div>
                <div className="home-destination-card-face home-destination-card-back">
                  <span>01 / ABOUT US</span>
                  <h3>Who we are</h3>
                  <p>
                    Meet EverBreeze Comfort and explore our connected building service portfolio.
                  </p>
                  <p>Discover our team, services and connected approach to property care.</p>
                  <b>
                    Explore EverBreeze Comfort <ArrowUpRight size={18} />
                  </b>
                </div>
              </div>
            </Link>
            <Link to="/about" hash="why-econex" className="home-destination-card">
              <div className="home-destination-card-inner">
                <div className="home-destination-card-face home-destination-card-front">
                  <img
                    src={images.why}
                    alt="Building maintenance equipment"
                    loading="lazy"
                    width="800"
                    height="560"
                  />
                  <div className="home-destination-card-copy">
                    <span>02 / WHY EBC</span>
                    <h3>A connected approach</h3>
                    <p>See how our service offering and approach fit together.</p>
                    <b>
                      Why EverBreeze Comfort <ArrowUpRight size={18} />
                    </b>
                  </div>
                </div>
                <div className="home-destination-card-face home-destination-card-back">
                  <span>02 / WHY EBC</span>
                  <h3>A connected approach</h3>
                  <p>See how our service offering and approach fit together.</p>
                  <p>
                    Maintenance, projects and repairs are considered as parts of one property
                    system.
                  </p>
                  <b>
                    Learn why <ArrowUpRight size={18} />
                  </b>
                </div>
              </div>
            </Link>
            <Link to="/contact" className="home-destination-card">
              <div className="home-destination-card-inner">
                <div className="home-destination-card-face home-destination-card-front">
                  <img
                    src={images.residential}
                    alt="Residential property"
                    loading="lazy"
                    width="800"
                    height="560"
                  />
                  <div className="home-destination-card-copy">
                    <span>03 / SERVICE AREA</span>
                    <h3>Canada</h3>
                    <p>
                      Contact EverBreeze Comfort to confirm service availability for your property.
                    </p>
                    <b>
                      Ask about your area <ArrowUpRight size={18} />
                    </b>
                  </div>
                </div>
                <div className="home-destination-card-face home-destination-card-back">
                  <span>03 / SERVICE AREA</span>
                  <h3>Canada</h3>
                  <p>
                    Contact EverBreeze Comfort to confirm service availability for your property.
                  </p>
                  <p>
                    Share your location and property requirements to discuss the appropriate service
                    options.
                  </p>
                  <b>
                    Check availability <ArrowUpRight size={18} />
                  </b>
                </div>
              </div>
            </Link>
            <Link to="/about" hash="clients" className="home-destination-card">
              <div className="home-destination-card-inner">
                <div className="home-destination-card-face home-destination-card-front">
                  <img
                    src={images.maintenance}
                    alt="Commercial building systems"
                    loading="lazy"
                    width="800"
                    height="560"
                  />
                  <div className="home-destination-card-copy">
                    <span>04 / OUR CLIENTS</span>
                    <h3>Client information</h3>
                    <p>
                      Approved client, certification and membership details will be added when
                      supplied.
                    </p>
                    <b>
                      Our Clients <ArrowUpRight size={18} />
                    </b>
                  </div>
                </div>
                <div className="home-destination-card-face home-destination-card-back">
                  <span>04 / OUR CLIENTS</span>
                  <h3>Client information</h3>
                  <p>
                    Approved client, certification and membership details will be added when
                    supplied.
                  </p>
                  <p>
                    Additional information can be presented here once approved content is available.
                  </p>
                  <b>
                    View client details <ArrowUpRight size={18} />
                  </b>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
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
