import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from "react";
import { ClientOnly } from "@tanstack/react-router";
import buildingCutaway from "../assets/building-cutaway.png";
import type { FloorSelection, SystemId } from "../lib/building-systems";
import { webglAvailable } from "../lib/webgl";

const Scene = lazy(() => import("./building-scene"));

class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch(error: Error) {
    console.error("The building visualization failed to render.", error);
  }

  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function BuildingMoment({
  selected,
  image,
  imageAlt,
  exploded = false,
  isolate = false,
  shell = false,
  allowOverview = false,
  showControls = false,
}: {
  selected?: SystemId;
  image: string;
  imageAlt: string;
  exploded?: boolean;
  isolate?: boolean;
  shell?: boolean;
  allowOverview?: boolean;
  showControls?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [canUse3d, setCanUse3d] = useState(false);
  const [inView, setInView] = useState(false);
  const [system, setSystem] = useState<SystemId | "">(selected ?? "");
  const [isolated, setIsolated] = useState(isolate);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 701px)");
    const update = () => setCanUse3d(desktop.matches && webglAvailable());
    update();
    desktop.addEventListener("change", update);
    return () => desktop.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = rootRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const fallback = (
    <img
      className="building-moment-fallback"
      src={image || buildingCutaway}
      alt={imageAlt}
      width="1024"
      height="768"
      loading="lazy"
      decoding="async"
      sizes="(max-width: 700px) 100vw, 50vw"
    />
  );

  return (
    <div ref={rootRef} className="building-moment">
      {canUse3d && inView && (selected || allowOverview) ? (
        <ClientOnly fallback={fallback}>
          <SceneBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <Scene
                selected={system}
                onSelect={(next) => setSystem(next)}
                exploded={exploded}
                isolate={isolated}
                shell={shell}
                floor={"all" as FloorSelection}
                zoom={1}
                view={selected ? "focus" : "overview"}
                reset={0}
                scrollDriven={false}
                autoRotate
                onSceneError={() => setCanUse3d(false)}
              />
            </Suspense>
          </SceneBoundary>
        </ClientOnly>
      ) : (
        fallback
      )}
      {showControls && selected && (
        <div className="building-moment-controls" aria-label="Building visualization controls">
          <button
            type="button"
            aria-pressed={!isolated}
            onClick={() => {
              setSystem("");
              setIsolated(false);
            }}
          >
            Show whole building
          </button>
          <button
            type="button"
            aria-pressed={isolated}
            onClick={() => {
              setSystem(selected);
              setIsolated(true);
            }}
          >
            Isolate system
          </button>
        </div>
      )}
      <p className="building-moment-note">Illustrative visualization, not a technical design.</p>
    </div>
  );
}
