import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { services as serviceOffers, serviceCategories } from "../data/content";
import { Reveal } from "./reveal";

export function ServiceShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      if (hoverTimer.current !== undefined) window.clearTimeout(hoverTimer.current);
    },
    [],
  );

  const cancelHover = () => {
    if (hoverTimer.current === undefined) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = undefined;
  };

  const handlePointerEnter = (event: PointerEvent<HTMLElement>, index: number) => {
    if (event.pointerType !== "mouse") return;
    cancelHover();
    hoverTimer.current = window.setTimeout(() => {
      setActiveIndex(index);
      hoverTimer.current = undefined;
    }, 80);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % serviceCategories.length;
    if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + serviceCategories.length) % serviceCategories.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = serviceCategories.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    buttonRefs.current[nextIndex]?.focus();
  };

  return (
    <Reveal as="div" variant="up" className="service-showcase-reveal">
      <div className="service-showcase-row" role="group" aria-label="Our services">
        {serviceCategories.map((service, index) => {
          const active = activeIndex === index;
          const contentId = `service-showcase-content-${service.slug}`;
          const Icon = service.icon;
          const offerings = serviceOffers.filter((offer) => offer.categorySlug === service.slug);
          return (
            <article
              key={service.slug}
              className="service-showcase-panel"
              data-active={active}
              aria-label={service.title}
              onPointerEnter={(event) => handlePointerEnter(event, index)}
              onPointerLeave={cancelHover}
            >
              <img
                className="service-showcase-image"
                src={service.image}
                alt=""
                aria-hidden="true"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                decoding="async"
                width="1472"
                height="1104"
                sizes="(max-width: 900px) 100vw, 560px"
              />
              <div className="service-showcase-shade" aria-hidden="true" />
              <button
                ref={(element) => {
                  buttonRefs.current[index] = element;
                }}
                type="button"
                className="service-showcase-trigger"
                aria-label={service.title}
                aria-expanded={active}
                aria-controls={contentId}
                tabIndex={active ? -1 : 0}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className="service-showcase-collapsed">
                  <span className="service-showcase-number">{service.number}</span>
                  <span className="service-showcase-collapsed-title">{service.title}</span>
                  <span className="service-showcase-plus" aria-hidden="true">
                    <Plus size={18} />
                  </span>
                </span>
              </button>
              <div
                id={contentId}
                className="service-showcase-content"
                hidden={!active}
                aria-hidden={!active}
              >
                <div className="service-showcase-category">{service.category}</div>
                <span className="service-showcase-watermark" aria-hidden="true">
                  {service.number}
                </span>
                <div className="service-showcase-label">
                  <span className="service-showcase-icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span>{service.category}</span>
                </div>
                <h3>{service.title}</h3>
                <p className="service-showcase-description">{service.description}</p>
                <ul className="service-showcase-features">
                  {offerings.slice(0, 4).map((offer) => (
                    <li key={offer.slug}>
                      <Check size={15} aria-hidden="true" />
                      <span>{offer.title}</span>
                    </li>
                  ))}
                </ul>
                <div className="service-showcase-actions">
                  <Link to="/services/$slug" params={{ slug: service.slug }} className="button">
                    View category <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                  <Link to="/services" className="button outline">
                    Browse services <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Reveal>
  );
}
