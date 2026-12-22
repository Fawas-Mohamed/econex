import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, Pause, Play } from "lucide-react";
import { whyPoints } from "../data/content";
import { Reveal } from "./reveal";

type AccentStyle = CSSProperties & { "--why-accent": string };

export function WhyShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [pointerPaused, setPointerPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [visibilityPaused, setVisibilityPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const update = () => setVisibilityPaused(document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.25 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setPaused(
      userPaused || pointerPaused || focusPaused || visibilityPaused || !inView || reducedMotion,
    );
  }, [focusPaused, inView, pointerPaused, reducedMotion, userPaused, visibilityPaused]);

  const advance = () => {
    if (paused || reducedMotion) return;
    setActive((current) => (current + 1) % whyPoints.length);
  };

  const goTo = (index: number) => {
    setActive((index + whyPoints.length) % whyPoints.length);
  };

  const handleRowKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % whyPoints.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + whyPoints.length) % whyPoints.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = whyPoints.length - 1;
    }
    if (nextIndex === undefined) return;

    event.preventDefault();
    rowRefs.current[nextIndex]?.focus();
  };

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") setPointerPaused(true);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") setPointerPaused(false);
  };

  const handleTouchStart = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return;
    touchStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleTouchEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch" || !touchStart.current) return;
    const dx = event.clientX - touchStart.current.x;
    const dy = event.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return;
    goTo(active + (dx < 0 ? 1 : -1));
  };

  const activePoint = whyPoints[active]!;

  return (
    <Reveal as="div" variant="up" className="why-showcase-reveal">
      <div
        ref={rootRef}
        className="why-showcase"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocusCapture={() => setFocusPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setFocusPaused(false);
          }
        }}
      >
        <div className="why-showcase-copy">
          <div className="eyebrow">
            <span />
            WHY EBC
          </div>
          <h2>
            A connected view of your property.
            <br />
            <em>Start with understanding.</em>
          </h2>
          <p className="section-intro">
            Explore EverBreeze Comfort’s HVAC and building service offering, with an approach that
            starts by understanding the property and the work required.
          </p>
          <Link to="/services" className="text-link">
            Explore services <ArrowUpRight size={18} />
          </Link>
        </div>

        <div
          className="why-showcase-visual"
          aria-live={paused ? "polite" : "off"}
          aria-label="Why EverBreeze Comfort showcase"
        >
          <span className="sr-only" role="status">
            Slide {active + 1} of {whyPoints.length}: {activePoint.title}
          </span>
          <div
            className="why-card-stack"
            onPointerDown={handleTouchStart}
            onPointerUp={handleTouchEnd}
            onPointerCancel={() => {
              touchStart.current = null;
            }}
          >
            {whyPoints.map((point, index) => {
              const position = (index - active + whyPoints.length) % whyPoints.length;
              const isFront = position === 0;
              const style = { "--why-accent": point.accent } as AccentStyle;
              return (
                <article
                  key={point.id}
                  className="why-card"
                  data-pos={position}
                  aria-hidden={!isFront}
                  aria-label={isFront ? point.title : undefined}
                  style={style}
                  onClick={() => {
                    if (!isFront) goTo(index);
                  }}
                >
                  <img
                    src={point.image}
                    alt={isFront ? point.title : ""}
                    loading={index < 2 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    decoding="async"
                    width="1200"
                    height="1080"
                  />
                  <div className="why-card-shade" aria-hidden="true" />
                  <div className="why-card-content">
                    <span className="why-card-label">
                      <Compass size={15} aria-hidden="true" />
                      WHY EBC / {point.number}
                    </span>
                    <h3>{point.title}</h3>
                  </div>
                </article>
              );
            })}
            <div className="why-badge" aria-hidden="true">
              <svg viewBox="0 0 110 110">
                <defs>
                  <path
                    id="why-showcase-ring"
                    d="M55,55 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                  />
                </defs>
                <text>
                  <textPath href="#why-showcase-ring" startOffset="2%">
                    EBC · ENGINEERING BETTER LIVING ·
                  </textPath>
                </text>
              </svg>
              <Compass size={26} />
            </div>
          </div>

          <div className="why-showcase-controls">
            <div className="why-dots" aria-label="Choose a slide">
              {whyPoints.map((point, index) => (
                <button
                  key={point.id}
                  type="button"
                  className="why-dot"
                  data-active={active === index}
                  aria-label={`Show slide ${index + 1}: ${point.title}`}
                  aria-current={active === index ? "true" : undefined}
                  style={{ "--why-accent": point.accent } as AccentStyle}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
            <button
              type="button"
              className="why-pause-button"
              aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
              aria-pressed={userPaused}
              onClick={() => setUserPaused((current) => !current)}
            >
              {userPaused ? <Play size={17} /> : <Pause size={17} />}
            </button>
          </div>
        </div>

        <div className="why-showcase-list" aria-label="Why EverBreeze Comfort points">
          {whyPoints.map((point, index) => {
            const isActive = active === index;
            const style = { "--why-accent": point.accent } as AccentStyle;
            return (
              <button
                key={point.id}
                ref={(element) => {
                  rowRefs.current[index] = element;
                }}
                type="button"
                className="why-showcase-row"
                data-active={isActive}
                aria-current={isActive ? "true" : undefined}
                style={style}
                onFocus={() => goTo(index)}
                onClick={() => goTo(index)}
                onKeyDown={(event) => handleRowKeyDown(event, index)}
              >
                <span className="why-row-number">{point.number}</span>
                <span className="why-row-main">
                  <span className="why-row-title">{point.title}</span>
                  <span className="why-row-description-wrap">
                    <span className="why-row-description">{point.description}</span>
                  </span>
                  {isActive && (
                    <span className="why-row-progress-track" aria-hidden="true">
                      <span
                        key={active}
                        data-testid="why-progress"
                        className="why-row-progress"
                        style={{ animationPlayState: paused ? "paused" : "running" }}
                        onAnimationEnd={advance}
                      />
                    </span>
                  )}
                </span>
                <ArrowUpRight className="why-row-arrow" size={20} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}
