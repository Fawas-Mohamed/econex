import { Link, useRouterState, useHydrated } from "@tanstack/react-router";
import {
  Fragment,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type PointerEvent,
  type ReactElement,
} from "react";
import {
  ArrowUpRight,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  MapPin,
  Phone,
  ShieldCheck,
  Wrench,
  Building2,
} from "lucide-react";
import { images, services, serviceCategories, faqs, type Service } from "../data/content";
import { Reveal, RevealGroup, useCountUp, useReveal } from "./reveal";
import { TimelineRail, TiltCard } from "./motion-blocks";
import { buildBreadcrumbs } from "../lib/breadcrumbs";
import { clientConfig } from "../data/client-config";
import { BrandLogo } from "./brand-logo";
export function ThemeToggle() {
  const hydrated = useHydrated();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  return (
    <button
      className="icon-button"
      aria-label="Toggle color theme"
      onClick={() => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
        try {
          localStorage.setItem("econex-theme", next ? "dark" : "light");
        } catch {
          // Theme storage can be unavailable in privacy-restricted contexts.
        }
      }}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
      <span className="sr-only">{hydrated ? "Theme ready" : "Theme"}</span>
    </button>
  );
}
const nav = [
  { title: "Home", to: "/" },
  { title: "About Us", to: "/about" },
  { title: "Scope Estimator", to: "/scope-estimator" },
  { title: "Contact", to: "/contact" },
] as const;
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const servicesNavRef = useRef<HTMLDivElement>(null);
  const lastScrollRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [path]);
  useEffect(() => {
    if (!mega) return;

    const handlePointerDown = (event: globalThis.PointerEvent) => {
      if (!servicesNavRef.current?.contains(event.target as Node)) setMega(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMega(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mega]);
  useEffect(() => {
    const header = headerRef.current;
    const root = document.documentElement;
    const updateHeaderHeight = () => {
      const height = header?.getBoundingClientRect().height ?? 0;
      if (height > 0) root.style.setProperty("--header-h", `${height}px`);
    };
    const update = () => {
      const current = window.scrollY;
      const previous = lastScrollRef.current;
      const headerHasFocus = headerRef.current?.contains(document.activeElement) ?? false;

      setScrolled(current > 35);
      const pinned = root.classList.contains("is-explorer-pinned");
      setHidden(
        shouldHideHeader({
          current,
          previous,
          open,
          mega,
          headerHasFocus,
          isExplorerPinned: pinned,
        }),
      );
      lastScrollRef.current = current;
    };
    const schedule = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        update();
      });
    };
    const showForFocus = () => setHidden(false);

    updateHeaderHeight();
    lastScrollRef.current = window.scrollY;
    update();
    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(updateHeaderHeight);
    resizeObserver?.observe(header!);
    const classObserver = new MutationObserver(update);
    classObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", updateHeaderHeight);
    window.addEventListener("scroll", schedule, { passive: true });
    header?.addEventListener("focusin", showForFocus);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", updateHeaderHeight);
      header?.removeEventListener("focusin", showForFocus);
      resizeObserver?.disconnect();
      classObserver.disconnect();
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, [mega, open]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <header
        ref={headerRef}
        className={`site-header ${scrolled ? "scrolled" : ""} ${hidden ? "header-hidden" : ""} ${path === "/" ? "home-header" : ""}`}
      >
        <div className="nav-inner">
          <Link to="/" aria-label="EverBreeze Comfort home" className="logo-wrap">
            <BrandLogo background={path === "/" && !scrolled ? "dark" : "auto"} />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/" activeProps={{ className: "active" }} activeOptions={{ exact: true }}>
              Home
            </Link>
            <Link to="/about" activeProps={{ className: "active" }}>
              About Us
            </Link>
            <div className="services-nav" ref={servicesNavRef}>
              <button onClick={() => setMega(!mega)} aria-expanded={mega}>
                Services <ChevronDown size={12} />
              </button>
              {mega && (
                <div className="mega-menu">
                  <Link to="/services" className="mega-heading">
                    Explore all services <ArrowUpRight size={17} />
                  </Link>
                  <div className="mega-grid">
                    {serviceCategories.map((category) => {
                      const categoryServices = services.filter(
                        (service) => service.categorySlug === category.slug,
                      );
                      return (
                        <div className="mega-category" key={category.slug}>
                          <Link to="/services/$slug" params={{ slug: category.slug }}>
                            <category.icon size={21} />
                            <span>
                              <strong>{category.title}</strong>
                              <small>{category.short}</small>
                            </span>
                          </Link>
                          {categoryServices.slice(0, 4).map((service) => (
                            <Link
                              className="mega-service-link"
                              to="/services/$slug"
                              params={{ slug: service.slug }}
                              key={service.slug}
                            >
                              {service.title}
                            </Link>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <Link to="/scope-estimator" activeProps={{ className: "active" }}>
              Scope Estimator
            </Link>
            <Link to="/contact" activeProps={{ className: "active" }}>
              Contact
            </Link>
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
            <Link to="/projects" className="button small nav-projects">
              Projects <ArrowUpRight size={16} />
            </Link>
            <button
              className="icon-button mobile-toggle"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            {nav.slice(2).map((n) => (
              <Link key={n.to} to={n.to}>
                {n.title}
              </Link>
            ))}
            <Link to="/projects" className="button mobile-projects">
              Projects <ArrowUpRight size={18} />
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}

export function shouldHideHeader({
  current,
  previous,
  open,
  mega,
  headerHasFocus,
  isExplorerPinned,
}: {
  current: number;
  previous: number;
  open: boolean;
  mega: boolean;
  headerHasFocus: boolean;
  isExplorerPinned: boolean;
}) {
  if (isExplorerPinned || open || mega || headerHasFocus || current <= 400) return false;
  return current > previous;
}

function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const bar = barRef.current;
      if (!bar) return;
      const scrollHeight = document.documentElement.scrollHeight;
      const available = Math.max(0, scrollHeight - window.innerHeight);
      const progress = available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0;
      bar.style.transform = `scaleX(${progress})`;
      bar.style.opacity = progress > 0 ? "1" : "0";
    };
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [path]);

  return (
    <div
      ref={barRef}
      className="scroll-progress"
      aria-hidden="true"
      style={{ opacity: 0, transform: "scaleX(0)" }}
    />
  );
}
export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    if (typeof IntersectionObserver === "undefined") {
      footer.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setFooterVisible(visible);
        if (visible) footer.classList.add("is-visible");
      },
      { threshold: 0.08 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const editable = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
    const handleFocusIn = (event: FocusEvent) => setKeyboardOpen(editable(event.target));
    const handleFocusOut = () => setKeyboardOpen(false);

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <footer ref={footerRef} className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="EverBreeze Comfort home">
            <BrandLogo background="dark" />
          </Link>
          <h2>
            Beyond Maintenance.
            <br />
            Engineering Better Living.
          </h2>
          <p className="footer-description">
            Condominium HVAC maintenance, project and repair enquiries for residential properties.
          </p>
          <span className="location">
            <MapPin size={15} aria-hidden="true" /> Canada
          </span>
        </div>
        <div className="footer-column footer-explore">
          <h3>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/maintenance">Maintenance</Link>
          <Link to="/industries">Industries</Link>
          <Link to="/" hash="how-we-work">
            How We Work
          </Link>
          <Link to="/contact">Contact</Link>
          <Link to="/faq">FAQs</Link>
        </div>
        <div className="footer-column footer-services">
          <h3>Our Services</h3>
          {serviceCategories.map((category) => (
            <Link key={category.slug} to="/services/$slug" params={{ slug: category.slug }}>
              {category.title}
            </Link>
          ))}
        </div>
        <div className="footer-column footer-talk">
          <h3>Let’s Talk</h3>
          <a className="footer-contact-link" href={`tel:${clientConfig.contactPhone.e164}`}>
            <Phone size={15} aria-hidden="true" />
            <span>{clientConfig.contactPhone.display}</span>
          </a>
          <p className="footer-contact-link footer-address">
            <MapPin size={15} aria-hidden="true" />
            <span>Official business address awaiting confirmation</span>
          </p>
          {clientConfig.whatsappHref && (
            <a
              className="footer-contact-link"
              href={clientConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>WhatsApp EverBreeze Comfort</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          <Link to="/request-quote" className="footer-start">
            Start a Project <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="container footer-signature" aria-hidden="true">
        <span>EBC</span>
        <small>AIR SYSTEMS</small>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} EverBreeze Comfort. All rights reserved.</span>
        <nav aria-label="Footer legal links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <button type="button" onClick={scrollToTop}>
            Back to Top <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </nav>
      </div>
      {clientConfig.whatsappHref && (
        <a
          className={`footer-whatsapp${keyboardOpen || footerVisible ? " is-hidden" : ""}`}
          href={clientConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with EverBreeze Comfort on WhatsApp"
          title="Chat with EverBreeze Comfort"
          aria-hidden={keyboardOpen || footerVisible ? "true" : undefined}
          tabIndex={keyboardOpen || footerVisible ? -1 : undefined}
        >
          <WhatsAppIcon />
          <span className="footer-whatsapp-dot" aria-hidden="true" />
          <span className="sr-only">Chat with EverBreeze Comfort</span>
        </a>
      )}
    </footer>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 448 512" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M380.9 97.1C339 55.1 283.2 32 223.9 32 100.5 32 .1 132.4.1 255.8c0 39.3 10.3 77.7 29.9 111.5L0 480l115.4-30.3c32.8 17.9 69.8 27.3 108.3 27.3h.1c123.3 0 224-100.4 224-223.8 0-59.3-23.1-115.1-65.1-157.1zM223.9 438.7c-33.8 0-66.9-9.1-95.8-26.2l-6.9-4.1-68.5 18 18.3-66.8-4.5-7.2c-18.2-29.1-27.8-62.7-27.8-97.2 0-100.7 82-182.7 182.8-182.7 48.8 0 94.7 19 129.2 53.6 34.5 34.5 53.5 80.4 53.4 129.2 0 100.8-82.1 182.8-182.7 182.8zm100.3-136.9c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.5-14.3 18-17.5 21.7-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29-75.5-65.7-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9s-19.4 19-19.4 46.3 19.9 53.6 22.7 57.3c2.8 3.7 39.1 59.7 94.7 83.7 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.4-2.4-5.1-3.8-10.6-6.5z"
      />
    </svg>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}
export function SectionHeading({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <RevealGroup>
          <Reveal variant="up" rootMargin="0px 0px 15% 0px">
            <Eyebrow>{label}</Eyebrow>
          </Reveal>
          <Reveal as="h2" variant="up" rootMargin="0px 0px 15% 0px">
            {title}
          </Reveal>
          {description && (
            <Reveal as="p" variant="up" rootMargin="0px 0px 15% 0px">
              {description}
            </Reveal>
          )}
        </RevealGroup>
      </div>
      {children}
    </div>
  );
}
export function ServiceCard({
  service: s,
  index = 0,
  style,
}: {
  service: Service;
  index?: number;
  style?: CSSProperties;
}) {
  return (
    <Reveal
      id={`service-${s.slug}`}
      as="div"
      variant="up"
      className={`service-card-reveal service-card-reveal-${index}`}
      style={style}
    >
      <TiltCard
        as={Link}
        className={`service-card service-card-${index}`}
        to="/services/$slug"
        params={{ slug: s.slug }}
      >
        <div className="service-image">
          <img
            src={s.image}
            alt={s.title + " service illustration"}
            loading="lazy"
            width="800"
            height="600"
          />
          <span className="service-number">{s.number}</span>
          <span className="service-icon">
            <s.icon size={23} />
          </span>
        </div>
        <div className="service-card-text">
          <div>
            <h3>{s.title}</h3>
            <p>{s.short}</p>
          </div>
          <span className="arrow-circle">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </TiltCard>
    </Reveal>
  );
}
export function ServiceGrid({ items = services }: { items?: Service[] }) {
  return (
    <div className="service-grid">
      <RevealGroup>
        {items.map((s, i) => (
          <ServiceCard service={s} index={i} key={s.slug} />
        ))}
      </RevealGroup>
    </div>
  );
}
export function FinalCTA() {
  const rowRef = useRef<HTMLDivElement>(null);
  const handleMagneticMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = rowRef.current?.getBoundingClientRect();
    if (!rect) return;
    rowRef.current?.querySelectorAll<HTMLElement>(".button").forEach((button) => {
      const buttonRect = button.getBoundingClientRect();
      const x = event.clientX - (buttonRect.left + buttonRect.width / 2);
      const y = event.clientY - (buttonRect.top + buttonRect.height / 2);
      const distance = Math.hypot(x, y);
      if (distance < 90) {
        button.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
      }
    });
  };
  const resetMagnetic = () => {
    rowRef.current?.querySelectorAll<HTMLElement>(".button").forEach((button) => {
      button.style.transform = "";
    });
  };
  return (
    <section className="final-cta">
      <img
        className="final-cta-image"
        src={images.architecture}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width="1792"
        height="1008"
      />
      <div className="container">
        <Eyebrow>YOUR SPACE DESERVES BETTER</Eyebrow>
        <h2>
          Let’s keep everything
          <br />
          working <em>better.</em>
        </h2>
        <p>
          From everyday maintenance to professional engineering solutions.
          <br className="desktop-break" /> Let’s find the right way forward for your space.
        </p>
        <div
          ref={rowRef}
          className="button-row"
          onPointerMove={handleMagneticMove}
          onPointerLeave={resetMagnetic}
        >
          <Link to="/book-service" className="button">
            Book a Service <ArrowUpRight size={18} />
          </Link>
          <Link to="/request-quote" className="button outline">
            Request a Quote <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="cta-orbit" aria-hidden="true" />
      </div>
    </section>
  );
}
export function PageHero({
  label,
  title,
  description,
  image,
  actions,
  stats,
  scrollCue = true,
  heroBadge,
  watermark,
}: {
  label: string;
  title: ReactNode;
  description: string;
  image?: string;
  actions?: ReactNode;
  stats?: ReactNode;
  scrollCue?: boolean;
  heroBadge?: ReactNode;
  watermark?: ReactNode;
}) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const breadcrumbs = buildBreadcrumbs(path);
  const heroRef = useRef<HTMLElement>(null);
  const mobileImagePosition =
    path === "/about" || path === "/industries"
      ? "58% 48%"
      : path === "/projects" || path.startsWith("/projects/")
        ? "55% 50%"
        : path === "/contact" || path === "/request-quote"
          ? "62% 50%"
          : "50% 50%";

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    heroRef.current?.style.setProperty(
      "--hero-x",
      `${((event.clientX - rect.left) / rect.width) * 12 - 6}px`,
    );
    heroRef.current?.style.setProperty(
      "--hero-y",
      `${((event.clientY - rect.top) / rect.height) * 12 - 6}px`,
    );
  };

  return (
    <section
      ref={heroRef}
      className={`page-hero ${image ? "with-image" : ""}`}
      onPointerMove={handlePointerMove}
      style={{ "--page-hero-mobile-position": mobileImagePosition } as CSSProperties}
    >
      {image && (
        <img
          className="page-hero-image"
          src={image}
          alt=""
          width="1792"
          height="1008"
          fetchPriority="high"
          decoding="async"
        />
      )}
      {watermark && <span className="page-hero-watermark">{watermark}</span>}
      <div className="container">
        <Eyebrow>{label}</Eyebrow>
        <h1>
          <HeroTitle>{title}</HeroTitle>
        </h1>
        <p className="page-hero-description">{description}</p>
        {actions && <div className="page-hero-actions">{actions}</div>}
        {stats && <div className="page-hero-stats">{stats}</div>}
        {heroBadge && <div className="page-hero-badge">{heroBadge}</div>}
        <div className="page-hero-breadcrumb" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, index) => (
            <span className="page-hero-breadcrumb-item" key={`${crumb.label}-${index}`}>
              {index > 0 && (
                <span className="breadcrumb-separator" aria-hidden="true">
                  /
                </span>
              )}
              {crumb.href ? (
                <Link to={crumb.href}>{crumb.label}</Link>
              ) : (
                <span className="breadcrumb-current" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
      {scrollCue && (
        <button
          type="button"
          className="page-hero-scroll-cue"
          aria-label="Scroll to content"
          onClick={() => {
            const hero = heroRef.current;
            const heroBottom = hero
              ? hero.getBoundingClientRect().top + window.scrollY + hero.offsetHeight
              : window.scrollY + window.innerHeight;
            window.scrollTo({
              top: heroBottom,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            });
          }}
        />
      )}
    </section>
  );
}

function HeroTitle({ children }: { children: ReactNode }) {
  let wordIndex = 0;
  const reveal = (node: ReactNode): ReactNode => {
    if (typeof node === "string") {
      return node
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => {
          const index = wordIndex++;
          return (
            <span className="hero-word" key={`${word}-${index}`}>
              <span style={{ "--word-index": index } as CSSProperties}>{word}</span>
            </span>
          );
        });
    }
    if (Array.isArray(node)) {
      return node.map((child, index) => {
        const revealed = reveal(child);
        const key = `hero-title-${index}`;
        if (Array.isArray(revealed)) return <Fragment key={key}>{revealed}</Fragment>;
        if (isValidElement(revealed)) return cloneElement(revealed, { key: revealed.key ?? key });
        return revealed;
      });
    }
    if (isValidElement(node)) {
      const element = node as ReactElement<{ children?: ReactNode }>;
      return cloneElement(element, undefined, reveal(element.props.children));
    }
    return node;
  };
  return <>{reveal(children)}</>;
}
function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === query.toLowerCase() ? <mark key={index}>{part}</mark> : part,
      )}
    </>
  );
}

export function FAQList({ items = faqs, query = "" }: { items?: typeof faqs; query?: string }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="faq-list">
      {items.map((f) => (
        <details
          key={f.q}
          open={open === f.q}
          onToggle={(event) => {
            if (event.currentTarget.open) setOpen(f.q);
          }}
        >
          <summary
            onClick={(event) => {
              event.preventDefault();
              setOpen((current) => (current === f.q ? null : f.q));
            }}
          >
            <span>
              <Highlight text={f.q} query={query} />
              <small className="faq-category">{f.category}</small>
            </span>
            <span>+</span>
          </summary>
          <div className="faq-answer">
            <p>
              <Highlight text={f.a} query={query} />
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
export function Process() {
  return (
    <TimelineRail
      items={[
        { title: "Understand", text: "We listen to your needs and understand your space." },
        { title: "Inspect", text: "We review the system and identify the work required." },
        { title: "Plan", text: "We consider an appropriate solution for your requirements." },
        { title: "Execute", text: "We carry out the agreed work with care and attention." },
        { title: "Quality check", text: "We review the work and communicate the result." },
        { title: "Ongoing care", text: "We help you consider the next steps for your systems." },
      ]}
    />
  );
}
export function TrustBar() {
  const [countStarted, setCountStarted] = useState(false);
  const trustRef = useReveal<HTMLElement>({ onReveal: () => setCountStarted(true) });
  const count = useCountUp(services.length, { start: countStarted });

  useEffect(() => {
    const section = trustRef.current;
    if (!section) return;

    if (typeof IntersectionObserver === "undefined") {
      section.classList.add("is-inview");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        section.classList.toggle("is-inview", entry?.isIntersecting ?? false);
      },
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [trustRef]);

  return (
    <section ref={trustRef} className="trust-bar">
      <div className="container">
        <div className="trust-grid">
          <RevealGroup>
            {[
              [ShieldCheck, "Professional expertise", "A considered approach", false, "shield"],
              [Wrench, "Condominium HVAC care", "available service options", true, "wrench"],
              [
                Building2,
                "Residential & commercial",
                "Solutions for your space",
                false,
                "building",
              ],
              [MapPin, "Canada business", "Locally focused expertise", false, "pin"],
            ].map(([Icon, title, sub, isCount, iconKind]) => {
              const I = Icon as typeof ShieldCheck;
              return (
                <Reveal
                  as="div"
                  variant="up"
                  className="trust-item"
                  tabIndex={0}
                  key={String(title)}
                >
                  <span className={`trust-icon-chip trust-icon-${iconKind}`}>
                    <I className="trust-icon" size={25} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>
                      {title === "Residential & commercial" ? (
                        <>Residential&nbsp;&amp; commercial</>
                      ) : (
                        String(title)
                      )}
                    </strong>
                    <small>
                      {isCount ? (
                        <>
                          <span
                            className="trust-count"
                            aria-label={`${services.length} connected services`}
                          >
                            <span aria-hidden="true">{count}</span>
                          </span>{" "}
                          {String(sub)}
                        </>
                      ) : (
                        String(sub)
                      )}
                    </small>
                  </span>
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
