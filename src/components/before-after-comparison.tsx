import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeftRight, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import beforeImage from "../assets/unit-before.png";
import afterImage from "../assets/unit-after.png";

const maintenanceServices = [
  "HVAC maintenance",
  "Plumbing inspections",
  "Ventilation checks",
  "General building care",
];

export function BeforeAfterComparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerId = useRef<number | null>(null);
  const [position, setPosition] = useState(50);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  function updatePosition(clientX: number, element: HTMLDivElement) {
    const bounds = element.getBoundingClientRect();
    if (!bounds.width || !Number.isFinite(clientX)) return;
    const nextPosition = ((clientX - bounds.left) / bounds.width) * 100;
    setPosition(Math.min(100, Math.max(0, nextPosition)));
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerId.current = event.pointerId;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    updatePosition(event.clientX, event.currentTarget);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (pointerId.current !== event.pointerId) return;
    updatePosition(event.clientX, event.currentTarget);
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    if (pointerId.current !== event.pointerId) return;
    pointerId.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const step = event.shiftKey ? 10 : 2;
    if (
      event.key === "ArrowLeft" ||
      event.key === "ArrowRight" ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
    }
    if (event.key === "ArrowLeft") setPosition((current) => Math.max(0, current - step));
    if (event.key === "ArrowRight") setPosition((current) => Math.min(100, current + step));
    if (event.key === "Home") setPosition(0);
    if (event.key === "End") setPosition(100);
  }

  const roundedPosition = Math.round(position);

  return (
    <section
      ref={sectionRef}
      className={`before-after-section ${isVisible ? "is-visible" : ""}`}
      aria-labelledby="before-after-heading"
    >
      <div className="container before-after-layout">
        <div className="before-after-copy">
          <p className="before-after-eyebrow">Preventive maintenance</p>
          <h2 id="before-after-heading">Small checks prevent big breakdowns</h2>
          <p className="before-after-description">
            Regular care keeps systems efficient and catches faults early. Compare the condition of
            neglected equipment with professionally maintained systems.
          </p>
          <ul className="before-after-services">
            {maintenanceServices.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
          <Link to="/request-quote" className="button">
            Request maintenance quote <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="before-after-visual">
          <div
            className="before-after-viewport"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onLostPointerCapture={() => {
              pointerId.current = null;
            }}
          >
            <img
              className="before-after-image"
              src={beforeImage}
              alt="Air conditioning unit before maintenance, with dirt and debris around its base"
              width="1195"
              height="896"
              loading="lazy"
              draggable={false}
            />
            <div
              className="before-after-after-layer"
              style={{ clipPath: `inset(0 0 0 ${position}%)` }}
            >
              <img
                className="before-after-image"
                src={afterImage}
                alt="Air conditioning unit after maintenance, clean and clear of surrounding debris"
                width="1472"
                height="1104"
                loading="lazy"
                draggable={false}
              />
            </div>
            {position >= 25 && (
              <span className="before-after-label before-after-label--before">Before</span>
            )}
            {position <= 75 && (
              <span className="before-after-label before-after-label--after">After</span>
            )}
            <div
              className="before-after-divider"
              style={{ left: `${position}%` }}
              aria-hidden="true"
            />
            <button
              className="before-after-handle"
              type="button"
              role="slider"
              aria-label="Before and after comparison position"
              aria-orientation="horizontal"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={roundedPosition}
              aria-valuetext={`Before ${roundedPosition}%, after ${100 - roundedPosition}%`}
              onKeyDown={handleKeyDown}
              style={{ "--split": position + "%" } as CSSProperties}
            >
              <ArrowLeftRight size={22} strokeWidth={1.75} />
            </button>
          </div>
          <p className="before-after-hint">Drag the handle or use the arrow keys to compare</p>
        </div>
      </div>
    </section>
  );
}
