import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { services, pageHead } from "../data/content";
import { PageHero, ServiceGrid, FinalCTA, Process, SectionHeading } from "../components/site";
export const Route = createFileRoute("/services/")({
  validateSearch: z.object({
    category: z.string().catch("All services").default("All services"),
  }),
  head: () =>
    pageHead(
      "Our Services",
      "Eight connected engineering and maintenance services for your home or business.",
    ),
  component: Services,
});
function Services() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const options = ["All services", "Comfort", "Essential systems", "Property care"];
  const selected = options.includes(category) ? category : "All services";
  return (
    <>
      <PageHero
        label="OUR SERVICES"
        title={
          <>
            Expertise for every
            <br />
            <em>part of your space.</em>
          </>
        }
        description="One professional approach. Eight essential services. Explore how EcoNex can help care for your home or business."
      />
      <section className="section">
        <div className="container">
          <div className="filters" aria-label="Filter services">
            {options.map((o) => (
              <button
                key={o}
                className={selected === o ? "active" : ""}
                aria-pressed={selected === o}
                onClick={() => navigate({ to: ".", search: (prev) => ({ ...prev, category: o }) })}
              >
                {o}
              </button>
            ))}
          </div>
          <ServiceGrid
            items={services.filter((s) => selected === "All services" || s.category === selected)}
          />
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <SectionHeading
            label="HOW WE WORK"
            title={
              <>
                A clear process.
                <br />
                <em>A considered solution.</em>
              </>
            }
          />
          <Process />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
