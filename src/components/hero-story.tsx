import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Building2, MapPin, ShieldCheck, Wrench } from "lucide-react";
import { images, services } from "../data/content";
import { EmergencyDispatch } from "./emergency-dispatch";
import heroVideo from "../assets/econex_hero.mp4";
import mobileHeroVideo from "../assets/econex_hero-mobile.mp4";

const systemStories = [
  {
    number: "01",
    label: "HVAC & AIR CONDITIONING",
    title: "Comfort Starts With the Right Climate.",
    description: "Thoughtful cooling, diagnostics and care for comfortable indoor spaces.",
  },
  {
    number: "02",
    label: "FAN COIL CARE",
    title: "Keep In-Suite Comfort in View.",
    description: "Explore maintenance and repair options for condominium fan coil equipment.",
  },
  {
    number: "03",
    label: "HEAT PUMPS",
    title: "Understand the Equipment.",
    description: "Explore heat pump maintenance, repair and replacement enquiries.",
  },
  {
    number: "04",
    label: "VENTILATION",
    title: "Cleaner Air. Better Environments.",
    description: "Balanced supply and extract systems help create more comfortable spaces.",
  },
];

const serviceProofItems = [
  {
    icon: ShieldCheck,
    title: "Professional expertise",
    description: "A considered approach",
  },
  {
    icon: Wrench,
    title: "Condominium HVAC care",
    description: `${services.length} available service options`,
  },
  {
    icon: Building2,
    title: "Residential & commercial",
    description: "Solutions for your space",
  },
  {
    icon: MapPin,
    title: "Canada business",
    description: "Locally focused expertise",
  },
];

export function HeroStory() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = true;
    const syncPlayback = () => {
      if (motionPreference.matches) {
        video.pause();
        return;
      }

      video.play().catch(() => {
        if (active) setVideoFailed(true);
      });
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    return () => {
      active = false;
      motionPreference.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, [videoFailed]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowScreen = window.matchMedia("(max-width: 699px)");
    let frame = 0;

    const clearParallax = () => {
      [posterRef.current, videoRef.current].forEach((element) => {
        if (!element) return;
        element.style.transform = "";
        element.style.willChange = "";
      });
    };
    const update = () => {
      if (motionPreference.matches || narrowScreen.matches) {
        clearParallax();
        return;
      }

      const rect = hero.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
        clearParallax();
        return;
      }

      const offset = Math.min(40, Math.max(0, -rect.top * 0.3));
      [posterRef.current, videoRef.current].forEach((element) => {
        if (!element) return;
        element.style.transform = `translate3d(0, ${offset}px, 0)`;
        element.style.willChange = "transform";
      });
    };
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    const sync = () => {
      schedule();
      if (motionPreference.matches || narrowScreen.matches) clearParallax();
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motionPreference.addEventListener("change", sync);
    narrowScreen.addEventListener("change", sync);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motionPreference.removeEventListener("change", sync);
      narrowScreen.removeEventListener("change", sync);
      if (frame) window.cancelAnimationFrame(frame);
      clearParallax();
    };
  }, []);

  return (
    <section
      className="home-hero story-hero"
      aria-label="EverBreeze Comfort building systems story"
    >
      <section ref={heroRef} className="story-panel story-panel--intro">
        <img
          ref={posterRef}
          className="hero-image story-intro-image hero-video-poster"
          src={images.architecture}
          alt=""
          aria-hidden="true"
          width="1792"
          height="1008"
          fetchPriority="high"
        />
        {!videoFailed && (
          <video
            ref={videoRef}
            className="hero-image hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={images.architecture}
            aria-hidden="true"
            tabIndex={-1}
            onError={() => setVideoFailed(true)}
          >
            <source src={mobileHeroVideo} type="video/mp4" media="(max-width: 699px)" />
            <source src={heroVideo} type="video/mp4" />
          </video>
        )}
        <div className="hero-shade" />
        <div className="container hero-content story-intro-content">
          <p className="eyebrow story-eyebrow">ENGINEERED FOR YOUR EVERYDAY</p>
          <h1 className="story-title">
            <span className="story-heading-line">
              <span>
                <span className="story-word" style={{ "--word-index": 0 } as CSSProperties}>
                  <span>Your</span>
                </span>{" "}
                <span className="story-word" style={{ "--word-index": 1 } as CSSProperties}>
                  <span>space.</span>
                </span>
              </span>
            </span>
            <span className="story-heading-line">
              <span>
                <span className="story-word" style={{ "--word-index": 2 } as CSSProperties}>
                  <span>Our</span>
                </span>{" "}
                <span className="story-word" style={{ "--word-index": 3 } as CSSProperties}>
                  <span>
                    <em>expertise.</em>
                  </span>
                </span>
              </span>
            </span>
          </h1>
          <div className="story-accent" />
          <p className="story-support">Everything working better.</p>
          <div className="hero-description story-description">
            Condominium HVAC maintenance, project and repair enquiries for residential properties.
          </div>
          <div className="button-row story-actions">
            <Link className="button" to="/book-service">
              Book a Service <ArrowUpRight size={18} />
            </Link>
            <Link className="button hero-outline" to="/services">
              Explore Services <ArrowUpRight size={18} />
            </Link>
            <EmergencyDispatch />
          </div>
        </div>
        <div className="hero-bottom container">
          <a href="#story-systems" className="scroll-link">
            <span>
              <ArrowDown size={16} />
            </span>{" "}
            SCROLL TO DISCOVER
          </a>
          <div>
            BEYOND MAINTENANCE.
            <br />
            <strong>ENGINEERING BETTER LIVING.</strong>
          </div>
          <span className="hero-coordinate">
            CANADA <span aria-hidden="true">●</span>
          </span>
        </div>
      </section>

      <section
        className="home-service-proof-strip"
        aria-label="EverBreeze Comfort service highlights"
      >
        <div className="container home-service-proof-grid">
          {serviceProofItems.map(({ icon: Icon, title, description }) => (
            <article className="home-service-proof-item" key={title}>
              <span className="home-service-proof-icon" aria-hidden="true">
                <Icon size={27} strokeWidth={1.7} />
              </span>
              <span className="home-service-proof-copy">
                <strong>{title}</strong>
                <small>{description}</small>
              </span>
            </article>
          ))}
        </div>
      </section>

      <section
        className="home-service-marquee"
        role="region"
        aria-label="Available EverBreeze Comfort HVAC services"
        tabIndex={0}
      >
        <div className="home-service-marquee-track">
          {[...services, ...services].map(({ slug, title }, index) => (
            <span key={`${slug}-${index}`} aria-hidden={index >= services.length}>
              {title}
            </span>
          ))}
        </div>
      </section>

      <section
        id="story-systems"
        className="story-panel story-panel--systems"
        aria-labelledby="story-systems-heading"
      >
        <div className="container story-systems-layout">
          <div className="story-chapter-copy">
            <p className="eyebrow">01 / THE SYSTEMS</p>
            <h2 id="story-systems-heading">Designed to work together.</h2>
            <p>
              Explore the essential systems behind comfortable, reliable residential and commercial
              spaces.
            </p>
          </div>
          <div className="story-system-grid">
            {systemStories.map((story) => (
              <article key={story.number}>
                <span>
                  {story.number} / {story.label}
                </span>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
