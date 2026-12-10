import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Wrench, Heart, Check } from "lucide-react";
import { images, pageHead } from "../data/content";
import { PageHero, Eyebrow, SectionHeading, Process, FinalCTA } from "../components/site";
import { Reveal, RevealGroup } from "../components/reveal";
import {
  AnimatedIcon,
  CountUp,
  SpotlightCard,
  StickySectionNav,
} from "../components/motion-blocks";
import { BuildingMoment } from "../components/building-moment";
import { services } from "../data/content";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "Get to know EcoNex Air Systems and our approach to engineering and building care in Sri Lanka.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageHero
        label="ABOUT ECONEX"
        title={
          <>
            Beyond maintenance.
            <br />
            <em>Engineering better living.</em>
          </>
        }
        description="Professional engineering and maintenance support for the spaces where life and business happen."
        image={images.architecture}
        scrollCue
      />
      <StickySectionNav
        items={[
          { id: "perspective", label: "Perspective" },
          { id: "principles", label: "Principles" },
          { id: "connected-systems", label: "Connected systems" },
          { id: "process", label: "Process" },
          { id: "people", label: "People" },
        ]}
      />
      <section id="perspective" className="section">
        <div className="container content-two">
          <div>
            <Eyebrow>OUR PERSPECTIVE</Eyebrow>
            <h2>
              Better buildings.
              <br />
              <em>Better everyday.</em>
            </h2>
            <p>
              EcoNex Air Systems brings HVAC, plumbing, electrical and building maintenance services
              together for residential and commercial properties in Sri Lanka.
            </p>
            <p className="section-intro">
              From comfort and airflow to the essential systems behind the walls, we take a
              connected view of your space. Our focus is on understanding the requirement and
              considering an appropriate, practical solution.
            </p>
            <ul className="check-list">
              <li>
                <Check size={18} />
                Residential and commercial service requirements
              </li>
              <li>
                <Check size={18} />
                Eight connected service categories
              </li>
              <li>
                <Check size={18} />
                Locally focused engineering and maintenance
              </li>
            </ul>
            <div className="count-badge">
              <CountUp target={services.length} />
              <span>connected services</span>
            </div>
          </div>
          <div className="parallax-frame">
            <img
              src={images.why}
              alt="Equipment inspection and maintenance"
              width="768"
              height="1024"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
      <section id="principles" className="section services-section">
        <div className="container">
          <SectionHeading
            label="WHAT GUIDES US"
            title={
              <>
                Expertise with purpose.
                <br />
                <em>Care with perspective.</em>
              </>
            }
          />
          <div className="cards-three">
            <RevealGroup>
              {[
                [
                  ShieldCheck,
                  "Professional care",
                  "A careful, considered approach to the systems your property depends on.",
                ],
                [
                  Wrench,
                  "Practical solutions",
                  "Start by understanding the requirement before determining the work needed.",
                ],
                [
                  Heart,
                  "People-first thinking",
                  "Respect the spaces you live and work in, and keep the conversation clear.",
                ],
              ].map(([Icon, title, text]) => {
                const I = Icon as typeof ShieldCheck;
                return (
                  <Reveal as="div" variant="up" key={String(title)}>
                    <SpotlightCard className="info-card">
                      <AnimatedIcon icon={I} animation="float" size={32} />
                      <h3>{String(title)}</h3>
                      <p>{String(text)}</p>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </RevealGroup>
          </div>
        </div>
      </section>
      <section id="connected-systems" className="section">
        <div className="container connected-systems-layout">
          <div>
            <Eyebrow>CONNECTED SYSTEMS</Eyebrow>
            <h2>
              One connected view
              <br />
              <em>of your space.</em>
            </h2>
            <p className="section-intro">
              From comfort and airflow to the essential systems behind the walls, we take a
              connected view of your space.
            </p>
          </div>
          <BuildingMoment
            image={images.why}
            imageAlt="Illustrative building systems view"
            exploded
            allowOverview
          />
        </div>
      </section>
      <section id="process" className="section">
        <div className="container">
          <SectionHeading label="OUR PROCESS" title="A thoughtful way to work" />
          <Process />
        </div>
      </section>
      <section id="people" className="section services-section">
        <div className="container content-two">
          <div>
            <Eyebrow>OUR PEOPLE</Eyebrow>
            <h2>
              The expertise
              <br />
              <em>behind EcoNex.</em>
            </h2>
            <p>
              Team profiles, approved photographs and verified qualifications will be added here
              once supplied by EcoNex.
            </p>
          </div>
          <div className="empty-panel">
            <h3>Official company information</h3>
            <p>
              Company history, team details, qualifications and certifications are awaiting
              confirmation. We do not present sample names, credentials or achievements as real.
            </p>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
