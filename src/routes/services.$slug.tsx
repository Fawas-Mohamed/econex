import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Check, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import {
  services,
  pageHead,
  serviceCategories,
  fanCoilMaintenanceSteps,
  fanCoilRepairPaths,
} from "../data/content";
import { PageHero, FinalCTA, SectionHeading, ServiceGrid, Process } from "../components/site";
import { CategoryLanding } from "../components/service-catalog";
import { useState } from "react";
import { Reveal, RevealGroup } from "../components/reveal";
import { AnimatedIcon, SpotlightCard } from "../components/motion-blocks";
import { BuildingMoment } from "../components/building-moment";
import { explorerChapters } from "../lib/explorer-chapters";
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const category = serviceCategories.find((item) => item.slug === params.slug);
    if (category) return { kind: "category" as const, slug: category.slug };
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    const { icon: _icon, ...details } = service;
    return { kind: "service" as const, service: details };
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.kind === "category"
        ? (serviceCategories.find((category) => category.slug === loaderData.slug)?.title ??
            "Services")
        : loaderData?.kind === "service"
          ? loaderData.service.title
          : "Service not found",
      loaderData?.kind === "category"
        ? (serviceCategories.find((category) => category.slug === loaderData.slug)?.description ??
            "Explore EverBreeze Comfort services.")
        : loaderData?.kind === "service"
          ? loaderData.service.description
          : "Explore EverBreeze Comfort services.",
    ),
  component: Detail,
  notFoundComponent: () => (
    <div className="container not-found">
      <h1>404</h1>
      <h2>Service not found</h2>
      <Link className="button" to="/services">
        Explore services
      </Link>
    </div>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <div className="container not-found">
      <h2>This service could not load</h2>
      <p>{error instanceof Error ? error.message : "Try another service."}</p>
      <Link to="/services" className="button">
        Explore services
      </Link>
    </div>
  ),
});
function Detail() {
  const data = Route.useLoaderData();
  if (data.kind === "category") {
    const category = serviceCategories.find((item) => item.slug === data.slug)!;
    return <CategoryLanding category={category} />;
  }
  const s = data.service;
  const service = services.find((item) => item.slug === s.slug)!;
  const Icon = service.icon;
  const system = explorerChapters.find((chapter) => chapter.serviceSlug === s.slug)?.modelSystem;
  const index = services.findIndex((item) => item.slug === s.slug);
  const previous = services[(index - 1 + services.length) % services.length]!;
  const next = services[(index + 1) % services.length]!;
  return (
    <>
      <PageHero
        label={`SERVICE ${s.number} / ${s.category.toUpperCase()}`}
        title={s.title}
        description={s.description}
        image={s.image}
        heroBadge={
          <span>
            <Icon size={24} aria-hidden="true" />
            {s.title}
          </span>
        }
        watermark={s.number}
        scrollCue
      />
      {s.slug === "emergency-hvac-repair" && (
        <div className="container emergency-dispatch-status" role="status">
          Emergency dispatch phone number awaiting confirmation. This prototype cannot receive an
          urgent service request.
        </div>
      )}
      {s.slug === "fan-coil-preventive-maintenance" && <FanCoilMaintenance />}
      {s.slug === "fan-coil-repair-replacement" && <FanCoilRepairJourneys />}
      <section id="overview" className="section">
        <div className="container content-two">
          <div>
            <div className="breadcrumb">
              <Link to="/services">All services</Link>
              <span>/</span>
              {s.title}
            </div>
            <h2>{s.short}</h2>
            <p>{s.benefit}</p>
            <ul className="check-list">
              {s.features.map((f) => (
                <li key={f}>
                  <Check size={18} />
                  {f}
                </li>
              ))}
            </ul>
            <div className="button-row">
              {s.slug !== "emergency-hvac-repair" && (
                <Link to="/book-service" search={{ service: s.slug }} className="button">
                  Prepare a service request <ArrowUpRight size={17} />
                </Link>
              )}
              {s.slug !== "emergency-hvac-repair" && (
                <Link to="/request-quote" className="button outline">
                  Request a Quote
                </Link>
              )}
            </div>
          </div>
          <BuildingMoment
            selected={system}
            image={s.image}
            imageAlt={`${s.title} illustration`}
            isolate
            showControls
          />
        </div>
      </section>
      <section id="capabilities" className="section services-section">
        <div className="container">
          <SectionHeading label="CAPABILITIES" title="A considered range of support" />
          <div className="capability-grid">
            {s.features.map((feature) => (
              <SpotlightCard className="capability-card" key={feature}>
                <AnimatedIcon icon={Check} animation="pulse" size={22} />
                <h3>{feature}</h3>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
      <section id="support" className="section services-section">
        <div className="container">
          <SectionHeading
            label="WHEN TO GET SUPPORT"
            title={
              <>
                Recognise the signs.
                <br />
                <em>Find the right help.</em>
              </>
            }
          />
          <div className="cards-three">
            <RevealGroup>
              {s.problems.map((p, i) => (
                <Reveal as="div" variant="up" key={p}>
                  <SpotlightCard className="info-card">
                    <span className="eyebrow">0{i + 1}</span>
                    <AnimatedIcon icon={Icon} animation="wiggle" size={28} />
                    <h3>{p}</h3>
                    <p>An inspection can help identify the cause and the appropriate next step.</p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>
      <section id="approach" className="section">
        <div className="container">
          <SectionHeading
            label="OUR APPROACH"
            title={
              <>
                Thoughtful work.
                <br />
                <em>From start to finish.</em>
              </>
            }
          />
          <Process />
        </div>
      </section>
      <section id="related" className="section services-section">
        <div className="container">
          <SectionHeading label="CONNECTED EXPERTISE" title="Explore related services" />
          <ServiceGrid items={services.filter((x) => x.slug !== s.slug).slice(0, 4)} />
        </div>
      </section>
      <nav className="service-pagination container" aria-label="Previous and next services">
        <Link to="/services/$slug" params={{ slug: previous.slug }}>
          <ArrowLeft size={19} />
          <span>
            <small>Previous</small>
            {previous.title}
          </span>
        </Link>
        <Link to="/services/$slug" params={{ slug: next.slug }}>
          <span>
            <small>Next</small>
            {next.title}
          </span>
          <ArrowRight size={19} />
        </Link>
      </nav>
      {s.slug !== "emergency-hvac-repair" && (
        <div className="service-mobile-cta" aria-label="Service actions">
          <Link to="/book-service" search={{ service: s.slug }} className="button">
            Book this service
          </Link>
          <Link to="/request-quote" className="button outline">
            Request a quote
          </Link>
        </div>
      )}
      {s.slug !== "emergency-hvac-repair" && <FinalCTA />}
    </>
  );
}

function FanCoilMaintenance() {
  return (
    <>
      <section className="section services-section">
        <div className="container">
          <SectionHeading label="WHY PLANNED CARE" title="Understand the unit before issues grow" />
          <p className="section-intro">
            Routine maintenance can help surface airflow, drainage and equipment-condition concerns.
            It does not guarantee that a unit will remain fault-free or prevent every leak.
          </p>
          <div className="cards-three">
            {[
              "Reduced airflow",
              "Unusual equipment noise",
              "Water around the unit",
              "Musty odours",
              "Inconsistent heating or cooling",
              "Repeated operating interruptions",
            ].map((symptom) => (
              <article className="info-card" key={symptom}>
                <h3>{symptom}</h3>
                <p>
                  A symptom can have several causes. An equipment assessment is needed to understand
                  what is happening.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading label="MAINTENANCE PROCESS" title="Eight checks, documented clearly" />
          <ol className="maintenance-steps">
            {fanCoilMaintenanceSteps.map(([title, description], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <h2>Standard maintenance scope</h2>
          <ul className="check-list">
            {[
              "Filters and accessible grilles",
              "Coil and blower condition",
              "Drain pan, condensate path and float switch where fitted",
              "Visible water-side connections and insulation",
              "Operating observations and written findings",
            ].map((entry) => (
              <li key={entry}>
                <Check size={18} />
                {entry}
              </li>
            ))}
          </ul>
          <section className="customer-expectations">
            <h2>What customers can expect</h2>
            <p>
              Discuss access and equipment details first. The technician’s agreed scope should be
              confirmed before work, nearby finishes should be treated with care, and observations
              or follow-up needs should be explained after the visit.
            </p>
          </section>
          <div className="draft-notice" style={{ marginTop: 24 }}>
            EverBreeze Comfort’s original field checklist and approved maintenance scope were not
            present in the supplied repository. This adapted reference process must be confirmed
            against the company checklist before being treated as a field procedure.
          </div>
          <div className="button-row">
            <Link to="/request-quote/fan-coil-maintenance" className="button">
              Request a maintenance quote <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function FanCoilRepairJourneys() {
  const [path, setPath] = useState<"known" | "symptoms">("known");
  const [selection, setSelection] = useState("");
  const [notes, setNotes] = useState("");
  const options = fanCoilRepairPaths[path];
  return (
    <section className="section services-section">
      <div className="container">
        <SectionHeading
          label="CHOOSE HOW TO START"
          title="Know the work, or describe what you notice"
        />
        <p className="section-intro">
          These choices help organise your enquiry. They do not diagnose the fault or confirm a
          repair.
        </p>
        <div className="button-row" role="group" aria-label="Choose an enquiry path">
          <button
            type="button"
            className={`button ${path === "known" ? "" : "outline"}`}
            aria-pressed={path === "known"}
            onClick={() => {
              setPath("known");
              setSelection("");
            }}
          >
            I know the work required
          </button>
          <button
            type="button"
            className={`button ${path === "symptoms" ? "" : "outline"}`}
            aria-pressed={path === "symptoms"}
            onClick={() => {
              setPath("symptoms");
              setSelection("");
            }}
          >
            I’m unsure what the problem is
          </button>
        </div>
        <div className="repair-enquiry-form">
          <label htmlFor="repair-selection">
            {path === "known" ? "Select the work you want to discuss" : "What are you noticing?"}
          </label>
          <select
            id="repair-selection"
            value={selection}
            onChange={(event) => setSelection(event.target.value)}
          >
            <option value="">Choose an option</option>
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <label htmlFor="repair-notes">Additional information</label>
          <textarea
            id="repair-notes"
            rows={4}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Add details that may help describe the equipment or issue."
          />
          <p aria-live="polite">
            {selection ? `Selected: ${selection}` : "Choose an option to prepare your enquiry."}
          </p>
          <p className="repair-form-note">
            This website is a demonstration. Your selection and notes stay on this page and are not
            submitted or transferred to the next step.
          </p>
          <Link
            to="/book-service"
            search={{ service: "fan-coil-repair-replacement" }}
            className="button"
          >
            Continue to service request <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
