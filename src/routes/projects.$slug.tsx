import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { projects, pageHead } from "../data/content";
import { PageHero, FinalCTA } from "../components/site";
import { TimelineRail } from "../components/motion-blocks";
export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const p = projects.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Project not found",
      loaderData?.description ?? "Illustrative EverBreeze Comfort project scenarios.",
    ),
  component: Detail,
  notFoundComponent: () => (
    <div className="container not-found">
      <h1>404</h1>
      <h2>Project not found</h2>
      <Link to="/projects" className="button">
        Explore projects
      </Link>
    </div>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <div className="container not-found">
      <h2>Project could not load</h2>
      <p>{error instanceof Error ? error.message : "Please try another project."}</p>
      <Link to="/projects" className="button">
        Explore projects
      </Link>
    </div>
  ),
});
function Detail() {
  const p = Route.useLoaderData();
  const index = projects.findIndex((project) => project.slug === p.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length]!;
  const next = projects[(index + 1) % projects.length]!;
  return (
    <>
      <PageHero
        label={`${p.property.toUpperCase()} / ILLUSTRATIVE CONCEPT`}
        title={p.title}
        description={p.description}
        image={p.image}
        scrollCue
      />
      <section className="section">
        <div className="container">
          <div className="draft-notice">
            This is an illustrative scenario, not a completed EverBreeze Comfort project. No client,
            outcome, date or project result is implied.
          </div>
          <div className="content-two">
            <div>
              <div className="breadcrumb">
                <Link to="/projects">Projects</Link>
                <span>/</span>
                {p.title}
              </div>
              <h2>A considered scope.</h2>
              <p>
                {p.description} The following points show what a requirement assessment could
                consider, rather than a verified record of completed work.
              </p>
              <h3>What an assessment could consider</h3>
              <TimelineRail
                items={p.scope.map((scope, scopeIndex) => ({
                  title: `Assessment point ${String(scopeIndex + 1).padStart(2, "0")}`,
                  text: scope,
                }))}
              />
              <Link to="/request-quote" className="button">
                Discuss a similar requirement <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="parallax-frame">
              <img
                src={p.image}
                alt={p.title + " concept"}
                width="1024"
                height="768"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>
      <nav className="service-pagination container" aria-label="Previous and next projects">
        <Link to="/projects/$slug" params={{ slug: previous.slug }}>
          <ArrowLeft size={19} />
          <span>
            <small>Previous</small>
            {previous.title}
          </span>
        </Link>
        <Link to="/projects/$slug" params={{ slug: next.slug }}>
          <span>
            <small>Next</small>
            {next.title}
          </span>
          <ArrowRight size={19} />
        </Link>
      </nav>
      <FinalCTA />
    </>
  );
}
