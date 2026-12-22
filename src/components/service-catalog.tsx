import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { serviceCategories, services, type ServiceCategory } from "../data/content";
import { PageHero, SectionHeading, ServiceGrid, FinalCTA } from "./site";

export function ServiceCatalog() {
  return (
    <>
      <PageHero
        label="SERVICES"
        title={
          <>
            Condominium HVAC care.
            <br />
            <em>Clearly organised.</em>
          </>
        }
        description="Explore four service categories covering in-suite maintenance, planned property care, HVAC projects and repairs."
      />
      <section className="section services-section">
        <div className="container">
          <div className="cards-four">
            {serviceCategories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading label="INDIVIDUAL SERVICES" title="Find the service you need" />
          <ServiceGrid items={services} />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}

export function CategoryCard({ category }: { category: ServiceCategory }) {
  const Icon = category.icon;
  return (
    <Link
      to="/services/$slug"
      params={{ slug: category.slug }}
      className="info-card service-category-card"
    >
      <Icon size={30} aria-hidden="true" />
      <h2>{category.title}</h2>
      <p>{category.description}</p>
      <span className="text-link">
        Explore category <ArrowUpRight size={17} />
      </span>
    </Link>
  );
}

export function CategoryLanding({ category }: { category: ServiceCategory }) {
  const categoryServices = services.filter((service) => service.categorySlug === category.slug);
  return (
    <>
      <PageHero
        label="SERVICE CATEGORY"
        title={category.title}
        description={category.description}
        image={category.image}
      />
      <section className="section services-section">
        <div className="container">
          <p className="section-intro">{category.short}</p>
          {category.slug === "preventive-maintenance" && (
            <div className="content-two preventive-category-content">
              <div>
                <h2>Plan around the property</h2>
                <p>
                  Preventive maintenance begins with understanding the equipment, access
                  requirements and priorities of the building. A specific program and schedule
                  should be agreed with EverBreeze Comfort for each property.
                </p>
              </div>
              <div>
                <h2>Useful for property teams</h2>
                <p>
                  A defined plan can help property managers and building operators organise
                  enquiries, track observed conditions and discuss priorities with residents and
                  service providers.
                </p>
                <p>
                  Which additional services belong in this category is awaiting client confirmation.
                  No unapproved offering is listed here.
                </p>
                <p>
                  Canada is the confirmed operating country; the specific provinces and
                  municipalities served still need confirmation.
                </p>
              </div>
            </div>
          )}
          {categoryServices.length ? (
            <ServiceGrid items={categoryServices} />
          ) : (
            <div className="draft-notice">
              No additional approved services are currently classified here. Contact EverBreeze
              Comfort to discuss your property’s requirements and confirm service availability.
            </div>
          )}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
