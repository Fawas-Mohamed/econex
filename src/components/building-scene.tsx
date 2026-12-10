import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { BoxGeometry, CylinderGeometry, Quaternion, TOUCH, Vector3, type Mesh } from "three";
import type { OrbitControls as Controls } from "three-stdlib";
import {
  buildingSystems,
  floorTarget,
  getSystem,
  floorOffset,
  systemVisible,
  OVERVIEW_CAMERA,
  OVERVIEW_TARGET,
  type SystemId,
  type FloorSelection,
  type Point3,
} from "../lib/building-systems";
type SceneColor =
  | "concrete"
  | "wall"
  | "frame"
  | "wood"
  | "glass"
  | "ground"
  | "dark"
  | "water"
  | "drain"
  | "power"
  | "air"
  | "returnAir"
  | "cool";
type SceneColors = Record<SceneColor, string>;
type SystemHighlight = { hasSelection: boolean; selected: boolean };
const DEFAULT_COLORS: SceneColors = {
  concrete: "#cad6d2",
  wall: "#76928b",
  frame: "#365a52",
  wood: "#aa8060",
  glass: "#80a9a0",
  ground: "#163d33",
  dark: "#123c34",
  water: "#4ca9ed",
  drain: "#547785",
  power: "#f4bc58",
  air: "#ae95ed",
  returnAir: "#668bd6",
  cool: "#23cbb4",
};
const SCENE_COLOR_KEYS = [
  "concrete",
  "wall",
  "frame",
  "wood",
  "glass",
  "ground",
  "dark",
  "water",
  "drain",
  "power",
  "air",
  "returnAir",
  "cool",
] as const satisfies readonly SceneColor[];
const SCENE_COLOR_VARIABLES: Record<SceneColor, string> = {
  concrete: "--scene-concrete",
  wall: "--scene-wall",
  frame: "--scene-frame",
  wood: "--scene-wood",
  glass: "--scene-glass",
  ground: "--scene-ground",
  dark: "--scene-dark",
  water: "--scene-water",
  drain: "--scene-drain",
  power: "--scene-power",
  air: "--scene-air",
  returnAir: "--scene-return-air",
  cool: "--scene-cool",
};
const SceneColorsContext = createContext<SceneColors>(DEFAULT_COLORS);
const SystemHighlightContext = createContext<SystemHighlight>({
  hasSelection: false,
  selected: false,
});
const FloorOpacityContext = createContext(1);
function useSceneColors() {
  return useContext(SceneColorsContext);
}
function useThemeColors() {
  const [colors, setColors] = useState(DEFAULT_COLORS);
  useEffect(() => {
    const update = () => {
      const style = getComputedStyle(document.documentElement);
      const next = { ...DEFAULT_COLORS };
      for (const key of SCENE_COLOR_KEYS) {
        const value = style.getPropertyValue(SCENE_COLOR_VARIABLES[key]).trim();
        if (value) next[key] = value;
      }
      setColors((current) =>
        SCENE_COLOR_KEYS.every((key) => current[key] === next[key]) ? current : next,
      );
    };
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    update();
    return () => observer.disconnect();
  }, []);
  return colors;
}
const BOX_GEOMETRY = new BoxGeometry(1, 1, 1);
const PIPE_GEOMETRY = new CylinderGeometry(1, 1, 1, 8);
function Block({
  p,
  size,
  color,
  opacity = 1,
}: {
  p: Point3;
  size: Point3;
  color?: string;
  opacity?: number;
}) {
  const colors = useSceneColors();
  const highlight = useContext(SystemHighlightContext);
  const floorOpacity = useContext(FloorOpacityContext);
  const renderedOpacity = Math.min(
    highlight.hasSelection && !highlight.selected ? 0.24 : 1,
    opacity * floorOpacity,
  );
  const renderedColor =
    highlight.hasSelection && !highlight.selected ? colors.concrete : (color ?? colors.concrete);
  return (
    <mesh position={p} scale={size} geometry={BOX_GEOMETRY} dispose={null}>
      <meshStandardMaterial
        color={renderedColor}
        emissive={highlight.selected ? (color ?? colors.cool) : "#000000"}
        emissiveIntensity={highlight.selected ? 0.1 : 0}
        roughness={0.72}
        transparent={renderedOpacity < 1}
        opacity={renderedOpacity}
        depthWrite={renderedOpacity === 1}
      />
    </mesh>
  );
}
function Pipe({
  points,
  color,
  radius = 0.035,
  selected = false,
}: {
  points: Point3[];
  color: string;
  radius?: number;
  selected?: boolean;
}) {
  const highlight = useContext(SystemHighlightContext);
  const renderedOpacity = highlight.hasSelection && !highlight.selected ? 0.2 : 1;
  const segments = useMemo(
    () =>
      points.slice(1).map((end, i) => {
        const start = new Vector3(...points[i]!);
        const b = new Vector3(...end);
        const d = b.clone().sub(start);
        return {
          p: start.add(b).multiplyScalar(0.5),
          q: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize()),
          length: d.length(),
        };
      }),
    [points],
  );
  return (
    <group>
      {segments.map((s, i) => (
        <mesh
          key={i}
          position={s.p}
          quaternion={s.q}
          scale={[radius, s.length, radius]}
          geometry={PIPE_GEOMETRY}
          dispose={null}
        >
          <meshStandardMaterial
            color={highlight.hasSelection && !highlight.selected ? "#8b9994" : color}
            emissive={highlight.selected || selected ? color : "#000000"}
            emissiveIntensity={highlight.selected || selected ? 0.28 : 0}
            transparent={renderedOpacity < 1}
            opacity={renderedOpacity}
            depthWrite={renderedOpacity === 1}
            roughness={0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

function FlowPulse({
  points,
  color,
  active,
  quality,
}: {
  points: Point3[];
  color: string;
  active: boolean;
  quality: "high" | "mobile";
}) {
  const mesh = useRef<Mesh>(null);
  const { invalidate } = useThree();
  const [reducedMotion, setReducedMotion] = useState(false);
  const path = useMemo(() => points.map((point) => new Vector3(...point)), [points]);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useFrame(({ clock }) => {
    if (quality === "mobile" || !active || !mesh.current || path.length < 2) return;
    if (reducedMotion) {
      mesh.current.position.copy(path[0]!);
      return;
    }
    const progress = (clock.elapsedTime * 0.32) % (path.length - 1);
    const index = Math.min(Math.floor(progress), path.length - 2);
    mesh.current.position.lerpVectors(path[index]!, path[index + 1]!, progress - index);
    invalidate();
  });

  if (quality === "mobile" || !active) return null;
  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[0.07, 8, 8]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.75} />
    </mesh>
  );
}
function System({
  id,
  selected,
  isolate,
  children,
  onSelect,
}: {
  id: SystemId;
  selected: SystemId | "";
  isolate: boolean;
  children: React.ReactNode;
  onSelect: (s: SystemId) => void;
}) {
  if (!systemVisible(id, selected, isolate)) return null;
  return (
    <SystemHighlightContext.Provider
      value={{ hasSelection: selected !== "", selected: id === selected }}
    >
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelect(id);
        }}
      >
        {children}
      </group>
    </SystemHighlightContext.Provider>
  );
}
function Architecture({
  exploded,
  shell,
  floor,
}: {
  exploded: boolean;
  shell: boolean;
  floor: FloorSelection;
}) {
  const COLORS = useSceneColors();
  const selectedFloor =
    floor === "ground" ? 0 : floor === "first" ? 1 : floor === "second" ? 2 : null;
  return (
    <group>
      <Block p={[0, -0.31, 0]} size={[7.6, 0.3, 5.2]} color={COLORS.ground} />
      <Block p={[0, -0.1, 0]} size={[6.05, 0.12, 4.2]} color={COLORS.concrete} />
      <Block p={[0, -0.02, 0]} size={[5.8, 0.08, 3.9]} color={COLORS.wood} />
      {[0, 1, 2].map((f) => {
        const y = f * 1.8 + floorOffset(f, exploded);
        return (
          <FloorOpacityContext.Provider
            key={f}
            value={selectedFloor === null || selectedFloor === f ? 1 : 0.12}
          >
            <group position={[0, y, 0]}>
              <Block p={[0, 0, 0]} size={[5.55, 0.16, 3.75]} />
              {[-2.4, 2.4].map((x) =>
                [-1.55, 1.55].map((z) => (
                  <Block
                    key={`${x}${z}`}
                    p={[x, 0.85, z]}
                    size={[0.13, 1.7, 0.13]}
                    color={COLORS.frame}
                  />
                )),
              )}
              <Block p={[0, 0.83, -1.68]} size={[5.05, 1.55, 0.14]} color={COLORS.wall} />
              <Block p={[-2.5, 0.83, 0]} size={[0.14, 1.55, 3.3]} color={COLORS.wall} />
              <Block p={[-0.82, 0.72, -0.72]} size={[0.1, 1.35, 1.8]} color={COLORS.wall} />
              <Block p={[-0.82, 1.45, 0.25]} size={[0.1, 0.24, 1.55]} color={COLORS.wall} />
              <Block p={[0.15, 0.12, -0.55]} size={[1.65, 0.035, 1.55]} color={COLORS.concrete} />
              {shell && (
                <>
                  <Block
                    p={[2.5, 0.83, 0]}
                    size={[0.035, 1.5, 3.25]}
                    color={COLORS.glass}
                    opacity={0.16}
                  />
                  <Block
                    p={[0, 0.83, 1.65]}
                    size={[4.95, 1.5, 0.04]}
                    color={COLORS.glass}
                    opacity={0.14}
                  />
                  {[-1.65, 0, 1.65].map((x) => (
                    <Block
                      key={x}
                      p={[x, 0.83, 1.65]}
                      size={[0.055, 1.55, 0.055]}
                      color={COLORS.frame}
                    />
                  ))}
                  {[0.18, 1.45].map((yBand) => (
                    <Block
                      key={yBand}
                      p={[0, yBand, 1.65]}
                      size={[4.98, 0.045, 0.05]}
                      color={COLORS.frame}
                    />
                  ))}
                  <Block p={[2.5, 0.83, -0.1]} size={[0.06, 1.55, 0.06]} color={COLORS.frame} />
                </>
              )}
              <Block p={[1.25, 0.22, 0.58]} size={[1.05, 0.22, 0.48]} color={COLORS.wood} />
              <Block p={[1.25, 0.47, 0.38]} size={[1.05, 0.34, 0.12]} color={COLORS.wood} />
              <Block p={[0.55, 0.3, 0.58]} size={[0.12, 0.34, 0.48]} color={COLORS.frame} />
              <Block p={[-1.62, 0.3, -0.9]} size={[0.85, 0.16, 0.92]} color={COLORS.wood} />
              <Block p={[-1.62, 0.4, -1.02]} size={[0.78, 0.1, 0.58]} color={COLORS.concrete} />
              <Block p={[-0.4, 0.38, 0.05]} size={[0.95, 0.1, 0.7]} color={COLORS.wood} />
              {[-0.72, -0.08].map((x) => (
                <Block key={x} p={[x, 0.18, 0.05]} size={[0.06, 0.3, 0.06]} color={COLORS.frame} />
              ))}
            </group>
          </FloorOpacityContext.Provider>
        );
      })}
      <FloorOpacityContext.Provider value={floor === "all" || floor === "roof" ? 1 : 0.12}>
        <group position={[0, 5.4 + floorOffset(3, exploded), 0]}>
          <Block p={[0, 0, 0]} size={[5.9, 0.2, 4.05]} color={COLORS.concrete} />
          <Block p={[0, 0.13, 0]} size={[5.55, 0.08, 3.75]} color={COLORS.frame} />
          {[-1.8, -0.9, 0, 0.9, 1.8].map((x) => (
            <Block key={x} p={[x, 0.4, -0.9]} size={[0.07, 0.48, 1.55]} color={COLORS.wood} />
          ))}
          <Block p={[0, 0.64, -0.9]} size={[4.0, 0.07, 1.65]} color={COLORS.wood} />
        </group>
      </FloorOpacityContext.Provider>
      <Block p={[0, -0.015, 2.23]} size={[5.2, 0.08, 0.62]} color={COLORS.frame} />
      {Array.from({ length: 5 }, (_, i) => (
        <Block
          key={i}
          p={[-1.7, -0.2 + i * 0.045, 2.05 + i * 0.12]}
          size={[0.62, 0.045, 0.18]}
          color={COLORS.concrete}
        />
      ))}
    </group>
  );
}
function Systems({
  selected,
  isolate,
  exploded,
  onSelect,
  quality,
}: {
  selected: SystemId | "";
  isolate: boolean;
  exploded: boolean;
  onSelect: (s: SystemId) => void;
  quality: "high" | "mobile";
}) {
  const COLORS = useSceneColors();
  const offset = floorOffset(2, exploded);
  const roof = 5.4 + floorOffset(3, exploded);
  return (
    <>
      <System id="hvac-air-conditioning" {...{ selected, isolate, onSelect }}>
        <Block p={[3, roof + 0.04, 0.85]} size={[0.95, 0.08, 0.72]} color={COLORS.frame} />
        <Block p={[3, roof + 0.5, 0.85]} size={[0.82, 0.82, 0.58]} color={COLORS.cool} />
        <mesh position={[3, roof + 0.5, 1.148]}>
          <torusGeometry args={[0.23, 0.025, 6, 20]} />
          <meshStandardMaterial color={COLORS.dark} />
        </mesh>
        <mesh position={[3, roof + 0.5, 1.15]}>
          <circleGeometry args={[0.19, 20]} />
          <meshStandardMaterial color={COLORS.frame} />
        </mesh>
        {[-0.12, 0, 0.12].map((x) => (
          <Block
            key={x}
            p={[3 + x, roof + 0.5, 1.16]}
            size={[0.025, 0.3, 0.025]}
            color={COLORS.cool}
          />
        ))}
        {[0.38, 0.5, 0.62].map((y) => (
          <Block key={y} p={[3, roof + y, 1.15]} size={[0.34, 0.018, 0.025]} color={COLORS.cool} />
        ))}
        {[0, 1, 2].map((f) => {
          const y = f * 1.8 + floorOffset(f, exploded);
          const routeY = y + 1.42;
          const route: Point3[] = [
            [2.7, roof + 0.35, 1.05],
            [2.7, routeY, 1.05],
            [2.7, routeY, -1.4],
            [1.76, routeY, -1.4],
          ];
          return (
            <group key={f}>
              <Block p={[1.3, routeY, -1.48]} size={[0.92, 0.25, 0.24]} color={COLORS.cool} />
              {[-0.28, -0.14, 0, 0.14, 0.28].map((x) => (
                <Block
                  key={x}
                  p={[1.3 + x, routeY, -1.345]}
                  size={[0.035, 0.15, 0.018]}
                  color={COLORS.dark}
                />
              ))}
              <Pipe
                points={route}
                color={COLORS.cool}
                radius={0.026}
                selected={selected === "hvac-air-conditioning"}
              />
              <Pipe
                points={[
                  [2.82, roof + 0.35, 1.05],
                  [2.82, routeY - 0.08, 1.05],
                  [2.82, routeY - 0.08, -1.28],
                  [1.76, routeY - 0.08, -1.28],
                ]}
                color={COLORS.frame}
                radius={0.02}
              />
              <FlowPulse
                points={route}
                color={COLORS.cool}
                active={selected === "hvac-air-conditioning"}
                quality={quality}
              />
              {[0, 1, 2].map((i) => (
                <mesh
                  key={i}
                  position={[1.02 + i * 0.25, y + 1.12, -1.2]}
                  rotation={[Math.PI, 0, 0]}
                >
                  <coneGeometry args={[0.045, 0.16, 5]} />
                  <meshStandardMaterial color={COLORS.cool} />
                </mesh>
              ))}
            </group>
          );
        })}
      </System>
      <System id="plumbing" {...{ selected, isolate, onSelect }}>
        <Pipe
          points={[
            [-2.05, 0.08, 1.55],
            [-2.05, 5.12 + offset, 1.55],
          ]}
          color={COLORS.water}
          radius={0.05}
          selected={selected === "plumbing"}
        />
        <Pipe
          points={[
            [-1.82, 0.08, 1.35],
            [-1.82, 5.16 + offset, 1.35],
          ]}
          color={COLORS.drain}
          radius={0.065}
        />
        <FlowPulse
          points={[
            [-2.05, 0.08, 1.55],
            [-2.05, 5.12 + offset, 1.55],
          ]}
          color={COLORS.water}
          active={selected === "plumbing"}
          quality={quality}
        />
        {[0, 1, 2].map((f) => {
          const y = f * 1.8 + floorOffset(f, exploded);
          const branch: Point3[] = [
            [-2.05, y + 0.92, 1.55],
            [-2.05, y + 0.92, -0.62],
            [-1.55, y + 0.92, -0.62],
            [-1.55, y + 0.72, -0.62],
          ];
          return (
            <group key={f}>
              <Pipe points={branch} color={COLORS.water} selected={selected === "plumbing"} />
              <FlowPulse
                points={branch}
                color={COLORS.water}
                active={selected === "plumbing"}
                quality={quality}
              />
              <Pipe
                points={[
                  [-1.55, y + 0.68, -0.62],
                  [-1.82, y + 0.68, -0.62],
                  [-1.82, y + 0.35, 1.35],
                ]}
                color={COLORS.drain}
                radius={0.06}
              />
              <Block
                p={[-1.55, y + 0.72, -0.62]}
                size={[0.48, 0.08, 0.34]}
                color={COLORS.concrete}
              />
              <Block p={[-1.55, y + 0.78, -0.62]} size={[0.3, 0.06, 0.2]} color={COLORS.water} />
              <Pipe
                points={[
                  [-1.58, y + 0.84, -0.62],
                  [-1.58, y + 1.02, -0.62],
                ]}
                color={COLORS.frame}
                radius={0.025}
              />
              <Block p={[-2.05, y + 0.87, 1.55]} size={[0.12, 0.13, 0.12]} color={COLORS.water} />
            </group>
          );
        })}
      </System>
      <System id="electrical" {...{ selected, isolate, onSelect }}>
        <Block p={[0.2, 0.82, 1.55]} size={[0.58, 0.72, 0.15]} color={COLORS.frame} />
        <Block p={[0.2, 0.82, 1.64]} size={[0.4, 0.54, 0.05]} color={COLORS.power} />
        {[-0.1, 0.05, 0.2, 0.35].map((x) => (
          <Block key={x} p={[x, 0.85, 1.68]} size={[0.035, 0.24, 0.02]} color={COLORS.dark} />
        ))}
        <Pipe
          points={[
            [0.55, 0.9, 1.5],
            [0.55, 5.25 + offset, 1.5],
          ]}
          color={COLORS.power}
          radius={0.03}
          selected={selected === "electrical"}
        />
        <FlowPulse
          points={[
            [0.55, 0.9, 1.5],
            [0.55, 5.25 + offset, 1.5],
          ]}
          color={COLORS.power}
          active={selected === "electrical"}
          quality={quality}
        />
        {[0, 1, 2].map((f) => {
          const y = f * 1.8 + floorOffset(f, exploded);
          const circuitY = y + 1.52;
          const circuit: Point3[] = [
            [0.55, circuitY, 1.5],
            [0.55, circuitY, 0.12],
            [-1.3, circuitY, 0.12],
            [-1.3, circuitY, -0.8],
          ];
          return (
            <group key={f}>
              <Pipe
                points={circuit}
                color={COLORS.power}
                radius={0.027}
                selected={selected === "electrical"}
              />
              <FlowPulse
                points={circuit}
                color={COLORS.power}
                active={selected === "electrical"}
                quality={quality}
              />
              <Pipe
                points={[
                  [0.55, circuitY, 0.12],
                  [1.65, circuitY, 0.12],
                  [1.65, circuitY, -0.9],
                ]}
                color={COLORS.power}
                radius={0.027}
                selected={selected === "electrical"}
              />
              {[-1.3, 1.65].map((x) => (
                <group key={x}>
                  <Block p={[x, y + 1.63, -0.8]} size={[0.48, 0.06, 0.22]} color={COLORS.power} />
                  <Block p={[x, y + 1.54, 0.12]} size={[0.16, 0.12, 0.08]} color={COLORS.power} />
                </group>
              ))}
            </group>
          );
        })}
      </System>
      <System id="ventilation" {...{ selected, isolate, onSelect }}>
        <Block p={[0.72, roof + 0.38, -0.82]} size={[1.5, 0.62, 0.82]} color={COLORS.air} />
        <Block p={[0.72, roof + 0.72, -0.82]} size={[0.68, 0.12, 0.42]} color={COLORS.frame} />
        {[-0.15, 0, 0.15].map((x) => (
          <Block
            key={x}
            p={[0.72 + x, roof + 0.38, -0.39]}
            size={[0.04, 0.34, 0.02]}
            color={COLORS.dark}
          />
        ))}
        {[0, 1, 2].map((f) => {
          const y = f * 1.8 + floorOffset(f, exploded);
          const supply: Point3[] = [
            [0.15, roof + 0.12, -0.82],
            [0.15, y + 1.48, -0.82],
          ];
          const extract: Point3[] = [
            [1.05, roof + 0.12, -0.82],
            [1.05, y + 1.42, -0.82],
          ];
          return (
            <group key={f}>
              <Pipe
                points={supply}
                color={COLORS.air}
                radius={0.105}
                selected={selected === "ventilation"}
              />
              <FlowPulse
                points={supply}
                color={COLORS.air}
                active={selected === "ventilation"}
                quality={quality}
              />
              <Pipe points={extract} color={COLORS.returnAir} radius={0.085} />
              <Block p={[0.1, y + 1.47, -0.45]} size={[3.5, 0.18, 0.3]} color={COLORS.air} />
              <Block p={[0.3, y + 1.47, 0.25]} size={[0.28, 0.18, 1.3]} color={COLORS.air} />
              <Block p={[-0.9, y + 1.4, -0.3]} size={[2.0, 0.12, 0.18]} color={COLORS.returnAir} />
              {[-1, 1.3].map((x) => (
                <group key={x}>
                  <Block p={[x, y + 1.34, -0.45]} size={[0.34, 0.07, 0.34]} color={COLORS.air} />
                  {[-0.1, 0, 0.1].map((z) => (
                    <Block
                      key={z}
                      p={[x, y + 1.29, -0.45 + z]}
                      size={[0.26, 0.018, 0.025]}
                      color={COLORS.dark}
                    />
                  ))}
                </group>
              ))}
            </group>
          );
        })}
      </System>
      <System id="building-maintenance" {...{ selected, isolate, onSelect }}>
        {[0, 1, 2].map((f) => {
          const y = f * 1.8 + floorOffset(f, exploded);
          return (
            <group key={f}>
              <Block p={[2.15, y + 1.26, 1.82]} size={[0.26, 0.26, 0.12]} color={COLORS.cool} />
              <mesh position={[2.15, y + 1.26, 1.9]}>
                <torusGeometry args={[0.22, 0.025, 6, 20]} />
                <meshStandardMaterial
                  color={COLORS.cool}
                  emissive={selected === "building-maintenance" ? COLORS.cool : "#000000"}
                  emissiveIntensity={selected === "building-maintenance" ? 0.35 : 0}
                />
              </mesh>
            </group>
          );
        })}
        <FlowPulse
          points={[
            [2.15, 1.26, 1.9],
            [2.15, 3.06 + floorOffset(1, exploded), 1.9],
            [2.15, 4.86 + floorOffset(2, exploded), 1.9],
          ]}
          color={COLORS.cool}
          active={selected === "building-maintenance"}
          quality={quality}
        />
      </System>
      <System id="refrigeration" {...{ selected, isolate, onSelect }}>
        <Block p={[-2.35, 0.24, -2.02]} size={[1.0, 0.48, 0.72]} color={COLORS.frame} />
        <Block p={[-2.35, 0.68, -2.02]} size={[0.82, 0.4, 0.58]} color={COLORS.cool} />
        <mesh position={[-2.35, 0.68, -1.72]}>
          <torusGeometry args={[0.16, 0.022, 6, 18]} />
          <meshStandardMaterial color={COLORS.dark} />
        </mesh>
        <Block p={[-1.42, 0.82, -0.75]} size={[0.74, 1.1, 0.86]} color={COLORS.wall} />
        <Block
          p={[-1.42, 0.82, -0.28]}
          size={[0.66, 0.98, 0.08]}
          color={COLORS.glass}
          opacity={0.28}
        />
        <Pipe
          points={[
            [-2.0, 0.82, -2.02],
            [-1.52, 0.82, -2.02],
            [-1.52, 0.82, -1.18],
            [-1.52, 0.82, -0.75],
          ]}
          color={COLORS.cool}
          radius={0.045}
          selected={selected === "refrigeration"}
        />
        <Pipe
          points={[
            [-2.0, 0.62, -2.02],
            [-1.68, 0.62, -2.02],
            [-1.68, 0.62, -1.18],
            [-1.68, 0.62, -0.75],
          ]}
          color={COLORS.returnAir}
          radius={0.035}
        />
        <FlowPulse
          points={[
            [-2.0, 0.82, -2.02],
            [-1.52, 0.82, -2.02],
            [-1.52, 0.82, -1.18],
            [-1.52, 0.82, -0.75],
          ]}
          color={COLORS.cool}
          active={selected === "refrigeration"}
          quality={quality}
        />
      </System>
    </>
  );
}
function CameraRig({
  selected,
  view,
  reset,
  exploded,
  floor,
  zoom,
  scrollDriven,
  autoRotate,
  quality,
  onInteraction,
  onSettled,
  onSceneError,
}: {
  selected: SystemId | "";
  view: "overview" | "focus";
  reset: number;
  exploded: boolean;
  floor: FloorSelection;
  zoom: number;
  scrollDriven?: boolean;
  autoRotate?: boolean;
  quality: "high" | "mobile";
  onInteraction: () => void;
  onSettled: (state?: "moving" | "settled") => void;
  onSceneError: (error: unknown) => void;
}) {
  const controls = useRef<Controls>(null);
  const [interacted, setInteracted] = useState(false);
  const { camera, invalidate, gl, scene } = useThree();
  const destination = useRef(new Vector3(...OVERVIEW_CAMERA));
  const target = useRef(new Vector3(...OVERVIEW_TARGET));
  const moving = useRef(false);
  const reduced = useRef(false);
  const settle = useRef(onSettled);
  settle.current = onSettled;
  useEffect(() => {
    reduced.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const config = view === "focus" ? getSystem(selected) : undefined;
    const roofOffset =
      view === "focus" &&
      exploded &&
      (selected === "ventilation" ||
        selected === "hvac-air-conditioning" ||
        selected === "building-maintenance")
        ? floorOffset(selected === "building-maintenance" ? 1 : 3, true)
        : 0;
    destination.current.set(...(config?.camera ?? OVERVIEW_CAMERA));
    destination.current.y += roofOffset;
    target.current.set(...(config?.target ?? OVERVIEW_TARGET));
    target.current.y += roofOffset;
    const selectedFloorTarget = floorTarget(floor);
    if (selectedFloorTarget !== null) {
      const selectedFloorIndex =
        floor === "ground" ? 0 : floor === "first" ? 1 : floor === "second" ? 2 : 3;
      const focusedFloorY =
        selectedFloorTarget + (exploded ? floorOffset(selectedFloorIndex, true) : 0);
      const shift = focusedFloorY - target.current.y;
      destination.current.y += shift;
      target.current.y = focusedFloorY;
    }
    const direction = destination.current.clone().sub(target.current).normalize();
    const distance = Math.min(
      17,
      Math.max(6, destination.current.distanceTo(target.current) - zoom * 1.15),
    );
    destination.current.copy(target.current).addScaledVector(direction, distance);
    moving.current = true;
    settle.current("moving");
    if (reduced.current) {
      camera.position.copy(destination.current);
      controls.current?.target.copy(target.current);
      controls.current?.update();
      moving.current = false;
      settle.current();
    }
    invalidate();
  }, [selected, view, reset, exploded, floor, zoom, camera, invalidate]);
  useFrame((_, dt) => {
    if (!moving.current || !controls.current) return;
    const k = 1 - Math.exp(-6 * Math.min(dt, 0.05));
    camera.position.lerp(destination.current, k);
    controls.current.target.lerp(target.current, k);
    controls.current.update();
    if (
      camera.position.distanceTo(destination.current) < 0.035 &&
      controls.current.target.distanceTo(target.current) < 0.02
    ) {
      camera.position.copy(destination.current);
      controls.current.target.copy(target.current);
      moving.current = false;
      controls.current.update();
      settle.current();
    } else invalidate();
  });
  useEffect(() => {
    const el = gl.domElement;
    const ready = () => {
      el.setAttribute("data-scene-ready", "true");
    };
    gl.compileAsync(scene, camera)
      .then(() => {
        ready();
        invalidate();
      })
      .catch((error: unknown) => {
        gl.domElement.setAttribute("data-scene-error", "true");
        onSceneError(error);
      });
  }, [gl, scene, camera, invalidate, onSceneError]);
  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableZoom={quality !== "mobile" && !scrollDriven}
      enableDamping
      dampingFactor={0.15}
      minDistance={6}
      maxDistance={17}
      minPolarAngle={0.35}
      maxPolarAngle={1.48}
      zoomSpeed={0.4}
      autoRotate={autoRotate && !interacted && !reduced.current}
      autoRotateSpeed={0.35}
      onStart={() => {
        setInteracted(true);
        moving.current = false;
        settle.current();
        if (quality === "mobile") onInteraction();
      }}
      touches={quality === "mobile" ? { ONE: TOUCH.ROTATE } : undefined}
    />
  );
}
function hotspotPoint(id: SystemId, point: Point3, exploded: boolean): Point3 {
  const floor =
    id === "ventilation" || id === "hvac-air-conditioning"
      ? 3
      : id === "building-maintenance"
        ? 1
        : 2;
  return [point[0], point[1] + floorOffset(floor, exploded), point[2]];
}
const PROJECTED = new Vector3();
function HotspotProjector({
  exploded,
  refs,
  quality,
  selected,
}: {
  exploded: boolean;
  refs: React.MutableRefObject<Record<string, HTMLButtonElement | null>>;
  quality: "high" | "mobile";
  selected: SystemId | "";
}) {
  const { camera, size } = useThree();
  useFrame(() => {
    for (const s of buildingSystems) {
      if (
        quality === "mobile" &&
        s.id !== selected &&
        s.id !== "hvac-air-conditioning" &&
        s.id !== "plumbing" &&
        s.id !== "electrical"
      ) {
        continue;
      }
      const el = refs.current[s.id];
      if (!el) continue;
      PROJECTED.set(...hotspotPoint(s.id, s.point, exploded)).project(camera);
      const visible =
        PROJECTED.z >= -1 &&
        PROJECTED.z <= 1 &&
        Math.abs(PROJECTED.x) <= 1.08 &&
        Math.abs(PROJECTED.y) <= 1.08;
      el.style.visibility = visible ? "visible" : "hidden";
      if (visible) {
        el.style.transform = `translate(${((PROJECTED.x + 1) / 2) * size.width}px, ${((1 - PROJECTED.y) / 2) * size.height}px) translate(-50%, -50%)`;
      }
    }
  });
  return null;
}

