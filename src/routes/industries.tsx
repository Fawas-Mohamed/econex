import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  Home,
  Building2,
  Store,
  Hotel,
  Warehouse,
  Utensils,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";
import { images, industryServices, pageHead, services } from "../data/content";
import { PageHero, SectionHeading, FinalCTA } from "../components/site";
import { AnimatedIcon } from "../components/motion-blocks";
import { getIndustryNextIndex, shouldAutoCycle } from "../lib/industry";
import homesImage from "../assets/residential.webp";
import officesImage from "../assets/commercial.png";
import retailImage from "../assets/proj-retail.png";
import hospitalityImage from "../assets/cta-night.png";
import facilitiesImage from "../assets/hero-building.png";
import foodImage from "../assets/proj-kitchen.png";
export const Route = createFileRoute("/industries")({
  head: () =>
    pageHead(
      "Industries & Spaces",
      "Residential and commercial engineering and maintenance requirements across a range of property types.",
    ),
  component: Industries,
});
function Industries() {
  const spaces = [
    {
      title: "Homes & apartments",
      text: "Explore in-suite HVAC maintenance options for residential properties.",
      icon: Home,
      image: homesImage,
    },
    {
      title: "Offices & workplaces",
      text: "Discuss whether the preventive maintenance category fits your property requirements.",
      icon: Building2,
      image: officesImage,
    },
    {
      title: "Retail & commercial",
      text: "Discuss property HVAC requirements and confirm service availability.",
      icon: Store,
      image: retailImage,
    },
    {
      title: "Hospitality properties",
      text: "Discuss property HVAC requirements and confirm service availability.",
      icon: Hotel,
      image: hospitalityImage,
    },
    {
      title: "Facilities & warehouses",
      text: "Discuss property HVAC requirements and confirm service availability.",
      icon: Warehouse,
      image: facilitiesImage,
    },
    {
      title: "Food & beverage spaces",
      text: "Discuss property HVAC requirements and confirm service availability.",
      icon: Utensils,
      image: foodImage,
    },
  ];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!shouldAutoCycle(paused, window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      return;
    }
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % spaces.length),
      3500,
    );
    return () => window.clearInterval(timer);
  }, [paused, spaces.length]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = getIndustryNextIndex(index, event.key, spaces.length);
    if (next === index && !["Home", "End"].includes(event.key)) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const activeSpace = spaces[active]!;
  const ActiveIcon = activeSpace.icon;
  const linkedServices = industryServices[activeSpace.title as keyof typeof industryServices].map(
    (slug) => services.find((service) => service.slug === slug),
  );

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
        image={images.architecture}
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            label="BUILT AROUND YOUR SPACE"
            title="The right perspective for your property"
          />
          <div
            className="industry-layout"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null))
                setPaused(false);
            }}
          >
            <div className="industry-tabs" role="tablist" aria-label="Space types">
              {spaces.map((space, index) => {
                const Icon = space.icon;
                return (
                  <button
                    key={space.title}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    type="button"
                    role="tab"
                    id={`industry-tab-${index}`}
                    aria-controls={`industry-panel-${index}`}
                    aria-selected={active === index}
                    tabIndex={active === index ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                  >
                    <Icon size={21} aria-hidden="true" />
                    {space.title}
                  </button>
                );
              })}
            </div>
            <div
              className="industry-panel"
              style={
                {
                  "--industry-image": `url("${activeSpace.image}")`,
                } as CSSProperties
              }
              role="tabpanel"
              id={`industry-panel-${active}`}
              aria-labelledby={`industry-tab-${active}`}
            >
              <AnimatedIcon icon={ActiveIcon} animation="float" size={56} />
              <h2>{activeSpace.title}</h2>
              <p>{activeSpace.text}</p>
              <Link to="/request-quote" className="text-link">
                Discuss your requirements <ArrowUpRight size={17} />
              </Link>
              {linkedServices.some(Boolean) && (
                <div className="connected-service-chips">
                  <span>Related in-suite services</span>
                  {linkedServices.map(
                    (service) =>
                      service && (
                        <Link
                          key={service.slug}
                          to="/services/$slug"
                          params={{ slug: service.slug }}
                        >
                          {service.title}
                        </Link>
                      ),
                  )}
                </div>
              )}
            </div>
            <button
              type="button"
              className="industry-pause"
              aria-pressed={paused}
              onClick={() => setPaused((current) => !current)}
            >
              {paused ? <Play size={17} /> : <Pause size={17} />}
              {paused ? "Play" : "Pause"}
            </button>
          </div>
          <div className="industry-mobile-accordion">
            {spaces.map((space, index) => {
              const Icon = space.icon;
              return (
                <details key={space.title} open={active === index}>
                  <summary onClick={() => setActive(index)}>
                    <Icon size={21} />
                    {space.title}
                  </summary>
                  <p>{space.text}</p>
                  <Link to="/request-quote" className="text-link">
                    Discuss your requirements <ArrowUpRight size={17} />
                  </Link>
                </details>
              );
            })}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
