import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Check, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { services, pageHead } from "../data/content";
import { PageHero, FinalCTA, SectionHeading, ServiceGrid, Process } from "../components/site";
import { Reveal, RevealGroup } from "../components/reveal";
import { AnimatedIcon, SpotlightCard, StickySectionNav } from "../components/motion-blocks";
import { BuildingMoment } from "../components/building-moment";
import { explorerChapters } from "../lib/explorer-chapters";
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    const { icon, ...details } = service;
    return details;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Service not found",
      loaderData?.description ?? "Explore EcoNex services.",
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
  const s = Route.useLoaderData();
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
      <StickySectionNav
        items={[
          { id: "overview", label: "Overview" },
          { id: "capabilities", label: "Capabilities" },
          { id: "support", label: "When to get support" },
          { id: "approach", label: "Approach" },
          { id: "related", label: "Related" },
        ]}
      />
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
              <Link to="/book-service" search={{ service: s.slug }} className="button">
                Prepare a service request <ArrowUpRight size={17} />
              </Link>
              <Link to="/request-quote" className="button outline">
                Request a Quote
              </Link>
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
      <blockquote className="service-pullquote container">
        <p>{s.benefit}</p>
      </blockquote>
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
      <div className="service-mobile-cta" aria-label="Service actions">
        <Link to="/book-service" search={{ service: s.slug }} className="button">
          Book this service
        </Link>
        <Link to="/request-quote" className="button outline">
          Request a quote
        </Link>
      </div>
      <FinalCTA />
    </>
  );
}
