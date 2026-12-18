"use client";
import { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, TransformControls, ContactShadows, Environment, Lightformer, Grid, Line, Html, PerspectiveCamera, OrthographicCamera } from "@react-three/drei";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { USDZExporter } from "three/examples/jsm/exporters/USDZExporter.js";
import { Furniture, SceneCtx, type Params } from "./models";
import { kelvinToColor } from "./materials";
import { useTheme } from "../Theme";

type V3 = [number, number, number];
export type Xform = { pos: V3; rot: V3; scale: V3 }; // pos in cm, rot in degrees
export type EnvName = "Studio" | "Daylight" | "Warm evening" | "Gallery";
export type Mood = "Studio" | "Soft" | "Natural";
export type Unit = "cm" | "in" | "mm";
export type ViewportApi = {
  screenshot: () => string;
  exportGLB: (name: string) => Promise<void>;
  exportUSDZ: (name: string) => Promise<void>;
  reset: () => void;
  size: () => { w: number; d: number; h: number };
};
export type ViewportProps = {
  models: { p: Params; id: string; offset?: number; label?: string }[];
  ortho?: boolean;
  autoRotate?: boolean;
  grid?: boolean;
  ring?: boolean;
  mood?: Mood;
  env?: EnvName;
  intensity?: number; // 0 – 100
  kelvin?: number;
  softness?: number; // 0 – 100
  shadow?: boolean;
  selected?: string | null;
  hidden?: string[];
  explode?: number;
  wire?: boolean;
  onPick?: (part: string | null) => void;
  transformMode?: "translate" | "rotate" | "scale" | null;
  xform?: Xform;
  onXform?: (x: Xform) => void;
  measure?: Unit | null;
  zoom?: number; // percentage
  scanning?: boolean;
  controls?: boolean;
  enableZoom?: boolean;
  fitPadding?: number;
  className?: string;
  style?: React.CSSProperties;
  frameloop?: "always" | "demand";
  dpr?: number | [number, number];
  api?: React.Ref<ViewportApi>;
};

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => Math.round((r * 180) / Math.PI);

