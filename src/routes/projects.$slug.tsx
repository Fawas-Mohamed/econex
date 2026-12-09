import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Check, ArrowUpRight } from "lucide-react";
import { projects, pageHead } from "../data/content";
import { PageHero, FinalCTA } from "../components/site";
export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const p = projects.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Project not found",
      loaderData?.description ?? "Illustrative EcoNex project scenarios.",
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
  return (
    <>
      <PageHero
        label={`${p.property.toUpperCase()} / ILLUSTRATIVE CONCEPT`}
        title={p.title}
        description={p.description}
        image={p.image}
      />
      <section className="section">
        <div className="container">
          <div className="draft-notice">
            This is an illustrative scenario, not a completed EcoNex project. No client, outcome,
            date or project result is implied.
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
              <ul className="check-list">
                {p.scope.map((x) => (
                  <li key={x}>
                    <Check size={18} />
                    {x}
                  </li>
                ))}
              </ul>
              <Link to="/request-quote" className="button">
                Discuss a similar requirement <ArrowUpRight size={18} />
              </Link>
            </div>
            <img
              src={p.image}
              alt={p.title + " concept"}
              width="1024"
              height="768"
              loading="lazy"
            />
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
