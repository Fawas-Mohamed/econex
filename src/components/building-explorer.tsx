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
import {
  ArrowUpRight,
  Box,
  Building2,
  Check,
  Eye,
  Focus,
  Layers,
  RotateCcw,
  X,
} from "lucide-react";
import buildingCutaway from "../assets/building-cutaway.png";
import type { FloorSelection, SystemId } from "../lib/building-systems";
import { explorerChapters, type ExplorerChapter } from "../lib/explorer-chapters";
import { useMediaQuery } from "../hooks/use-media-query";
import { useScrollSteps } from "../hooks/use-scroll-steps";
import { shouldOfferMobile3d } from "../lib/mobile-3d";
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
        <p className="tour-rail__title">Services</p>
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
      ) : (
        <>
          <div className="tour-info__kicker">
            <span>01 — 06</span>
            <span>Connected expertise</span>
          </div>
          <h3>Every building works as one.</h3>
          <p className="tour-info__description">
            Explore the systems that support comfort, safety and everyday performance in a space.
            Select a service to see its place in the building.
          </p>
          <p className="tour-info__capability-label">Six connected services</p>
          <ul className="tour-info__capabilities">
            {explorerChapters.slice(0, 3).map((item) => (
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
        aria-pressed={!shell}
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

function BuildingFallback({
  onExplore,
  contextLost,
  onTryAgain,
  fading,
}: {
  onExplore?: () => void;
  contextLost?: boolean;
  onTryAgain?: () => void;
  fading?: boolean;
}) {
  return (
    <div
      className={`tour-model__fallback ${onExplore ? "tour-model__fallback--offer" : ""} ${
        fading ? "tour-model__fallback--fading" : ""
      }`}
      data-testid="building-static-fallback"
    >
      <img
        src={buildingCutaway}
        alt="Illustrative cutaway of a modern building with visible HVAC, plumbing and electrical systems"
        loading="lazy"
        width="1472"
        height="960"
      />
      <span>Illustrative cutaway · Static view</span>
      {onExplore && (
        <button
          type="button"
          className="tour-model__explore"
          aria-label="Explore the building in 3D"
          onClick={onExplore}
        >
          <Box size={19} aria-hidden="true" />
          Explore in 3D
        </button>
      )}
      {contextLost && (
        <div className="tour-model__context-loss" role="status">
          <span>3D paused to save memory</span>
          <button type="button" onClick={onTryAgain}>
            Try again
          </button>
        </div>
      )}
    </div>
  );
}

function TapExplorer({
  selectedChapterId,
  onSelect,
  controls,
  footer,
  mobile3dGate,
  mobile3dActive,
  contextLost,
  onExplore,
  onClose,
  onContextLost,
  sceneProps,
}: {
  selectedChapterId: string | null;
  onSelect: (chapter: ExplorerChapter) => void;
  controls: ReactNode;
  footer: ReactNode;
  mobile3dGate: boolean;
  mobile3dActive: boolean;
  contextLost: boolean;
  onExplore: () => void;
  onClose: () => void;
  onContextLost: () => void;
  sceneProps: ComponentProps<typeof Scene>;
}) {
  const [paused, setPaused] = useState(false);
  const [mobileState, setMobileState] = useState<"image" | "loading" | "live">("image");
  const [imageMounted, setImageMounted] = useState(true);
  const [imageFading, setImageFading] = useState(false);
  const touchStart = useRef<number | null>(null);
  const fadeTimer = useRef<number | null>(null);
  const selectedIndex = explorerChapters.findIndex((chapter) => chapter.id === selectedChapterId);
  const activeIndex = selectedIndex >= 0 ? selectedIndex : 0;
  const selectedChapter = selectedIndex >= 0 ? (explorerChapters[selectedIndex] ?? null) : null;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      const next = (activeIndex + 1) % explorerChapters.length;
      onSelect(explorerChapters[next]!);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [activeIndex, onSelect, paused]);

  useEffect(() => {
    if (mobile3dActive) {
      setMobileState("loading");
      setImageMounted(true);
      setImageFading(false);
    } else {
      setMobileState("image");
      setImageMounted(true);
      setImageFading(false);
    }
  }, [mobile3dActive]);

  useEffect(
    () => () => {
      if (fadeTimer.current !== null) window.clearTimeout(fadeTimer.current);
    },
    [],
  );

  const changeBy = (offset: number) => {
    setPaused(true);
    const next = (activeIndex + offset + explorerChapters.length) % explorerChapters.length;
    onSelect(explorerChapters[next]!);
  };

  const start3d = useCallback(() => {
    if (fadeTimer.current !== null) window.clearTimeout(fadeTimer.current);
    setMobileState("loading");
    setImageMounted(true);
    setImageFading(false);
    onExplore();
  }, [onExplore]);

  const close3d = useCallback(() => {
    if (fadeTimer.current !== null) window.clearTimeout(fadeTimer.current);
    setMobileState("image");
    setImageMounted(true);
    setImageFading(false);
    onClose();
  }, [onClose]);

  const handleContextLost = useCallback(() => {
    if (fadeTimer.current !== null) window.clearTimeout(fadeTimer.current);
    setMobileState("image");
    setImageMounted(true);
    setImageFading(false);
    onContextLost();
  }, [onContextLost]);

  const handleReady = useCallback(() => {
    setMobileState("live");
    setImageFading(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    fadeTimer.current = window.setTimeout(() => setImageMounted(false), reducedMotion ? 0 : 400);
  }, []);

  const sceneWithReady = useMemo(
    () => ({
      ...sceneProps,
      onReady: handleReady,
      onContextLost: handleContextLost,
      onSceneError: handleContextLost,
    }),
    [handleContextLost, handleReady, sceneProps],
  );

  return (
    <div className="explorer-tap-layout">
      <div
        className={`tour-model ${mobile3dActive ? "tour-model--mobile3d" : ""}`}
        onTouchStart={
          mobile3dActive
            ? undefined
            : (event) => {
                setPaused(true);
                touchStart.current = event.touches[0]?.clientX ?? null;
              }
        }
        onTouchEnd={
          mobile3dActive
            ? undefined
            : (event) => {
                if (touchStart.current === null) return;
                const end = event.changedTouches[0]?.clientX ?? touchStart.current;
                const distance = end - touchStart.current;
                touchStart.current = null;
                if (Math.abs(distance) > 50) changeBy(distance < 0 ? 1 : -1);
              }
        }
      >
        {imageMounted && (
          <BuildingFallback
            onExplore={mobileState === "image" && mobile3dGate ? start3d : undefined}
            contextLost={mobileState === "image" && contextLost}
            onTryAgain={start3d}
            fading={imageFading}
          />
        )}
        {mobileState !== "image" && (
          <div
            className={`tour-model__canvas tour-model__canvas--${mobileState}`}
            data-testid="building-canvas-wrapper"
            data-mobile-state={mobileState}
          >
            <SceneBoundary
              fallback={<BuildingFallback contextLost onTryAgain={start3d} />}
              onFailure={handleContextLost}
            >
              <Suspense fallback={null}>
                <Scene {...sceneWithReady} />
              </Suspense>
            </SceneBoundary>
          </div>
        )}
        {mobileState === "loading" && (
          <div className="tour-model__loading tour-model__loading--mobile">
            <span className="tour-model__loading-shimmer" />
            <span>Loading 3D...</span>
          </div>
        )}
        {mobileState !== "image" && (
          <>
            <button
              type="button"
              className="tour-model__close"
              aria-label="Close 3D"
              onClick={close3d}
            >
              <X size={20} aria-hidden="true" />
              <span>Close 3D</span>
            </button>
          </>
        )}
        {mobileState === "live" && (
          <span className="tour-model__live-badge">Interactive 3D · Illustrative</span>
        )}
      </div>
      <TapServiceNavigation
        selected={selectedChapterId}
        onSelect={(chapter) => {
          setPaused(true);
          onSelect(chapter);
        }}
      />
      <SystemInformationPanel
        chapter={selectedChapter}
        step={selectedIndex >= 0 ? selectedIndex + 1 : 0}
      />
      {controls}
      {footer}
    </div>
  );
}

export function BuildingExplorer() {
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [canUse3d, setCanUse3d] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [isolate, setIsolate] = useState(false);
  const [shell, setShell] = useState(true);
  const [floor, setFloor] = useState<FloorSelection>("all");
  const [zoom, setZoom] = useState(0);
  const [reset, setReset] = useState(0);
  const [mobile3dGate, setMobile3dGate] = useState(false);
  const [mobile3dActive, setMobile3dActive] = useState(false);
  const [mobileContextLost, setMobileContextLost] = useState(false);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const tourMode = useMediaQuery("(min-width: 701px)");
  const { step } = useScrollSteps(scrollWrapperRef, 7, tourMode);

  useEffect(() => {
    setCanUse3d(tourMode && webglAvailable());
  }, [tourMode]);

  useEffect(() => {
    if (tourMode) return;
    const connection = (
      navigator as Navigator & {
        connection?: {
          saveData?: boolean;
          effectiveType?: string;
        };
        deviceMemory?: number;
      }
    ).connection;
    const gate = shouldOfferMobile3d({
      webgl: webglAvailable(),
      saveData: connection?.saveData ?? false,
      effectiveType: connection?.effectiveType,
      deviceMemory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
      hardwareConcurrency: navigator.hardwareConcurrency,
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
    setMobile3dGate(gate);
    if (!gate) {
      setMobile3dActive(false);
      return;
    }
    try {
      setMobile3dActive(sessionStorage.getItem("econex-explorer-3d") === "on");
    } catch {
      setMobile3dActive(false);
    }
  }, [tourMode]);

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
  const handleSceneError = useCallback((error: unknown) => {
    console.error("The building model failed to compile.", error);
    setCanUse3d(false);
  }, []);
  const handleMobileContextLost = useCallback(() => {
    setMobile3dActive(false);
    setMobileContextLost(true);
    try {
      sessionStorage.setItem("econex-explorer-3d", "off");
    } catch {
      // The static fallback remains available when storage is blocked.
    }
  }, []);
  const exploreIn3d = useCallback(() => {
    setMobileContextLost(false);
    setMobile3dActive(true);
    try {
      sessionStorage.setItem("econex-explorer-3d", "on");
    } catch {
      // 3D still works for the current visit when storage is blocked.
    }
  }, []);
  const close3d = useCallback(() => {
    setMobile3dActive(false);
    setMobileContextLost(false);
    try {
      sessionStorage.setItem("econex-explorer-3d", "off");
    } catch {
      // Closing still restores the static view when storage is blocked.
    }
  }, []);

  const selectChapter = useCallback((chapter: ExplorerChapter) => {
    setSelectedChapterId(chapter.id);
  }, []);
  const selectModelSystem = useCallback((system: SystemId) => {
    const chapter = explorerChapters.find((item) => item.modelSystem === system);
    if (chapter) setSelectedChapterId(chapter.id);
  }, []);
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
    if (step === 0) {
      restoreOverview();
      return;
    }

    const chapter = explorerChapters[step - 1];
    if (chapter) {
      setSelectedChapterId(chapter.id);
      setZoom(1);
    }
  }, [restoreOverview, step]);

  const resetExplorer = useCallback(() => {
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

  const sceneProps = useMemo(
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
      scrollDriven: true,
      onSceneError: handleSceneError,
    }),
    [
      exploded,
      floor,
      handleSceneError,
      isolate,
      reset,
      selectedModelSystem,
      selectModelSystem,
      shell,
      zoom,
    ],
  );

  const mobileSceneProps = useMemo(
    () => ({
      ...sceneProps,
      quality: "mobile" as const,
      scrollDriven: false,
      onContextLost: handleMobileContextLost,
      onSceneError: handleMobileContextLost,
      onZoomChange: (delta: number) =>
        setZoom((current) => Math.max(0, Math.min(2, current + delta))),
    }),
    [handleMobileContextLost, sceneProps],
  );

  if (!tourMode) {
    return (
      <div className="building-explorer" data-selected-system={selectedModelSystem}>
        <TapExplorer
          selectedChapterId={selectedChapterId}
          onSelect={selectChapter}
          controls={
            <ModelControls
              floor={floor}
              onFloorChange={setFloor}
              exploded={exploded}
              onExplodedChange={() => setExploded((value) => !value)}
              shell={shell}
              onShellChange={() => setShell((value) => !value)}
              isolate={isolate}
              onIsolateChange={() => setIsolate((value) => !value)}
              hasSelection={Boolean(selectedModelSystem)}
              onReset={resetExplorer}
            />
          }
          footer={
            <div className="tour-footer">
              <button type="button" className="tour-footer__skip" onClick={skipTour}>
                <ArrowUpRight size={15} aria-hidden="true" />
                Skip the tour
              </button>
              <p className="tour-footer__disclaimer">
                This interactive visualization is illustrative and is not a certified engineering
                design.
              </p>
            </div>
          }
          mobile3dGate={mobile3dGate}
          mobile3dActive={mobile3dActive}
          contextLost={mobileContextLost}
          onExplore={exploreIn3d}
          onClose={close3d}
          onContextLost={handleMobileContextLost}
          sceneProps={mobileSceneProps}
        />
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
            <div className="tour-model" data-testid="building-viewer">
              {canUse3d ? (
                <ClientOnly fallback={<BuildingFallback />}>
                  <SceneBoundary
                    fallback={<BuildingFallback />}
                    onFailure={() => setCanUse3d(false)}
                  >
                    <Suspense
                      fallback={
                        <div className="tour-model__loading">Preparing architectural view…</div>
                      }
                    >
                      <Scene {...sceneProps} />
                    </Suspense>
                  </SceneBoundary>
                </ClientOnly>
              ) : (
                <BuildingFallback />
              )}
              <div className="tour-model__overlay">
                <span>ECONEX / BUILDING SYSTEMS</span>
                <span>
                  <i />
                  {canUse3d ? "INTERACTIVE 3D" : "ILLUSTRATIVE CUTAWAY"}
                </span>
                <span className="tour-model__step">
                  {step === 0 ? "01" : String(step).padStart(2, "0")} / 06
                </span>
                {step === 0 && <span className="tour-model__scroll-hint">Scroll to explore</span>}
              </div>
            </div>
            <SystemInformationPanel
              key={selectedChapter?.id ?? "overview"}
              chapter={selectedChapter}
              step={step}
            />
            <ModelControls
              floor={floor}
              onFloorChange={setFloor}
              exploded={exploded}
              onExplodedChange={() => setExploded((value) => !value)}
              shell={shell}
              onShellChange={() => setShell((value) => !value)}
              isolate={isolate}
              onIsolateChange={() => setIsolate((value) => !value)}
              hasSelection={Boolean(selectedModelSystem)}
              onReset={resetExplorer}
            />
            <div className="tour-footer">
              <button type="button" className="tour-footer__skip" onClick={skipTour}>
                <ArrowUpRight size={15} aria-hidden="true" />
                Skip the tour
              </button>
              <p className="tour-footer__disclaimer">
                This interactive visualization is illustrative and is not a certified engineering
                design.
              </p>
            </div>
          </div>
        </div>
        {Array.from({ length: 7 }, (_, sentinelStep) => (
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