function CanvasCleanup({ quality }: { quality: "high" | "mobile" }) {
  const { gl } = useThree();
  useEffect(
    () => () => {
      if (quality !== "mobile") return;
      gl.dispose();
      gl.forceContextLoss();
    },
    [gl, quality],
  );
  return null;
}

function ContextLossHandler({ onContextLost }: { onContextLost?: () => void }) {
  const { gl } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const handleContextLost = () => onContextLost?.();
    canvas.addEventListener("webglcontextlost", handleContextLost);
    return () => canvas.removeEventListener("webglcontextlost", handleContextLost);
  }, [gl, onContextLost]);
  return null;
}
export default function BuildingScene({
  selected,
  onSelect,
  exploded,
  isolate,
  shell,
  floor,
  zoom,
  view,
  reset,
  scrollDriven,
  autoRotate = false,
  quality = "high",
  onSceneError,
  onContextLost,
  onZoomChange,
  onReady,
}: {
  selected: SystemId | "";
  onSelect: (s: SystemId) => void;
  exploded: boolean;
  isolate: boolean;
  shell: boolean;
  floor: FloorSelection;
  zoom: number;
  view: "overview" | "focus";
  reset: number;
  scrollDriven?: boolean;
  autoRotate?: boolean;
  quality?: "high" | "mobile";
  onSceneError: (error: unknown) => void;
  onContextLost?: () => void;
  onZoomChange?: (delta: number) => void;
  onReady?: () => void;
}) {
  const colors = useThemeColors();
  const wrapper = useRef<HTMLDivElement>(null);
  const hotspots = useRef<Record<string, HTMLButtonElement | null>>({});
  const [canvasActive, setCanvasActive] = useState(true);
  const [hintVisible, setHintVisible] = useState(quality === "mobile");
  const [interactionKey, setInteractionKey] = useState(0);
  const [idle, setIdle] = useState(false);
  const readyFrames = useRef<number[]>([]);
  const intersecting = useRef(true);
  const selectedSystem = buildingSystems.find((system) => system.id === selected);
  const mobileHotspotIds = useMemo(
    () =>
      new Set(["hvac-air-conditioning", "plumbing", "electrical", ...(selected ? [selected] : [])]),
    [selected],
  );

  useEffect(() => {
    if (quality !== "mobile") return;
    const timer = window.setTimeout(() => setHintVisible(false), 3000);
    return () => window.clearTimeout(timer);
  }, [quality]);

  useEffect(() => {
    if (quality !== "mobile") return;
    setIdle(false);
    const timer = window.setTimeout(() => setIdle(true), 45000);
    return () => window.clearTimeout(timer);
  }, [interactionKey, quality]);

  useEffect(() => {
    if (quality !== "mobile" || typeof IntersectionObserver === "undefined") return;
    const element = wrapper.current;
    if (!element) return;
    const updateVisibility = () => setCanvasActive(intersecting.current && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting.current = entry?.isIntersecting ?? false;
        setCanvasActive(intersecting.current && !document.hidden);
      },
      { threshold: 0.1 },
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", updateVisibility);
    updateVisibility();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, [quality]);

  const handleInteraction = useCallback(() => {
    setHintVisible(false);
    setIdle(false);
    setInteractionKey((value) => value + 1);
  }, []);

  useEffect(
    () => () => {
      readyFrames.current.forEach((frame) => window.cancelAnimationFrame(frame));
    },
    [],
  );

  return (
    <div
      className={`scene-canvas ${quality === "mobile" ? "scene-canvas--mobile" : ""}`}
      data-testid="building-scene"
      ref={wrapper}
      data-camera-state="moving"
      data-idle={idle}
    >
      <div
        className="scene-canvas__region"
        role="img"
        aria-label={`Interactive 3D building. ${
          selectedSystem?.label ?? "Overview"
        } system selected.`}
      >
        <Canvas
          style={{ width: "100%", height: "100%" }}
          frameloop={quality === "mobile" && !canvasActive ? "never" : "demand"}
          dpr={quality === "mobile" ? [1, 1.5] : [1, 1.25]}
          shadows={quality === "mobile" ? false : undefined}
          gl={{
            antialias: quality !== "mobile",
            alpha: quality !== "mobile",
            powerPreference: "low-power",
          }}
          camera={{ position: OVERVIEW_CAMERA, fov: 38, near: 0.1, far: 60 }}
          onCreated={({ gl }) => {
            if (quality !== "mobile") return;
            gl.setClearColor("#041713", 1);
            const first = window.requestAnimationFrame(() => {
              const second = window.requestAnimationFrame(() => onReady?.());
              readyFrames.current.push(second);
            });
            readyFrames.current.push(first);
          }}
        >
          <SceneColorsContext.Provider value={colors}>
            {quality === "mobile" && <color attach="background" args={["#041713"]} />}
            <ambientLight intensity={1.35} />
            <hemisphereLight args={["#e8fff5", "#244f40", 1.1]} />
            <directionalLight position={[4, 8, 6]} intensity={2} />
            <Architecture exploded={exploded} shell={shell} floor={floor} />
            <Systems {...{ selected, isolate, exploded, onSelect, quality }} />
            <HotspotProjector
              exploded={exploded}
              refs={hotspots}
              quality={quality}
              selected={selected}
            />
            <CanvasCleanup quality={quality} />
            <ContextLossHandler onContextLost={onContextLost} />
            <CameraRig
              selected={selected}
              view={view}
              reset={reset}
              exploded={exploded}
              floor={floor}
              zoom={zoom}
              scrollDriven={scrollDriven}
              autoRotate={autoRotate}
              quality={quality}
              onInteraction={handleInteraction}
              onSceneError={onSceneError}
              onSettled={(state = "settled") =>
                wrapper.current?.setAttribute("data-camera-state", state)
              }
            />
          </SceneColorsContext.Provider>
        </Canvas>
      </div>
      {buildingSystems.map((s) => (
        <button
          key={s.id}
          ref={(el) => {
            hotspots.current[s.id] = el;
          }}
          hidden={
            !systemVisible(s.id, selected, isolate) ||
            (quality === "mobile" && !mobileHotspotIds.has(s.id))
          }
          className={`scene-hotspot projected ${selected === s.id ? "selected" : ""}`}
          aria-label={`Inspect ${s.label} system`}
          aria-pressed={selected === s.id}
          onClick={() => onSelect(s.id)}
        >
          <span className={`system-dot system-${s.id}`} />
          {s.number}
          <span className="hotspot-name">{s.label}</span>
        </button>
      ))}
      {quality === "mobile" ? (
        <>
          {hintVisible && <span className="scene-hint">Drag sideways to rotate</span>}
          <div className="scene-mobile-controls" aria-label="3D zoom controls">
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => {
                handleInteraction();
                onZoomChange?.(-1);
              }}
            >
              -
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => {
                handleInteraction();
                onZoomChange?.(1);
              }}
            >
              +
            </button>
          </div>
        </>
      ) : (
        <span className="scene-help">Drag to rotate · Pinch to zoom · Select a hotspot</span>
      )}
    </div>
  );
}