function download(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

const ENV: Record<EnvName, { bg: string; forms: { c: string; i: number; p: V3; s: [number, number] }[] }> = {
  Studio: { bg: "#120d0a", forms: [{ c: "#ffe6cc", i: 3, p: [0, 4, -2], s: [6, 2] }, { c: "#ffffff", i: 1.2, p: [-4, 1, 2], s: [2, 4] }, { c: "#ffb27a", i: 1.4, p: [4, 1, 1], s: [2, 4] }] },
  Daylight: { bg: "#cfdcea", forms: [{ c: "#ffffff", i: 4, p: [0, 5, 0], s: [8, 8] }, { c: "#cfe2ff", i: 2, p: [-4, 2, 2], s: [4, 4] }, { c: "#fff6e8", i: 1.5, p: [4, 2, -2], s: [3, 3] }] },
  "Warm evening": { bg: "#2a140a", forms: [{ c: "#ff9a52", i: 3, p: [3, 1.5, 2], s: [4, 2] }, { c: "#ffd2a0", i: 1, p: [0, 4, 0], s: [4, 4] }, { c: "#6b3a1c", i: 1, p: [-4, 1, -2], s: [3, 3] }] },
  Gallery: { bg: "#e9e9e9", forms: [{ c: "#ffffff", i: 3.5, p: [0, 5, 0], s: [10, 10] }, { c: "#ffffff", i: 1.5, p: [-5, 2, 0], s: [4, 6] }, { c: "#ffffff", i: 1.5, p: [5, 2, 0], s: [4, 6] }] },
};

function Lights({ mood = "Studio", env = "Studio", intensity = 80, kelvin = 4500, softness = 60 }: Pick<ViewportProps, "mood" | "env" | "intensity" | "kelvin" | "softness">) {
  const k = intensity / 80;
  const color = useMemo(() => kelvinToColor(kelvin), [kelvin]);
  const m = { Studio: { key: 2.4, fill: 0.5, amb: 0.25, pos: [2.5, 4, 2.5] as V3 }, Soft: { key: 1.1, fill: 0.9, amb: 0.55, pos: [1, 5, 1] as V3 }, Natural: { key: 2, fill: 0.7, amb: 0.4, pos: [-3, 3.5, 2] as V3 } }[mood];
  const e = ENV[env];
  return <>
    <ambientLight intensity={m.amb * k} />
    <directionalLight
      position={m.pos} intensity={m.key * k} color={color} castShadow
      shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-radius={1 + softness / 12}
      shadow-camera-left={-3} shadow-camera-right={3} shadow-camera-top={3} shadow-camera-bottom={-3}
    />
    <directionalLight position={[-3, 2, -2]} intensity={m.fill * k} color={mood === "Natural" ? "#cfe0ff" : "#ffd8b8"} />
    <Environment key={env} resolution={256} frames={1} environmentIntensity={0.6 * k}>
      <color attach="background" args={[e.bg]} />
      {e.forms.map((f, i) => <Lightformer key={i} form="rect" intensity={f.i} color={f.c} position={f.p} scale={f.s} target={[0, 0, 0]} />)}
    </Environment>
  </>;
}

function Scan({ height }: { height: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (Math.sin(clock.elapsedTime * 1.6) + 1) / 2;
    ref.current.position.y = 0.02 + t * height;
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0, 1.4, 64]} />
      <meshBasicMaterial color="#f59a55" transparent opacity={0.16} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function circle(r: number, from = 0, to = Math.PI * 2, n = 128): V3[] {
  return Array.from({ length: n + 1 }, (_, i) => { const a = from + ((to - from) * i) / n; return [Math.cos(a) * r, 0.003, Math.sin(a) * r] as V3; });
}

function Ring({ r, light }: { r: number; light: boolean }) {
  const c = light ? "#1d1b19" : "#f4efe9";
  const arc = useMemo(() => circle(r * 0.9, Math.PI * 0.12, Math.PI * 1.05), [r]);
  const colors = useMemo(() => {
    const a = new THREE.Color(light ? "#e8d9c8" : "#3a2216"), m = new THREE.Color("#d8662b"), b = new THREE.Color(c);
    return arc.map((_, i) => { const t = 1 - i / (arc.length - 1); const col = t < 0.6 ? a.clone().lerp(m, t / 0.6) : m.clone().lerp(b, (t - 0.6) / 0.4); return col.toArray() as [number, number, number]; });
  }, [arc, c, light]);
  const end = arc[0];
  return <group>
    <Line points={circle(r)} color={light ? "#6e655c" : "#5a504a"} lineWidth={3.2} dashed dashSize={0.06} gapSize={0.035} transparent opacity={light ? 0.45 : 0.75} />
    <Line points={arc} vertexColors={colors} lineWidth={2.4} transparent opacity={0.95} />
    <mesh position={end}><sphereGeometry args={[0.016, 16, 12]} /><meshBasicMaterial color={c} /></mesh>
  </group>;
}

const toUnit = (cm: number, u: Unit) => (u === "cm" ? `${Math.round(cm)} cm` : u === "mm" ? `${Math.round(cm * 10)} mm` : `${(cm / 2.54).toFixed(1)} in`);

function Measure({ box, unit }: { box: THREE.Box3; unit: Unit }) {
  const { min, max } = box;
  const w = (max.x - min.x) * 100, d = (max.z - min.z) * 100, h = (max.y - min.y) * 100;
  const o = 0.08;
  const col = "#f59a55";
  const lbl = (t: string) => <span className="tag mono" style={{ fontSize: 10, background: "var(--accent-gradient)", color: "#1a0d04", whiteSpace: "nowrap", padding: "3px 7px" }}>{t}</span>;
  return <group>
    <Line points={[[min.x, 0.004, max.z + o], [max.x, 0.004, max.z + o]]} color={col} lineWidth={1.5} />
    <Line points={[[min.x, 0.004, max.z + o - 0.03], [min.x, 0.004, max.z + o + 0.03]]} color={col} lineWidth={1.5} />
    <Line points={[[max.x, 0.004, max.z + o - 0.03], [max.x, 0.004, max.z + o + 0.03]]} color={col} lineWidth={1.5} />
    <Html position={[(min.x + max.x) / 2, 0.004, max.z + o]} center zIndexRange={[4, 0]}>{lbl(`W ${toUnit(w, unit)}`)}</Html>
    <Line points={[[max.x + o, 0.004, min.z], [max.x + o, 0.004, max.z]]} color={col} lineWidth={1.5} />
    <Html position={[max.x + o, 0.004, (min.z + max.z) / 2]} center zIndexRange={[4, 0]}>{lbl(`D ${toUnit(d, unit)}`)}</Html>
    <Line points={[[min.x - o, min.y, max.z], [min.x - o, max.y, max.z]]} color={col} lineWidth={1.5} />
    <Line points={[[min.x - o - 0.03, max.y, max.z], [min.x - o + 0.03, max.y, max.z]]} color={col} lineWidth={1.5} />
    <Html position={[min.x - o, (min.y + max.y) / 2, max.z]} center zIndexRange={[4, 0]}>{lbl(`H ${toUnit(h, unit)}`)}</Html>
    <lineSegments>
      <edgesGeometry args={[new THREE.BoxGeometry(max.x - min.x, max.y - min.y, max.z - min.z)]} />
      <lineBasicMaterial color={col} transparent opacity={0.35} />
    </lineSegments>
  </group>;
}

type InnerProps = ViewportProps & { apiRef: React.Ref<ViewportApi> };

function Inner(props: InnerProps) {
  const { models, ortho, autoRotate, grid = true, ring = true, shadow = true, softness = 60, transformMode, xform, onXform, measure, zoom = 100, scanning, controls = true, enableZoom = true, fitPadding = 1, apiRef } = props;
  const { theme } = useTheme();
  const light = theme === "light";
  const root = useRef<THREE.Group>(null);
  const primary = useRef<THREE.Group | null>(null);
  const [primaryObj, setPrimaryObj] = useState<THREE.Group | null>(null);
  const setPrimary = useCallback((g: THREE.Group | null) => { primary.current = g; setPrimaryObj(g); }, []);
  const orbit = useRef<React.ComponentRef<typeof OrbitControls>>(null);
  const { camera, gl, scene, invalidate, size } = useThree();
  const [box, setBox] = useState(() => new THREE.Box3(new THREE.Vector3(-0.4, 0, -0.4), new THREE.Vector3(0.4, 0.8, 0.4)));
  const [radius, setRadius] = useState(0.6);
  const [center, setCenter] = useState<[number, number]>([0, 0]);
  const [ready, setReady] = useState(false);
  const p0 = models[0]?.p;
  const fitKey = models.map((m) => `${m.id}:${m.p.kind}:${m.offset ?? 0}`).join(",");

  // measure the primary model whenever its shape changes
  const shapeKey = JSON.stringify([p0, xform, props.explode, props.hidden]);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (!primary.current) return;
      const b = new THREE.Box3().setFromObject(primary.current);
      if (!b.isEmpty()) setBox(b);
    });
    return () => cancelAnimationFrame(id);
  }, [shapeKey]);

  // frame the camera when the model kind, projection or aspect changes (done in the frame loop so the active camera is used)
  const needsFit = useRef(0);
  const lastZoom = useRef(zoom);
  const aspectKey = size.width > 0 && size.height > 0 ? Math.round((size.width / size.height) * 10) : 0;
  useEffect(() => { needsFit.current = 3; invalidate(); }, [fitKey, ortho, aspectKey, invalidate]);
  useFrame((state) => {
    if (needsFit.current <= 0 || !root.current) return;
    needsFit.current -= 1; // run on a few consecutive frames so late-mounting geometry is included
    const cam = state.camera;
    const b = new THREE.Box3().setFromObject(root.current);
    if (b.isEmpty()) return;
    const s = b.getSize(new THREE.Vector3()); const c = b.getCenter(new THREE.Vector3());
    const r = Math.max(0.2, s.length() / 2);
    const aspect = state.size.width > 0 && state.size.height > 0 ? state.size.width / state.size.height : 1;
    const fovV = rad(40), fovH = 2 * Math.atan(Math.tan(fovV / 2) * aspect);
    const dist = (r / Math.sin(Math.min(fovV, fovH) / 2)) * 0.82 * fitPadding;
    const dir = new THREE.Vector3(-0.62, 0.5, 1.15).normalize();
    cam.position.copy(c.clone().add(dir.multiplyScalar(dist)));
    if (cam instanceof THREE.OrthographicCamera) cam.zoom = (Math.max(200, Math.min(state.size.height, state.size.width)) / (r * 1.9 * fitPadding)) * (zoom / 100);
    cam.near = 0.01; cam.far = 100;
    cam.updateProjectionMatrix();
    const ctrl = state.controls as unknown as { target: THREE.Vector3; update: () => void } | null;
    if (ctrl) { ctrl.target.set(c.x, c.y * 0.95, c.z); ctrl.update(); } else cam.lookAt(c.x, c.y * 0.95, c.z);
    lastZoom.current = zoom;
    if (needsFit.current === 0) { setRadius(Math.max(s.x, s.z) * 0.62 + 0.05); setCenter([c.x, c.z]); setReady(true); }
    state.invalidate();
  });

  // zoom percentage → dolly (applied in the frame loop on the active camera)
  const zoomRef = useRef(zoom);
  useEffect(() => { zoomRef.current = zoom; invalidate(); }, [zoom, invalidate]);
  useFrame((state) => {
    const ctrl = state.controls as unknown as { target: THREE.Vector3; update: () => void } | null;
    if (!ctrl || lastZoom.current === zoomRef.current || needsFit.current > 0) return;
    const f = lastZoom.current / zoomRef.current; lastZoom.current = zoomRef.current;
    const cam = state.camera;
    if (cam instanceof THREE.OrthographicCamera) { cam.zoom /= f; cam.updateProjectionMatrix(); }
    else cam.position.sub(ctrl.target).multiplyScalar(f).add(ctrl.target);
    ctrl.update(); state.invalidate();
  });

  useImperativeHandle(apiRef, () => ({
    screenshot: () => { gl.render(scene, camera); return gl.domElement.toDataURL("image/png"); },
    exportGLB: (name) => new Promise((res, rej) => {
      if (!root.current) return rej(new Error("No model"));
      new GLTFExporter().parse(root.current, (out) => { download(new Blob([out as ArrayBuffer], { type: "model/gltf-binary" }), `${name}.glb`); res(); }, rej, { binary: true, onlyVisible: true });
    }),
    exportUSDZ: async (name) => {
      if (!root.current) throw new Error("No model");
      const data = await new USDZExporter().parseAsync(root.current);
      download(new Blob([data as BlobPart], { type: "model/vnd.usdz+zip" }), `${name}.usdz`);
    },
    reset: () => { lastZoom.current = 100; setReady(false); requestAnimationFrame(() => { const c = box.getCenter(new THREE.Vector3()); camera.position.set(c.x + 1.3, c.y + 1, c.z + 1.6); orbit.current?.target.set(c.x, c.y * 0.85, c.z); orbit.current?.update(); setReady(true); }); },
    size: () => { const s = box.getSize(new THREE.Vector3()); return { w: s.x * 100, d: s.z * 100, h: s.y * 100 }; },
  }), [gl, scene, camera, box]);

  const x = xform ?? { pos: [0, 0, 0] as V3, rot: [0, 0, 0] as V3, scale: [1, 1, 1] as V3 };
  const commit = () => {
    const g = primary.current; if (!g || !onXform) return;
    onXform({ pos: [Math.round(g.position.x * 100), Math.round(g.position.y * 100), Math.round(g.position.z * 100)], rot: [deg(g.rotation.x), deg(g.rotation.y), deg(g.rotation.z)], scale: [+g.scale.x.toFixed(2), +g.scale.y.toFixed(2), +g.scale.z.toFixed(2)] });
  };
  const ctx = useMemo(() => ({
    selected: props.selected ?? null, hidden: props.hidden ?? [], explode: props.explode ?? 0, wire: !!props.wire || !!scanning,
    onPick: props.onPick ? (part: string) => props.onPick!(part) : undefined,
  }), [props.selected, props.hidden, props.explode, props.wire, scanning, props.onPick]);
  const [hover, setHover] = useState<string | null>(null);
  const hctx = useMemo(() => ({ ...ctx, hover, onHover: props.onPick ? setHover : undefined }), [ctx, hover, props.onPick]);
  useEffect(() => { document.body.style.cursor = hover ? "pointer" : ""; return () => { document.body.style.cursor = ""; }; }, [hover]);

  return <>
    <PerspectiveCamera makeDefault={!ortho} fov={40} position={[1.4, 1, 1.7]} />
    <OrthographicCamera makeDefault={!!ortho} position={[1.4, 1, 1.7]} zoom={300} />
    {controls && <OrbitControls ref={orbit} makeDefault enableDamping dampingFactor={0.08} autoRotate={autoRotate} autoRotateSpeed={0.8} enableZoom={enableZoom} enablePan={enableZoom} minDistance={0.3} maxDistance={12} maxPolarAngle={Math.PI / 2 - 0.04} />}
    <Lights {...props} />
    <SceneCtx.Provider value={hctx}>
      <group ref={root} visible={ready}>
        {models.map((m, i) => (
          <group key={m.id} ref={i === 0 ? setPrimary : undefined}
            position={i === 0 ? [x.pos[0] / 100 + (m.offset ?? 0), x.pos[1] / 100, x.pos[2] / 100] : [m.offset ?? 0, 0, 0]}
            rotation={i === 0 ? [rad(x.rot[0]), rad(x.rot[1]), rad(x.rot[2])] : [0, 0, 0]}
            scale={i === 0 ? x.scale : [1, 1, 1]}>
            <Furniture p={m.p} />
            {m.label && <Html position={[0, -0.02, 0.6]} center zIndexRange={[4, 0]}><span className="tag" style={{ whiteSpace: "nowrap" }}>{m.label}</span></Html>}
          </group>
        ))}
      </group>
    </SceneCtx.Provider>
    {transformMode && primaryObj && onXform && (
      <TransformControls object={primaryObj} mode={transformMode} size={0.8} rotationSnap={rad(15)} onMouseUp={commit} showX={transformMode !== "rotate"} showZ={transformMode !== "rotate"} />
    )}
    {measure && ready && <Measure box={box} unit={measure} />}
    {scanning && <Scan height={box.max.y + 0.05} />}
    {ring && ready && <group position={[center[0], 0, center[1]]}><Ring r={radius} light={light} /></group>}
    {grid && <Grid infiniteGrid cellSize={0.1} sectionSize={0.5} fadeDistance={7} fadeStrength={2} cellThickness={0.6} sectionThickness={1} cellColor={light ? "#d7d1c8" : "#2a2420"} sectionColor={light ? "#c2b9ac" : "#3d332c"} position={[0, -0.001, 0]} />}
    {shadow && <ContactShadows position={[0, 0.001, 0]} opacity={light ? 0.45 : 0.75} scale={6} blur={1 + softness / 25} far={2} resolution={1024} color="#000000" />}
  </>;
}

export default function Viewport(props: ViewportProps) {
  return (
    <Canvas
      shadows
      className={props.className}
      style={{ touchAction: "none", ...props.style }}
      dpr={props.dpr ?? [1, 2]}
      frameloop={props.frameloop ?? "always"}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      onPointerMissed={() => props.onPick?.(null)}
      onCreated={({ scene }) => { scene.background = null; }}
    >
      <Inner {...props} apiRef={props.api ?? null} />
    </Canvas>
  );
}
