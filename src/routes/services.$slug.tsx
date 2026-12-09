import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Check, ArrowUpRight } from "lucide-react";
import { services, pageHead } from "../data/content";
import { PageHero, FinalCTA, SectionHeading, ServiceGrid, Process } from "../components/site";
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
  return (
    <>
      <PageHero
        label={`SERVICE ${s.number} / ${s.category.toUpperCase()}`}
        title={s.title}
        description={s.description}
        image={s.image}
      />
      <section className="section">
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
          <img
            src={s.image}
            alt={s.title + " illustration"}
            width="1024"
            height="768"
            loading="lazy"
          />
        </div>
      </section>
      <section className="section services-section">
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
            {s.problems.map((p, i) => (
              <div className="info-card" key={p}>
                <span className="eyebrow">0{i + 1}</span>
                <h3>{p}</h3>
                <p>An inspection can help identify the cause and the appropriate next step.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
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
      <section className="section services-section">
        <div className="container">
          <SectionHeading label="CONNECTED EXPERTISE" title="Explore related services" />
          <ServiceGrid items={services.filter((x) => x.slug !== s.slug).slice(0, 4)} />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
