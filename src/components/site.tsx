import { Link, useRouterState, useHydrated } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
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
import { images, services, faqs, type Service } from "../data/content";
function BrandMark() {
  const [failed, setFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) {
    return (
      <span className="brand-wordmark">
        <img src="/favicon.png" alt="" width="36" height="36" />
        <span>
          <strong>EcoNex</strong>
          <small>Air Systems</small>
        </span>
      </span>
    );
  }
  return (
    <img
      ref={imageRef}
      src={images.logo}
      alt="EcoNex Air Systems"
      width="190"
      height="66"
      onError={() => setFailed(true)}
    />
  );
}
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
        } catch {}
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
  { title: "Projects", to: "/projects" },
  { title: "Maintenance", to: "/maintenance" },
  { title: "Industries", to: "/industries" },
  { title: "Contact", to: "/contact" },
] as const;
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [path]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 35);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className={`site-header ${scrolled ? "scrolled" : ""} ${path === "/" ? "home-header" : ""}`}
      >
        <div className="nav-inner">
          <Link to="/" aria-label="EcoNex Air Systems home" className="logo-wrap">
            <BrandMark />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/" activeProps={{ className: "active" }} activeOptions={{ exact: true }}>
              Home
            </Link>
            <div className="services-nav">
              <button onClick={() => setMega(!mega)} aria-expanded={mega}>
                Services <ChevronDown size={12} />
              </button>
              {mega && (
                <div className="mega-menu">
                  <Link to="/services" className="mega-heading">
                    Explore all services <ArrowUpRight size={17} />
                  </Link>
                  <div className="mega-grid">
                    {services.map((s) => (
                      <Link to="/services/$slug" params={{ slug: s.slug }} key={s.slug}>
                        <s.icon size={21} />
                        <span>
                          <strong>{s.title}</strong>
                          <small>{s.short}</small>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {nav.slice(1).map((n) => (
              <Link key={n.to} to={n.to} activeProps={{ className: "active" }}>
                {n.title}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
            <Link to="/book-service" className="button small nav-book">
              Book a Service <ArrowUpRight size={16} />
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
            {nav.slice(0, 1).map((n) => (
              <Link key={n.to} to={n.to}>
                {n.title}
              </Link>
            ))}
            <Link to="/services">Services</Link>
            {nav.slice(1).map((n) => (
              <Link key={n.to} to={n.to}>
                {n.title}
              </Link>
            ))}
            <Link to="/book-service" className="button">
              Book a Service <ArrowUpRight size={18} />
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    if (typeof IntersectionObserver === "undefined") {
      footer.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          footer.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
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
          <Link to="/" className="footer-logo" aria-label="EcoNex Air Systems home">
            <BrandMark />
          </Link>
          <h2>
            Beyond Maintenance.
            <br />
            Engineering Better Living.
          </h2>
          <p className="footer-description">
            Professional HVAC, plumbing, electrical and building maintenance solutions for
            residential and commercial spaces across Sri Lanka.
          </p>
          <span className="location">
            <MapPin size={15} aria-hidden="true" /> Sri Lanka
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
          {services.map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }}>
              {s.title}
            </Link>
          ))}
        </div>
        <div className="footer-column footer-talk">
          <h3>Let’s Talk</h3>
          <a className="footer-contact-link" href="tel:+14164538380">
            <Phone size={15} aria-hidden="true" />
            <span> +1 (416) 453-8380</span>
          </a>
          <a
            className="footer-contact-link"
            href="https://wa.me/14164538380"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            <span>WhatsApp EcoNex</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            className="footer-contact-link footer-address"
            href="https://www.google.com/maps/search/?api=1&query=Kandy%20Road%2C%20Colombo%2C%20Sri%20Lanka"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={15} aria-hidden="true" />
            <span>Kandy Road, Colombo, Sri Lanka</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <Link to="/request-quote" className="footer-start">
            Start a Project <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="container footer-signature" aria-hidden="true">
        <span>ECONEX</span>
        <small>AIR SYSTEMS</small>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} EcoNex Air Systems. All rights reserved.</span>
        <nav aria-label="Footer legal links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <button type="button" onClick={scrollToTop}>
            Back to Top <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </nav>
      </div>
      <a
        className="footer-whatsapp"
        href="https://wa.me/14164538380"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with EcoNex on WhatsApp"
        title="Chat with EcoNex"
      >
        <WhatsAppIcon />
        <span className="footer-whatsapp-dot" aria-hidden="true" />
        <span className="sr-only">Chat with EcoNex</span>
      </a>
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
        <Eyebrow>{label}</Eyebrow>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}
export function ServiceCard({ service: s, index = 0 }: { service: Service; index?: number }) {
  return (
    <Link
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
    </Link>
  );
}
export function ServiceGrid({ items = services }: { items?: Service[] }) {
  return (
    <div className="service-grid">
      {items.map((s, i) => (
        <ServiceCard service={s} index={i} key={s.slug} />
      ))}
    </div>
  );
}
export function FinalCTA() {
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
        <div className="button-row">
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
}: {
  label: string;
  title: ReactNode;
  description: string;
  image?: string;
}) {
  return (
    <section className={`page-hero ${image ? "with-image" : ""}`}>
      {image && <img src={image} alt="" width="1792" height="1008" fetchPriority="high" />}
      <div className="container">
        <Eyebrow>{label}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function FAQList({ items = faqs }: { items?: typeof faqs }) {
  return (
    <div className="faq-list">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <span>+</span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
export function Process() {
  return (
    <div className="process-grid">
      {[
        ["Understand", "We listen to your needs and understand your space."],
        ["Inspect", "We review the system and identify the work required."],
        ["Plan", "We consider an appropriate solution for your requirements."],
        ["Execute", "We carry out the agreed work with care and attention."],
        ["Quality check", "We review the work and communicate the result."],
        ["Ongoing care", "We help you consider the next steps for your systems."],
      ].map(([title, text], i) => (
        <div key={title}>
          <span>0{i + 1}</span>
          <h3>{title}</h3>
          <p>{text}</p>
          <ArrowRight size={20} />
        </div>
      ))}
    </div>
  );
}
export function TrustBar() {
  return (
    <section className="trust-bar">
      <div className="container">
        {[
          [ShieldCheck, "Professional expertise", "A considered approach"],
          [Wrench, "Complete building care", "Eight connected services"],
          [Building2, "Residential & commercial", "Solutions for your space"],
          [MapPin, "Sri Lankan business", "Locally focused expertise"],
        ].map(([Icon, title, sub]) => {
          const I = Icon as typeof ShieldCheck;
          return (
            <div key={String(title)}>
              <I size={25} />
              <span>
                <strong>{String(title)}</strong>
                <small>{String(sub)}</small>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
