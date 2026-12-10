import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Check, CalendarCheck, Settings2, ShieldCheck } from "lucide-react";
import { pageHead, images } from "../data/content";
import { PageHero, Eyebrow, SectionHeading, FinalCTA } from "../components/site";
import { Reveal, RevealGroup } from "../components/reveal";
import { AnimatedIcon, SpotlightCard, StickySectionNav } from "../components/motion-blocks";
import { BeforeAfterComparison } from "../components/before-after-comparison";
export const Route = createFileRoute("/maintenance")({
  head: () =>
    pageHead(
      "Preventive Maintenance",
      "A proactive approach to caring for HVAC, plumbing, electrical and building systems.",
    ),
  component: Maintenance,
});
function Maintenance() {
  const checks = [
    "HVAC system maintenance",
    "Plumbing inspections",
    "Electrical maintenance",
    "Ventilation checks",
    "Complete building care",
  ];
  const [activeCheck, setActiveCheck] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setActiveCheck((current) => (current + 1) % checks.length),
      2400,
    );
    return () => window.clearInterval(timer);
  }, [checks.length, paused]);

  return (
    <>
      <PageHero
        label="PREVENTIVE MAINTENANCE"
        title={
          <>
            Care today.
            <br />
            <em>Confidence tomorrow.</em>
          </>
        }
        description="Stay ahead of wear, recurring faults and unexpected disruption with a considered approach to property maintenance."
        image={images.maintenance}
        scrollCue
      />
      <StickySectionNav
        items={[
          { id: "maintain", label: "Maintain what matters" },
          { id: "rhythm", label: "Maintenance rhythm" },
          { id: "comparison", label: "Before & after" },
          { id: "proactive", label: "Proactive perspective" },
        ]}
      />
      <section id="maintain" className="section">
        <div className="container content-two">
          <div>
            <h2>Maintain what matters.</h2>
            <p>
              Your building’s essential systems work every day. Regular inspections and appropriate
              care can identify issues early and help you make informed maintenance decisions.
            </p>
            <ul className="check-list">
              {checks.map((x) => (
                <li key={x}>
                  <Check size={18} />
                  {x}
                </li>
              ))}
            </ul>
            <Link to="/request-quote" className="button">
              Prepare a maintenance enquiry <ArrowUpRight size={18} />
            </Link>
          </div>
          <img
            src={images.why}
            alt="HVAC preventive maintenance equipment"
            width="768"
            height="1024"
            loading="lazy"
          />
        </div>
      </section>
      <section id="rhythm" className="section services-section">
        <div className="container maintenance-rhythm-layout">
          <div>
            <Eyebrow>MAINTENANCE RHYTHM</Eyebrow>
            <h2>One connected care view.</h2>
            <p className="section-intro">
              Explore the five check types included in the existing maintenance overview.
            </p>
          </div>
          <div
            className="maintenance-dial"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="maintenance-dial-core">CARE</div>
            {checks.map((check, index) => (
              <button
                type="button"
                key={check}
                data-active={activeCheck === index}
                onClick={() => setActiveCheck(index)}
              >
                {check}
              </button>
            ))}
          </div>
        </div>
      </section>
      <div id="comparison">
        <BeforeAfterComparison />
      </div>
      <section id="proactive" className="section services-section">
        <div className="container">
          <SectionHeading
            label="A PROACTIVE PERSPECTIVE"
            title={
              <>
                Small checks.
                <br />
                <em>A meaningful difference.</em>
              </>
            }
          />
          <div className="cards-three">
            <RevealGroup>
              {[
                [
                  CalendarCheck,
                  "Plan with perspective",
                  "A maintenance schedule should reflect your equipment, its condition and how it is used.",
                ],
                [
                  Settings2,
                  "Understand your systems",
                  "Inspections can help identify wear, developing faults and ongoing care requirements.",
                ],
                [
                  ShieldCheck,
                  "Reduce avoidable disruption",
                  "Addressing smaller issues can help reduce the chance of more extensive repairs later.",
                ],
              ].map(([Icon, title, text]) => {
                const I = Icon as typeof Check;
                return (
                  <Reveal as="div" variant="up" key={String(title)}>
                    <SpotlightCard className="info-card">
                      <AnimatedIcon icon={I} animation="pulse" size={30} />
                      <h3>{String(title)}</h3>
                      <p>{String(text)}</p>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </RevealGroup>
          </div>
          <div className="draft-notice" style={{ marginTop: 30, marginBottom: 0 }}>
            Maintenance plans are tailored to the property. No fixed prices, visit frequencies or
            contract terms are confirmed on this demonstration website.
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
