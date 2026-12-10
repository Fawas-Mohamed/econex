import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { ArrowUpRight } from "lucide-react";
import { images, projects, pageHead } from "../data/content";
import { PageHero, FinalCTA } from "../components/site";
import { FilterPill, TiltCard } from "../components/motion-blocks";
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
  const filtered = projects.filter(
    (project) => selected === "All spaces" || project.property === selected,
  );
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
        image={images.villa}
      />
      <section className="section">
        <div className="container">
          <div className="draft-notice">
            Illustrative concepts only. Official project photographs, client details, outcomes and
            testimonials await approval.
          </div>
          <FilterPill
            options={options}
            selected={selected}
            label="Filter projects"
            onSelect={(option) =>
              navigate({
                to: ".",
                search: (p) => ({ ...p, category: option }),
                resetScroll: false,
              })
            }
          />
          <div className="project-grid">
            {filtered.map((p) => (
              <TiltCard
                key={p.slug}
                as={Link}
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="project-card"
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
                  <span className="project-hover-copy">{p.scope[0]}</span>
                </div>
              </TiltCard>
            ))}
          </div>
          {!filtered.length && (
            <div className="empty-state">
              <h2>No illustrative concepts in this filter.</h2>
              <p>Try another property type to explore the available scenarios.</p>
            </div>
          )}
          <div className="imagine-project-strip">
            <div>
              <span>IMAGINE YOUR PROJECT</span>
              <h2>Start with your requirements.</h2>
            </div>
            <Link to="/request-quote" className="button">
              Prepare a quote request <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
