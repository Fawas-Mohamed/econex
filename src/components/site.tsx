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
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="footer-logo" aria-label="EcoNex Air Systems home">
            <BrandMark />
          </Link>
          <p>
            Beyond Maintenance.
            <br />
            Engineering Better Living.
          </p>
          <span className="location">
            <MapPin size={15} /> Sri Lanka
          </span>
        </div>
        <div>
          <h3>Explore</h3>
          {nav.slice(1).map((n) => (
            <Link key={n.to} to={n.to}>
              {n.title}
            </Link>
          ))}
          <Link to="/faq">FAQs</Link>
        </div>
        <div>
          <h3>Our services</h3>
          {services.map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }}>
              {s.title}
            </Link>
          ))}
        </div>
        <div>
          <h3>Let’s talk</h3>
          <a href="tel:+94711111111">+94 71 111 1111</a>
          <a href="https://wa.me/94711111111" target="_blank" rel="noreferrer">
            WhatsApp EcoNex ↗
          </a>
          <p>
            Kandy Road, Colombo.
            <br />
            Email and hours await official confirmation.
          </p>
          <Link to="/contact" className="footer-contact">
            Contact EcoNex <ArrowUpRight size={18} />
          </Link>
          <Link to="/book-service">Prepare a service request</Link>
          <Link to="/request-quote">Prepare a quote request</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} EcoNex Air Systems. All rights reserved.</span>
        <div>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <a href="#main" aria-label="Back to top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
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
        ["Solve", "We consider the right solution for your requirements."],
        ["Complete", "We complete the work and communicate the result."],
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
