import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  Component,
  type ReactNode,
} from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { ArrowUpRight, Building2, Check, Eye, Focus, Layers, RotateCcw } from "lucide-react";
import buildingCutaway from "../assets/building-cutaway.png";
import type { FloorSelection, SystemId } from "../lib/building-systems";
import { explorerChapters, type ExplorerChapter } from "../lib/explorer-chapters";
import { useScrollSteps } from "../hooks/use-scroll-steps";
import { webglAvailable } from "../lib/webgl";

const Scene = lazy(() => import("./building-scene"));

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

function ServiceNavigation({
  selected,
  progress,
  onSelect,
}: {
  selected: string | null;
  progress: number;
  onSelect: (chapter: ExplorerChapter) => void;
}) {
  return (
    <nav className="explorer-service-nav" aria-label="Explore building systems">
      <p className="explorer-nav-label">Explore the systems</p>
      <div className="explorer-service-list">
        <span className="explorer-progress-rail" aria-hidden="true">
          <span className="explorer-progress-fill" style={{ transform: `scaleY(${progress})` }} />
        </span>
        {explorerChapters.map((chapter) => {
          const Icon = chapter.icon;
          return (
            <button
              key={chapter.id}
              type="button"
              className={`explorer-service-option ${selected === chapter.id ? "active" : ""}`}
              aria-pressed={selected === chapter.id}
              onClick={() => onSelect(chapter)}
            >
              <span className="explorer-service-number">{chapter.number}</span>
              <Icon size={16} aria-hidden="true" />
              <span>{chapter.label}</span>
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
    <aside className="explorer-info-panel" aria-live="polite">
      <span className="sr-only" role="status">
        Step {step} of 6: {chapter?.label ?? "Overview"}
      </span>
      {chapter ? (
        <>
          <div className="explorer-info-kicker">
            <span>{chapter.number}</span>
            <span>{chapter.label}</span>
          </div>
          <h3>{chapter.heading}</h3>
          <p className="explorer-info-description">{chapter.description}</p>
          <p className="explorer-capability-label">Service capabilities</p>
          <ul className="explorer-info-capabilities">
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
            className="explorer-details-link"
          >
            View service details <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </>
      ) : (
        <>
          <div className="explorer-info-kicker">
            <span>01 — 06</span>
            <span>Connected expertise</span>
          </div>
          <h3>Every building works as one.</h3>
          <p className="explorer-info-description">
            Explore the systems that support comfort, safety and everyday performance in a space.
            Select a service to see its place in the building.
          </p>
          <p className="explorer-capability-label">Six connected services</p>
          <ul className="explorer-info-capabilities">
            {explorerChapters.slice(0, 3).map((item) => (
              <li key={item.id}>
                <Check size={15} aria-hidden="true" />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="explorer-illustration-note">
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
    <div className="explorer-controls">
      <button
        type="button"
        className="explorer-control-button"
        onClick={onReset}
        title="Explore building"
      >
        <Building2 size={16} aria-hidden="true" />
        <span className="explorer-control-label">Explore building</span>
      </button>
      <label className="explorer-floor-control">
        <span className="explorer-floor-label">Floor</span>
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
        className="explorer-control-button"
        aria-pressed={!shell}
        onClick={onShellChange}
        title={shell ? "Hide building glazing" : "Show building glazing"}
      >
        <Eye size={16} aria-hidden="true" />
        <span className="explorer-control-label">Glazing</span>
      </button>
      <button
        type="button"
        className="explorer-control-button"
        aria-pressed={exploded}
        onClick={onExplodedChange}
        title={exploded ? "Bring floors together" : "Separate building floors"}
      >
        <Layers size={16} aria-hidden="true" />
        <span className="explorer-control-label">Separate floors</span>
      </button>
      <button
        type="button"
        className="explorer-control-button"
        aria-pressed={isolate}
        disabled={!hasSelection}
        onClick={onIsolateChange}
        title={hasSelection ? "Isolate selected system" : "Select a system to isolate it"}
      >
        <Focus size={16} aria-hidden="true" />
        <span className="explorer-control-label">Isolate system</span>
      </button>
      <button
        type="button"
        className="explorer-control-button explorer-reset-button"
        onClick={onReset}
        title="Reset camera"
      >
        <RotateCcw size={16} aria-hidden="true" />
        <span className="explorer-control-label">Reset camera</span>
      </button>
    </div>
  );
}

function BuildingFallback() {
  return (
    <div className="explorer-static-fallback" data-testid="building-static-fallback">
      <img
        src={buildingCutaway}
        alt="Illustrative cutaway of a modern building with visible HVAC, plumbing and electrical systems"
        loading="lazy"
        width="1472"
        height="960"
      />
      <span>Illustrative cutaway · Static view</span>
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
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const { step, progress } = useScrollSteps(scrollWrapperRef, 7);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 701px)");
    const updateSupport = () => setCanUse3d(desktop.matches && webglAvailable());
    updateSupport();
    desktop.addEventListener("change", updateSupport);
    return () => desktop.removeEventListener("change", updateSupport);
  }, []);

  const selectedChapter =
    explorerChapters.find((chapter) => chapter.id === selectedChapterId) ?? null;
  const selectedModelSystem = selectedChapter?.modelSystem ?? "";
  const handleSceneError = useCallback((error: unknown) => {
    console.error("The building model failed to compile.", error);
    setCanUse3d(false);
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

    const rect = wrapper.getBoundingClientRect();
    const travel = Math.max(0, rect.height - window.innerHeight);
    const top = rect.top + window.scrollY + (nextStep / 6) * travel;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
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
  }, []);

  return (
    <div className="building-explorer" data-selected-system={selectedModelSystem}>
      <div ref={scrollWrapperRef} className="explorer-scroll-wrapper">
        <div className="explorer-sticky-stage">
          <div className="explorer-workspace">
            <ServiceNavigation
              selected={selectedChapterId}
              progress={progress}
              onSelect={(chapter) => {
                selectChapter(chapter);
                scrollToStep(explorerChapters.indexOf(chapter) + 1);
              }}
            />
            <div className="explorer-visual-column">
              <div className="building-view explorer-model-frame" data-testid="building-viewer">
                {canUse3d ? (
                  <ClientOnly fallback={<BuildingFallback />}>
                    <SceneBoundary
                      fallback={<BuildingFallback />}
                      onFailure={() => setCanUse3d(false)}
                    >
                      <Suspense
                        fallback={
                          <div className="explorer-loading">Preparing architectural view…</div>
                        }
                      >
                        <Scene
                          selected={selectedModelSystem}
                          onSelect={selectModelSystem}
                          exploded={exploded}
                          isolate={isolate}
                          shell={shell}
                          floor={floor}
                          zoom={zoom}
                          view={selectedModelSystem ? "focus" : "overview"}
                          reset={reset}
                          scrollDriven
                          onSceneError={handleSceneError}
                        />
                      </Suspense>
                    </SceneBoundary>
                  </ClientOnly>
                ) : (
                  <BuildingFallback />
                )}
                <div className="explorer-model-overlay">
                  <span>ECONEX / BUILDING SYSTEMS</span>
                  <span>
                    <i />
                    {canUse3d ? "INTERACTIVE 3D" : "ILLUSTRATIVE CUTAWAY"}
                  </span>
                  <span className="explorer-step-counter">
                    {step === 0 ? "01" : String(step).padStart(2, "0")} / 06
                  </span>
                  {step === 0 && <span className="explorer-scroll-hint">Scroll to explore</span>}
                </div>
              </div>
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
              <div className="explorer-tour-footer">
                <button type="button" className="explorer-tour-skip" onClick={skipTour}>
                  <ArrowUpRight size={15} aria-hidden="true" />
                  Skip the tour
                </button>
                <p className="explorer-disclaimer">
                  This interactive visualization is illustrative and is not a certified engineering
                  design.
                </p>
              </div>
            </div>
            <SystemInformationPanel
              key={selectedChapter?.id ?? "overview"}
              chapter={selectedChapter}
              step={step}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
