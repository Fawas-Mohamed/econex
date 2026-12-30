import {
  lazy,
  memo,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  Component,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { ArrowUpRight, Building2, Check, Eye, Focus, Layers, RotateCcw } from "lucide-react";
import type { FloorSelection, SystemId } from "../lib/building-systems";
import { explorerChapters, type ExplorerChapter } from "../lib/explorer-chapters";
import { useMediaQuery } from "../hooks/use-media-query";
import { useScrollSteps } from "../hooks/use-scroll-steps";
import { webglAvailable } from "../lib/webgl";

const Scene = memo(lazy(() => import("./building-scene")));

class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch(error: Error) {
    console.error("The building explorer scene failed to render.", error);
    this.props.onFailure();
  }

  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function ServiceNavigation({
  selected,
  step,
  onSelect,
}: {
  selected: string | null;
  step: number;
  onSelect: (chapter: ExplorerChapter) => void;
}) {
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = explorerChapters.findIndex((chapter) => chapter.id === selected);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % explorerChapters.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + explorerChapters.length) % explorerChapters.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = explorerChapters.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    buttons.current[nextIndex]?.focus();
  };

  return (
    <nav className="tour-rail" aria-label="Explore building systems">
      <div className="tour-rail__header">
        <p className="tour-rail__title">Systems</p>
        <span className="tour-rail__counter" aria-live="polite">
          {step === 0 ? "Overview" : `${step} / 6`}
        </span>
      </div>
      <div className="tour-rail__rows">
        {explorerChapters.map((chapter, index) => {
          const Icon = chapter.icon;
          const active = selected === chapter.id;
          return (
            <button
              key={chapter.id}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              type="button"
              className={`tour-rail__row ${active ? "active" : ""}`}
              aria-current={active ? "step" : undefined}
              aria-pressed={active}
              onKeyDown={(event) => handleKeyDown(event, index)}
              onClick={() => onSelect(chapter)}
            >
              <span className="tour-rail__number">{chapter.number}</span>
              <span className="tour-rail__icon">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="tour-rail__label">{chapter.label}</span>
              {active && <ArrowUpRight className="tour-rail__arrow" size={17} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function TapServiceNavigation({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (chapter: ExplorerChapter) => void;
}) {
  return (
    <nav className="tour-rail tour-rail--chips" aria-label="Explore building systems">
      <div className="tour-rail__rows">
        {explorerChapters.map((chapter) => {
          const active = selected === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              aria-current={active ? "step" : undefined}
              aria-pressed={active}
              className={`tour-rail__row tour-rail__row--chip ${active ? "active" : ""}`}
              onClick={() => onSelect(chapter)}
            >
              <span className="tour-rail__number">{chapter.number}</span>
              <span className="tour-rail__label">{chapter.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function SystemInformationPanel({
  chapter,
  step,
}: {
  chapter: ExplorerChapter | null;
  step: number;
}) {
  return (
    <aside className="tour-info" aria-live="polite">
      <span className="sr-only" role="status">
        Step {step} of 6: {chapter?.label ?? "Overview"}
      </span>
      {chapter ? (
        <>
          <div className="tour-info__kicker">
            <span>{chapter.number}</span>
            <span>{chapter.label}</span>
          </div>
          {chapter.id === "electrical" ? (
            <>
              <h3>Electrical systems in the building</h3>
              <p>
                This illustration shows how the building works. For electrical faults, contact a
                qualified electrical provider.
              </p>
              <Link to="/faq" className="tour-info__details-link">
                Read the FAQ
              </Link>
            </>
          ) : (
            <>
              <h3>{chapter.heading}</h3>
              <p className="tour-info__description">{chapter.description}</p>
              <p className="tour-info__capability-label">Service capabilities</p>
              <ul className="tour-info__capabilities">
                {chapter.capabilities.slice(0, 3).map((capability) => (
                  <li key={capability}>
                    <Check size={15} aria-hidden="true" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/services/$slug"
                params={{ slug: chapter.serviceSlug }}
                className="tour-info__details-link"
              >
                View service details <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </>
          )}
        </>
      ) : (
        <>
          <div className="tour-info__kicker">
            <span>01 — 06</span>
            <span>Connected expertise</span>
          </div>
          <h3>Every building works as one.</h3>
          <p className="tour-info__description">
            Explore the systems that support comfort, safety and everyday performance in a space.
            Select a system to see its place in the building.
          </p>
          <p className="tour-info__capability-label tour-overview-count">
            {explorerChapters.length} connected systems
          </p>
          <ul className="tour-info__capabilities tour-overview-list">
            {explorerChapters.map((item) => (
              <li key={item.id}>
                <Check size={15} aria-hidden="true" />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="tour-info__illustration-note">
        Illustrative architectural visualization, not a technical design.
      </p>
    </aside>
  );
}

export function ModelControls({
  floor,
  onFloorChange,
  exploded,
  onExplodedChange,
  shell,
  onShellChange,
  isolate,
  onIsolateChange,
  hasSelection,
  onReset,
}: {
  floor: FloorSelection;
  onFloorChange: (floor: FloorSelection) => void;
  exploded: boolean;
  onExplodedChange: () => void;
  shell: boolean;
  onShellChange: () => void;
  isolate: boolean;
  onIsolateChange: () => void;
  hasSelection: boolean;
  onReset: () => void;
}) {
  return (
    <div className="tour-controls">
      <button
        type="button"
        className="tour-controls__button"
        onClick={onReset}
        title="Explore building"
      >
        <Building2 size={16} aria-hidden="true" />
        <span className="tour-controls__label">Explore building</span>
      </button>
      <label className="tour-controls__floor">
        <span className="tour-controls__floor-label">Floor</span>
        <select
          aria-label="Select building floor"
          value={floor}
          onChange={(event) => {
            const value = event.currentTarget.value;
            if (
              value === "all" ||
              value === "ground" ||
              value === "first" ||
              value === "second" ||
              value === "roof"
            ) {
              onFloorChange(value);
            }
          }}
        >
          <option value="all">All floors</option>
          <option value="ground">Ground floor</option>
          <option value="first">Level 1</option>
          <option value="second">Level 2</option>
          <option value="roof">Roof</option>
        </select>
      </label>
      <button
        type="button"
        className="tour-controls__button"
        aria-pressed={shell}
        onClick={onShellChange}
        title={shell ? "Hide building glazing" : "Show building glazing"}
      >
        <Eye size={16} aria-hidden="true" />
        <span className="tour-controls__label">Glazing</span>
      </button>
      <button
        type="button"
        className="tour-controls__button"
        aria-pressed={exploded}
        onClick={onExplodedChange}
        title={exploded ? "Bring floors together" : "Separate building floors"}
      >
        <Layers size={16} aria-hidden="true" />
        <span className="tour-controls__label">Separate floors</span>
      </button>
      <button
        type="button"
        className="tour-controls__button"
        aria-pressed={isolate}
        disabled={!hasSelection}
        onClick={onIsolateChange}
        title={hasSelection ? "Isolate selected system" : "Select a system to isolate it"}
      >
        <Focus size={16} aria-hidden="true" />
        <span className="tour-controls__label">Isolate system</span>
      </button>
      <button
        type="button"
        className="tour-controls__button tour-controls__reset"
        onClick={onReset}
        title="Reset camera"
      >
        <RotateCcw size={16} aria-hidden="true" />
        <span className="tour-controls__label">Reset camera</span>
      </button>
    </div>
  );
}

export function BuildingExplorer() {
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const manualSelection = useRef(false);
  const [sceneState, setSceneState] = useState<"checking" | "loading" | "ready" | "error">(
    "checking",
  );
  const [exploded, setExploded] = useState(false);
  const [isolate, setIsolate] = useState(false);
  const [shell, setShell] = useState(true);
  const [floor, setFloor] = useState<FloorSelection>("all");
  const [zoom, setZoom] = useState(0);
  const [reset, setReset] = useState(0);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const tourMode = useMediaQuery("(min-width: 701px)");
  const { step: scrollStep } = useScrollSteps(
    scrollWrapperRef,
    explorerChapters.length + 1,
    tourMode,
  );
  const step = explorerChapters.findIndex((chapter) => chapter.id === selectedChapterId) + 1;

  useEffect(() => {
    if (sceneState === "checking") setSceneState(webglAvailable() ? "loading" : "error");
  }, [sceneState]);

  useEffect(() => {
    setSceneState((current) => (current === "ready" ? "loading" : current));
  }, [tourMode]);

  // Both layouts start in 3D. Only the small-screen tour advances on a timer.
  useEffect(() => {
    if (
      tourMode ||
      sceneState !== "ready" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const interval = window.setInterval(() => {
      if (manualSelection.current || document.hidden) return;
      const next = Math.max(1, step) % explorerChapters.length;
      setSelectedChapterId(explorerChapters[next]!.id);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [tourMode, sceneState, step]);

  useEffect(() => {
    const wrapper = scrollWrapperRef.current;
    if (!tourMode || !wrapper || typeof IntersectionObserver === "undefined") return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      ([entry]) => root.classList.toggle("is-explorer-pinned", entry?.isIntersecting ?? false),
      { threshold: 0 },
    );
    observer.observe(wrapper);
    return () => {
      observer.disconnect();
      root.classList.remove("is-explorer-pinned");
    };
  }, [tourMode]);

  const selectedChapter =
    explorerChapters.find((chapter) => chapter.id === selectedChapterId) ?? null;
  const selectedModelSystem = selectedChapter?.modelSystem ?? "";
  const handleSceneError = useCallback(() => setSceneState("error"), []);
  const markReady = useCallback(() => setSceneState("ready"), []);
  const pauseTour = useCallback(() => {
    manualSelection.current = true;
  }, []);
  const changeZoom = useCallback((delta: number) => {
    manualSelection.current = true;
    setZoom((current) => Math.max(0, Math.min(2, current + delta)));
  }, []);

  const selectChapter = useCallback((chapter: ExplorerChapter) => {
    manualSelection.current = true;
    setSelectedChapterId(chapter.id);
  }, []);
  const selectModelSystem = useCallback(
    (system: SystemId) => {
      const chapter = explorerChapters.find((item) => item.modelSystem === system);
      if (chapter) selectChapter(chapter);
    },
    [selectChapter],
  );
  const restoreOverview = useCallback(() => {
    setSelectedChapterId(null);
    setFloor("all");
    setIsolate(false);
    setExploded(false);
    setShell(true);
    setZoom(0);
    setReset((value) => value + 1);
  }, []);

  const scrollToStep = useCallback((nextStep: number) => {
    const wrapper = scrollWrapperRef.current;
    if (!wrapper) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reducedMotion ? "auto" : "smooth";
    if (nextStep === 0) {
      const rect = wrapper.getBoundingClientRect();
      const headerHeight =
        Number.parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--header-h"),
        ) || 90;
      window.scrollTo({
        top: rect.top + window.scrollY - headerHeight - 16,
        behavior,
      });
      return;
    }
    wrapper
      .querySelector<HTMLElement>(`[data-scroll-step="${nextStep}"]`)
      ?.scrollIntoView({ block: "center", behavior });
  }, []);

  useEffect(() => {
    // A manual choice takes precedence until the visitor resets the tour.
    if (!tourMode || manualSelection.current) return;
    if (scrollStep === 0) {
      restoreOverview();
      return;
    }

    const chapter = explorerChapters[scrollStep - 1];
    if (chapter) {
      setSelectedChapterId(chapter.id);
      setZoom(1);
    }
  }, [restoreOverview, scrollStep, tourMode]);

  const resetExplorer = useCallback(() => {
    manualSelection.current = false;
    restoreOverview();
    scrollToStep(0);
  }, [restoreOverview, scrollToStep]);

  const skipTour = useCallback(() => {
    const servicesSection = document.querySelector<HTMLElement>(".services-section");
    if (!servicesSection) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    servicesSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    const heading = servicesSection.querySelector<HTMLElement>("h2");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }, []);

  const sceneProps = useMemo<ComponentProps<typeof Scene>>(
    () => ({
      selected: selectedModelSystem,
      onSelect: selectModelSystem,
      exploded,
      isolate,
      shell,
      floor,
      zoom,
      view: selectedModelSystem ? ("focus" as const) : ("overview" as const),
      reset,
      quality: tourMode ? "high" : "mobile",
      scrollDriven: tourMode,
      onZoomChange: changeZoom,
      onSceneError: handleSceneError,
      onReady: markReady,
      onContextLost: handleSceneError,
    }),
    [
      exploded,
      floor,
      handleSceneError,
      markReady,
      changeZoom,
      tourMode,
      isolate,
      reset,
      selectedModelSystem,
      selectModelSystem,
      shell,
      zoom,
    ],
  );

  const ready = sceneState === "ready";
  const model = (
    <div
      className={tourMode ? "tour-model" : "tour-model tour-model--mobile3d"}
      data-testid="building-viewer"
      onPointerDownCapture={pauseTour}
    >
      {sceneState === "error" ? (
        <div className="tour-model__loading" role="status">
          <span>3D could not start. Check that WebGL is enabled in your browser.</span>
          <button
            type="button"
            className="button"
            onClick={() => {
              setSceneState("checking");
            }}
          >
            Retry 3D
          </button>
        </div>
      ) : (
        <>
          {sceneState !== "checking" && (
            <ClientOnly>
              <SceneBoundary fallback={null} onFailure={handleSceneError}>
                <Suspense fallback={null}>
                  <Scene {...sceneProps} />
                </Suspense>
              </SceneBoundary>
            </ClientOnly>
          )}
          {!ready && (
            <div className="tour-model__loading" role="status">
              <span className="tour-model__loading-shimmer" />
              Loading 3D...
            </div>
          )}
          {ready &&
            (tourMode ? (
              <div className="tour-model__overlay">
                <span>EBC / BUILDING SYSTEMS</span>
                <span>
                  <i />
                  INTERACTIVE 3D
                </span>
                <span className="tour-model__step">{String(step || 1).padStart(2, "0")} / 06</span>
                {step === 0 && <span className="tour-model__scroll-hint">Scroll to explore</span>}
              </div>
            ) : (
              <span className="tour-model__live-badge">Interactive 3D</span>
            ))}
        </>
      )}
    </div>
  );

  const controls = ready && (
    <ModelControls
      floor={floor}
      onFloorChange={(value) => {
        pauseTour();
        setFloor(value);
      }}
      exploded={exploded}
      onExplodedChange={() => {
        pauseTour();
        setExploded((value) => !value);
      }}
      shell={shell}
      onShellChange={() => {
        pauseTour();
        setShell((value) => !value);
      }}
      isolate={isolate}
      onIsolateChange={() => {
        pauseTour();
        setIsolate((value) => !value);
      }}
      hasSelection={Boolean(selectedModelSystem)}
      onReset={resetExplorer}
    />
  );
  const details = (
    <>
      <SystemInformationPanel
        key={selectedChapter?.id ?? "overview"}
        chapter={selectedChapter}
        step={step}
      />
      {controls}
      <div className="tour-footer">
        <button type="button" className="tour-footer__skip" onClick={skipTour}>
          <ArrowUpRight size={15} aria-hidden="true" />
          Skip the tour
        </button>
        <p className="tour-footer__disclaimer">
          This interactive visualization is illustrative and is not a certified engineering design.
        </p>
      </div>
    </>
  );

  if (!tourMode) {
    return (
      <div className="building-explorer" data-selected-system={selectedModelSystem}>
        <div className="explorer-tap-layout">
          {model}
          <TapServiceNavigation selected={selectedChapterId} onSelect={selectChapter} />
          {details}
        </div>
      </div>
    );
  }

  return (
    <div className="building-explorer" data-selected-system={selectedModelSystem}>
      <div ref={scrollWrapperRef} className="explorer-scroll-wrapper">
        <div className="explorer-sticky-stage">
          <div className="explorer-workspace">
            <ServiceNavigation
              selected={selectedChapterId}
              step={step}
              onSelect={(chapter) => {
                selectChapter(chapter);
                scrollToStep(explorerChapters.indexOf(chapter) + 1);
              }}
            />
            {model}
            {details}
          </div>
        </div>
        {Array.from({ length: explorerChapters.length + 1 }, (_, sentinelStep) => (
          <div
            key={sentinelStep}
            className="explorer-scroll-sentinel"
            data-scroll-step={sentinelStep}
            data-testid="explorer-sentinel"
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}
