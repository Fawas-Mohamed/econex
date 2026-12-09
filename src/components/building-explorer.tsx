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
import { ArrowUpRight, Check, Eye, Focus, Layers, RotateCcw } from "lucide-react";
import { buildingSystems, type SystemId } from "../lib/building-systems";
import { explorerChapters } from "../lib/explorer-chapters";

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

function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!context) return false;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

const hotspotPositions: Record<SystemId, [number, number]> = {
  "hvac-air-conditioning": [86, 72],
  plumbing: [16, 46],
  electrical: [52, 66],
  ventilation: [52, 18],
};

function Schematic({
  selected,
  onSelect,
}: {
  selected: SystemId | null;
  onSelect: (system: SystemId) => void;
}) {
  return (
    <div
      className="schematic"
      data-testid="building-schematic"
      data-selected-system={selected ?? ""}
    >
      <svg viewBox="0 0 400 260" role="img" aria-label="Illustrative building systems schematic">
        <path d="M35 226h330M57 226V54l143-32 143 32v172M57 140h286" className="sch-arch" />
        <path
          d="M72 120h256M72 208h256M104 72v47M160 72v47M240 72v47M296 72v47"
          className="sch-window"
        />
        <g
          className={`schematic-route ${selected === "plumbing" ? "selected" : ""}`}
          aria-label="Water supply and drainage routes"
        >
          <path d="M78 215V65M91 215V65M78 132h75M91 205h75" className="sch-plumbing" />
        </g>
        <g
          className={`schematic-route ${selected === "electrical" ? "selected" : ""}`}
          aria-label="Electrical distribution routes"
        >
          <path
            d="M200 207V53M200 111h104M200 190h104M304 111v-28M304 190v-28"
            className="sch-electrical"
          />
          <rect x="181" y="192" width="38" height="28" rx="2" className="sch-panel" />
        </g>
        <g
          className={`schematic-route ${selected === "ventilation" ? "selected" : ""}`}
          aria-label="Ventilation routes"
        >
          <path
            d="M105 65h190M105 151h190M200 25v40M125 151v-20M275 151v-20"
            className="sch-ventilation"
          />
        </g>
        <g
          className={`schematic-route ${selected === "hvac-air-conditioning" ? "selected" : ""}`}
          aria-label="Air conditioning routes"
        >
          <path d="M351 210h-25v-82h-39M326 210V57h-31" className="sch-hvac" />
          <rect x="340" y="192" width="34" height="25" rx="3" className="sch-hvac-fill" />
        </g>
      </svg>
      {buildingSystems.map((system) => (
        <button
          key={system.id}
          type="button"
          style={{
            left: `${hotspotPositions[system.id][0]}%`,
            top: `${hotspotPositions[system.id][1]}%`,
          }}
          className={`scene-hotspot ${selected === system.id ? "selected" : ""}`}
          aria-label={`Inspect ${system.label} system`}
          aria-pressed={selected === system.id}
          onClick={() => onSelect(system.id)}
        >
          <span className={`system-dot system-${system.id}`} />
          {system.number}
          <span className="hotspot-name">{system.label}</span>
        </button>
      ))}
    </div>
  );
}

