import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, CalendarCheck, Settings2, ShieldCheck } from "lucide-react";
import { pageHead, images } from "../data/content";
import { PageHero, SectionHeading, FinalCTA } from "../components/site";
export const Route = createFileRoute("/maintenance")({
  head: () =>
    pageHead(
      "Preventive Maintenance",
      "A proactive approach to caring for HVAC, plumbing, electrical and building systems.",
    ),
  component: Maintenance,
});
function Maintenance() {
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
      />
      <section className="section">
        <div className="container content-two">
          <div>
            <h2>Maintain what matters.</h2>
            <p>
              Your building’s essential systems work every day. Regular inspections and appropriate
              care can identify issues early and help you make informed maintenance decisions.
            </p>
            <ul className="check-list">
              {[
                "HVAC system maintenance",
                "Plumbing inspections",
                "Electrical maintenance",
                "Ventilation checks",
                "Complete building care",
              ].map((x) => (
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
      <section className="section services-section">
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
                <div className="info-card" key={String(title)}>
                  <I size={30} />
                  <h3>{String(title)}</h3>
                  <p>{String(text)}</p>
                </div>
              );
            })}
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
