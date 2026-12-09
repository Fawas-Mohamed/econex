import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { images } from "../data/content";
import heroVideo from "../assets/econex_hero.mp4";

const systemStories = [
  {
    number: "01",
    label: "HVAC & AIR CONDITIONING",
    title: "Comfort Starts With the Right Climate.",
    description: "Thoughtful cooling, diagnostics and care for comfortable indoor spaces.",
  },
  {
    number: "02",
    label: "PLUMBING",
    title: "Reliable Systems Behind Every Flow.",
    description: "Water supply and drainage routes working together behind the walls.",
  },
  {
    number: "03",
    label: "ELECTRICAL",
    title: "Powering Every Part of Your Space.",
    description: "Connected distribution and circuits keep a building ready for everyday use.",
  },
  {
    number: "04",
    label: "VENTILATION",
    title: "Cleaner Air. Better Environments.",
    description: "Balanced supply and extract systems help create more comfortable spaces.",
  },
];

export function HeroStory() {
  const videoRef = useRef<HTMLVideoElement>(null);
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

  return (
    <section className="home-hero story-hero" aria-label="EcoNex building systems story">
      <section className="story-panel story-panel--intro">
        <img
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
            <source src={heroVideo} type="video/mp4" />
          </video>
        )}
        <div className="hero-shade" />
        <div className="container hero-content story-intro-content">
          <p className="eyebrow story-eyebrow">ENGINEERED FOR YOUR EVERYDAY</p>
          <h1 className="story-title">
            <span className="story-heading-line">
              <span>Your space.</span>
            </span>
            <span className="story-heading-line">
              <span>
                Our <em>expertise.</em>
              </span>
            </span>
          </h1>
          <div className="story-accent" />
          <p className="story-support">Everything working better.</p>
          <div className="hero-description story-description">
            Professional HVAC, plumbing, electrical and building maintenance solutions for
            residential and commercial spaces across Sri Lanka.
          </div>
          <div className="button-row story-actions">
            <Link className="button" to="/book-service">
              Book a Service <ArrowUpRight size={18} />
            </Link>
            <Link className="button hero-outline" to="/services">
              Explore Services <ArrowUpRight size={18} />
            </Link>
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
            SRI LANKA <span aria-hidden="true">●</span>
          </span>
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
