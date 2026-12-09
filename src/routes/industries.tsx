import { createFileRoute, Link } from "@tanstack/react-router";
import { Home, Building2, Store, Hotel, Warehouse, Utensils, ArrowUpRight } from "lucide-react";
import { pageHead } from "../data/content";
import { PageHero, SectionHeading, FinalCTA } from "../components/site";
export const Route = createFileRoute("/industries")({
  head: () =>
    pageHead(
      "Industries & Spaces",
      "Residential and commercial engineering and maintenance requirements across a range of property types.",
    ),
  component: Industries,
});
function Industries() {
  return (
    <>
      <PageHero
        label="INDUSTRIES & SPACES"
        title={
          <>
            Different spaces.
            <br />
            <em>Connected care.</em>
          </>
        }
        description="Every building has its own requirements. Explore how engineering and maintenance services can support different residential and commercial environments."
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            label="BUILT AROUND YOUR SPACE"
            title="The right perspective for your property"
          />
          <div className="cards-three">
            {[
              [
                Home,
                "Homes & apartments",
                "Everyday comfort, reliable water systems and considered electrical maintenance.",
              ],
              [
                Building2,
                "Offices & workplaces",
                "Cooling, ventilation and essential building systems for productive environments.",
              ],
              [
                Store,
                "Retail & commercial",
                "Property care that considers customer-facing spaces and business needs.",
              ],
              [
                Hotel,
                "Hospitality properties",
                "Maintenance requirements for guest comfort and everyday operations.",
              ],
              [
                Warehouse,
                "Facilities & warehouses",
                "Coordinated inspections and equipment maintenance for working facilities.",
              ],
              [
                Utensils,
                "Food & beverage spaces",
                "Refrigeration, airflow and essential system requirements in food service environments.",
              ],
            ].map(([Icon, title, text]) => {
              const I = Icon as typeof Home;
              return (
                <div className="info-card" key={String(title)}>
                  <I size={32} />
                  <h3>{String(title)}</h3>
                  <p>{String(text)}</p>
                  <Link to="/request-quote" className="text-link">
                    Discuss your requirements <ArrowUpRight size={17} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
