import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useEffect, useState } from "react";
import { images, services, pageHead } from "../data/content";
import { PageHero, ServiceGrid, FinalCTA, Process, SectionHeading } from "../components/site";
import { FilterPill, Marquee } from "../components/motion-blocks";
import { ServiceShowcase } from "../components/service-showcase";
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
  const [layout, setLayout] = useState<"grid" | "gallery">("grid");
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const options = ["All services", "Comfort", "Essential systems", "Property care"];
  const selected = options.includes(category) ? category : "All services";
  const filtered = services.filter(
    (service) => selected === "All services" || service.category === selected,
  );
  const problems = [...new Set(services.flatMap((service) => service.problems))].slice(0, 3);

  useEffect(() => {
    const narrowScreen = window.matchMedia("(max-width: 699px)");
    const syncLayout = () => {
      if (narrowScreen.matches) setLayout("grid");
    };
    syncLayout();
    narrowScreen.addEventListener("change", syncLayout);
    return () => narrowScreen.removeEventListener("change", syncLayout);
  }, []);

  const highlightProblem = (problem: string) => {
    const service = services.find((item) => item.problems.includes(problem));
    if (!service) return;
    const card = document.getElementById(`service-${service.slug}`);
    card?.scrollIntoView({ behavior: "smooth", block: "center" });
    card?.classList.add("is-highlighted");
    window.setTimeout(() => card?.classList.remove("is-highlighted"), 1400);
  };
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
        image={images.architecture}
      />
      <Marquee items={services.map((service) => service.title)} />
      <section className="section service-filter-section">
        <div className="container">
          <div className="service-toolbar">
            <FilterPill
              options={options}
              selected={selected}
              label="Filter services"
              onSelect={(option) =>
                navigate({
                  to: ".",
                  search: (prev) => ({ ...prev, category: option }),
                  resetScroll: false,
                })
              }
            />
            <FilterPill
              options={["Grid", "Expanding gallery"]}
              selected={layout === "grid" ? "Grid" : "Expanding gallery"}
              label="Choose service layout"
              variant="layout"
              onSelect={(option) => setLayout(option === "Grid" ? "grid" : "gallery")}
            />
          </div>
          {layout === "grid" ? <ServiceGrid items={filtered} /> : <ServiceShowcase />}
          <div className="problem-helper">
            <div>
              <span className="eyebrow">FIND YOUR SERVICE</span>
              <h2>What are you noticing?</h2>
            </div>
            <div>
              {problems.map((problem) => (
                <button type="button" key={problem} onClick={() => highlightProblem(problem)}>
                  {problem}
                </button>
              ))}
            </div>
          </div>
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
