import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { ArrowUpRight } from "lucide-react";
import { projects, pageHead } from "../data/content";
import { PageHero, FinalCTA } from "../components/site";
export const Route = createFileRoute("/projects/")({
  validateSearch: z.object({
    category: z.string().catch("All spaces").default("All spaces"),
  }),
  head: () =>
    pageHead(
      "Projects & Possibilities",
      "Explore illustrative engineering and building maintenance scenarios. Verified EcoNex projects await approval.",
    ),
  component: Projects,
});
function Projects() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const options = ["All spaces", "Residential", "Commercial"];
  const selected = options.includes(category) ? category : "All spaces";
  return (
    <>
      <PageHero
        label="PROJECTS & POSSIBILITIES"
        title={
          <>
            Good engineering.
            <br />
            <em>In real-world context.</em>
          </>
        }
        description="Explore what connected expertise can mean for different properties. These are illustrative scenarios, not verified EcoNex client projects."
      />
      <section className="section">
        <div className="container">
          <div className="draft-notice">
            Illustrative concepts only. Official project photographs, client details, outcomes and
            testimonials await approval.
          </div>
          <div className="filters" aria-label="Filter projects">
            {options.map((o) => (
              <button
                key={o}
                className={selected === o ? "active" : ""}
                aria-pressed={selected === o}
                onClick={() => navigate({ to: ".", search: (p) => ({ ...p, category: o }) })}
              >
                {o}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {projects
              .filter((p) => selected === "All spaces" || p.property === selected)
              .map((p) => (
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="project-card"
                  key={p.slug}
                >
                  <img
                    src={p.image}
                    alt={p.title + " illustrative concept"}
                    width="1024"
                    height="768"
                    loading="lazy"
                  />
                  <div>
                    <span className="technical-label">{p.property} / ILLUSTRATIVE CONCEPT</span>
                    <h3>
                      {p.title}
                      <ArrowUpRight size={23} />
                    </h3>
                    <p>{p.category}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
