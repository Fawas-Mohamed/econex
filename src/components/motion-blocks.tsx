import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import type { LucideIcon } from "lucide-react";
import { useCountUp } from "./reveal";

type MotionBlockProps = {
  children: ReactNode;
  className?: string;
  [key: string]: unknown;
};

export function StickySectionNav({
  items,
  label = "On this page",
}: {
  items: Array<{ id: string; label: string }>;
  label?: string;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;

    const update = () => {
      const threshold = window.innerHeight * 0.32;
      let current = sections[0]?.id ?? "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) current = section.id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  useEffect(() => {
    const button = navRef.current?.querySelector<HTMLButtonElement>(`[data-section="${active}"]`);
    if (!button) return;
    setIndicator({ left: button.offsetLeft, width: button.offsetWidth });
  }, [active]);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <nav ref={navRef} className="sticky-section-nav" aria-label={label}>
      <div className="sticky-section-nav-inner">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            data-section={item.id}
            aria-current={active === item.id ? "location" : undefined}
            onClick={() => goTo(item.id)}
          >
            {item.label}
          </button>
        ))}
        <span
          className="sticky-section-nav-indicator"
          style={{ left: indicator.left, width: indicator.width }}
          aria-hidden="true"
        />
      </div>
    </nav>
  );
}

export function TiltCard({
  children,
  className = "",
  as: Component = "div",
  ...props
}: MotionBlockProps & { as?: React.ElementType }) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef<number | null>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      element.style.setProperty("--tilt-x", `${(0.5 - y) * 16}deg`);
      element.style.setProperty("--tilt-y", `${(x - 0.5) * 16}deg`);
      element.style.setProperty("--glare-x", `${x * 100}%`);
      element.style.setProperty("--glare-y", `${y * 100}%`);
    });
  };

  const reset = () => {
    const element = ref.current;
    if (!element) return;
    element.style.setProperty("--tilt-x", "0deg");
    element.style.setProperty("--tilt-y", "0deg");
  };

  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    [],
  );

  return (
    <Component
      ref={ref}
      className={`tilt-card ${className}`}
      {...props}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
    >
      {children}
      <span className="tilt-card-glare" aria-hidden="true" />
    </Component>
  );
}

export function CountUp({
  target,
  duration = 1400,
  prefix = "",
  suffix = "",
}: {
  target: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [start, setStart] = useState(false);
  const value = useCountUp(target, { duration, start });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setStart(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export function Marquee({ items }: { items: ReactNode[] }) {
  const repeated = [...items, ...items];
  return (
    <div className="marquee" role="marquee" aria-label="Service names">
      <div className="marquee-track">
        {repeated.map((item, index) => (
          <span key={index} aria-hidden={index >= items.length}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SpotlightCard({ children, className = "" }: MotionBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    ref.current?.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
    ref.current?.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
  };
  return (
    <div ref={ref} className={`spotlight-card ${className}`} onPointerMove={handlePointerMove}>
      {children}
    </div>
  );
}

export function TimelineRail({ items }: { items: Array<{ title: string; text: string }> }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;
    const update = () => {
      const rect = element.getBoundingClientRect();
      const distance = window.innerHeight * 0.72 - rect.top;
      setProgress(Math.max(0, Math.min(1, distance / rect.height)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={rootRef} className="timeline-rail">
      <span className="timeline-rail-line" aria-hidden="true">
        <span style={{ "--timeline-progress": progress } as CSSProperties} />
      </span>
      {items.map((item, index) => (
        <article key={item.title} className="timeline-rail-item">
          <span className="timeline-rail-node">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function AnimatedIcon({
  icon: Icon,
  animation = "float",
  size = 24,
}: {
  icon: LucideIcon;
  animation?: "float" | "pulse" | "wiggle" | "spin-slow";
  size?: number;
}) {
  return (
    <span className={`animated-icon animated-icon-${animation}`} aria-hidden="true">
      <Icon size={size} />
    </span>
  );
}

export function FilterPill({
  options,
  selected,
  onSelect,
  label,
  variant = "filter",
}: {
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
  label: string;
  variant?: "filter" | "layout";
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  useEffect(() => {
    const root = rootRef.current;
    const button = root?.querySelector<HTMLButtonElement>(`[data-filter="${selected}"]`);
    if (!root || !button) return;

    let frame = 0;
    const measure = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setIndicator({
          x: button.offsetLeft,
          y: button.offsetTop,
          width: button.offsetWidth,
          height: button.offsetHeight,
          ready: true,
        });
      });
    };
    measure();
    const maxScroll = root.scrollWidth - root.clientWidth;
    if (maxScroll > 0) {
      const target = button.offsetLeft - (root.clientWidth - button.offsetWidth) / 2;
      root.scrollLeft = Math.max(0, Math.min(target, maxScroll));
    }

    window.addEventListener("resize", measure);
    const resizeObserver =
      typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(measure);
    resizeObserver?.observe(root);
    const fontsReady = document.fonts?.ready;
    fontsReady?.then(measure);

    return () => {
      window.removeEventListener("resize", measure);
      resizeObserver?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [selected]);

  return (
    <div
      ref={rootRef}
      className={`filters filter-pills${variant === "layout" ? " layout-toggle" : ""}`}
      role="group"
      aria-label={label}
    >
      <span
        className="filter-pill-indicator"
        style={{
          transform: `translate(${indicator.x}px, ${indicator.y}px)`,
          width: indicator.width,
          height: indicator.height,
          opacity: indicator.ready ? 1 : 0,
        }}
        aria-hidden="true"
      />
      {options.map((option) => (
        <button
          key={option}
          type="button"
          data-filter={option}
          aria-pressed={selected === option}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