export function BuildingExplorer() {
  const [activeChapterId, setActiveChapterId] = useState(explorerChapters[0]!.id);
  const [previewChapterId, setPreviewChapterId] = useState<string | null>(null);
  const [canUse3d, setCanUse3d] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [isolate, setIsolate] = useState(false);
  const [shell, setShell] = useState(true);
  const [reset, setReset] = useState(0);
  const activeChapterRef = useRef(activeChapterId);
  const explorerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 701px)");
    const updateSupport = () => setCanUse3d(desktop.matches && webglAvailable());
    updateSupport();
    desktop.addEventListener("change", updateSupport);
    return () => desktop.removeEventListener("change", updateSupport);
  }, []);

  useEffect(() => {
    const root = explorerRef.current;
    if (!root) return;

    const chapters = [...root.querySelectorAll<HTMLElement>(".explorer-chapter")];
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(
                a.boundingClientRect.top + a.boundingClientRect.height / 2 - window.innerHeight / 2,
              ) -
              Math.abs(
                b.boundingClientRect.top + b.boundingClientRect.height / 2 - window.innerHeight / 2,
              ),
          );
        const nextId = visible[0]?.target.getAttribute("data-chapter-id");
        if (nextId && nextId !== activeChapterRef.current) {
          activeChapterRef.current = nextId;
          setActiveChapterId(nextId);
        }
      },
      { rootMargin: "-30% 0px -30% 0px", threshold: 0 },
    );

    chapters.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  const activeChapter =
    explorerChapters.find((chapter) => chapter.id === activeChapterId) ?? explorerChapters[0]!;
  const displayedChapter =
    explorerChapters.find((chapter) => chapter.id === (previewChapterId ?? activeChapterId)) ??
    activeChapter;
  const selectedModelSystem = displayedChapter.modelSystem;
  const selectedSystem = selectedModelSystem
    ? (buildingSystems.find((system) => system.id === selectedModelSystem) ?? null)
    : null;
  const currentServiceId = selectedSystem?.id ?? "";
  const handleSceneError = useCallback((error: unknown) => {
    console.error("The building model failed to compile.", error);
    setCanUse3d(false);
  }, []);

  const focusChapter = useCallback((chapterId: string) => {
    const chapter = explorerChapters.find((item) => item.id === chapterId);
    if (!chapter) return;
    activeChapterRef.current = chapter.id;
    setActiveChapterId(chapter.id);
    setPreviewChapterId(null);
    const target = document.getElementById(`explorer-chapter-${chapter.id}`);
    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center",
    });
  }, []);

  const selectModelSystem = useCallback(
    (system: SystemId) => {
      const chapter = explorerChapters.find((item) => item.modelSystem === system);
      if (chapter) focusChapter(chapter.id);
    },
    [focusChapter],
  );

  const schematic = <Schematic selected={selectedModelSystem} onSelect={selectModelSystem} />;

  return (
    <div className="explorer-experience" ref={explorerRef} data-active-chapter={activeChapter.id}>
      <div className="explorer-viewer-column">
        <div className="explorer-viewer-sticky">
          <div className="building-view">
            {canUse3d ? (
              <ClientOnly fallback={schematic}>
                <SceneBoundary fallback={schematic} onFailure={() => setCanUse3d(false)}>
                  <Suspense
                    fallback={<div className="scene-loading">Preparing building view…</div>}
                  >
                    <Scene
                      selected={currentServiceId}
                      onSelect={(id) => {
                        const system = buildingSystems.find((item) => item.id === id);
                        if (system) selectModelSystem(system.id);
                      }}
                      exploded={exploded}
                      isolate={isolate}
                      shell={shell}
                      view={selectedSystem ? "focus" : "overview"}
                      reset={reset}
                      onSceneError={handleSceneError}
                    />
                  </Suspense>
                </SceneBoundary>
              </ClientOnly>
            ) : (
              schematic
            )}

            <div className="building-view-caption">
              <span className="building-tag">ECONEX / BUILDING SYSTEMS</span>
              <span className="building-model-status">
                <span className="building-status-dot" />
                {canUse3d ? "INTERACTIVE 3D MODEL" : "INTERACTIVE 2D SCHEMATIC"}
              </span>
            </div>

            {canUse3d && (
              <div className="scene-toolbar" role="toolbar" aria-label="Building model controls">
                <button
                  type="button"
                  aria-pressed={exploded}
                  onClick={() => setExploded((value) => !value)}
                  title="Separate building floors"
                >
                  <Layers size={15} />
                  <span>Floors</span>
                </button>
                <button
                  type="button"
                  aria-pressed={isolate}
                  onClick={() => setIsolate((value) => !value)}
                  title="Isolate the selected system"
                >
                  <Focus size={15} />
                  <span>Isolate</span>
                </button>
                <button
                  type="button"
                  aria-pressed={!shell}
                  onClick={() => setShell((value) => !value)}
                  title={shell ? "Hide glazing" : "Show glazing"}
                >
                  <Eye size={15} />
                  <span>Glazing</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewChapterId(null);
                    setIsolate(false);
                    setExploded(false);
                    setShell(true);
                    setReset((value) => value + 1);
                  }}
                  title="Reset building view"
                >
                  <RotateCcw size={15} />
                  <span>Reset</span>
                </button>
              </div>
            )}
          </div>

          <nav className="explorer-system-nav" aria-label="Building systems">
            {explorerChapters.map((chapter) => (
              <a
                key={chapter.id}
                href={`#explorer-chapter-${chapter.id}`}
                className={`explorer-system-link ${activeChapter.id === chapter.id ? "active" : ""}`}
                aria-current={activeChapter.id === chapter.id ? "location" : undefined}
                onPointerEnter={() => setPreviewChapterId(chapter.id)}
                onPointerLeave={() => setPreviewChapterId(null)}
                onClick={() => {
                  activeChapterRef.current = chapter.id;
                  setActiveChapterId(chapter.id);
                }}
                onFocus={() => setPreviewChapterId(chapter.id)}
                onBlur={(event) => {
                  if (
                    !(event.relatedTarget instanceof Node) ||
                    !event.currentTarget.parentElement?.contains(event.relatedTarget)
                  ) {
                    setPreviewChapterId(null);
                  }
                }}
              >
                <span>{chapter.number}</span>
                <span>{chapter.label}</span>
              </a>
            ))}
          </nav>

          <p className="building-model-note">
            Illustrative architectural model. Only the four colored system routes are individually
            represented; maintenance and refrigeration return to the whole-building view.
          </p>
        </div>
      </div>

      <div className="explorer-story">
        {explorerChapters.map((chapter) => (
          <article
            key={chapter.id}
            id={`explorer-chapter-${chapter.id}`}
            className={`explorer-chapter ${activeChapter.id === chapter.id ? "active" : ""}`}
            data-chapter-id={chapter.id}
            aria-labelledby={`explorer-heading-${chapter.id}`}
          >
            <div className="explorer-chapter-content">
              <div className="explorer-chapter-meta">
                <span>{chapter.number}</span>
                <span>
                  {chapter.id === "hvac" ? "HVAC & AIR CONDITIONING" : chapter.label.toUpperCase()}
                </span>
              </div>
              <h3 id={`explorer-heading-${chapter.id}`}>{chapter.heading}</h3>
              <p className="explorer-chapter-description">{chapter.description}</p>
              <ul className="explorer-capabilities">
                {chapter.capabilities.map((capability) => (
                  <li key={capability}>
                    <Check size={15} aria-hidden="true" />
                    {capability}
                  </li>
                ))}
              </ul>
              {chapter.modelNote && (
                <p className="explorer-model-limitation">{chapter.modelNote}</p>
              )}
              <div className="explorer-chapter-footer">
                <span className="explorer-selection-indicator">
                  <span className="building-status-dot" />
                  {activeChapter.id === chapter.id ? "CURRENT SYSTEM" : "SYSTEM CHAPTER"}
                </span>
                <Link
                  to="/services/$slug"
                  params={{ slug: chapter.serviceSlug }}
                  className="text-link explorer-service-link"
                >
                  Explore this service <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
