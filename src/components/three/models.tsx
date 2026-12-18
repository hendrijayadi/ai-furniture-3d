"use client";
import { createContext, useContext, useEffect, useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { ThreeEvent } from "@react-three/fiber";
import { getMaterial } from "./materials";

export type Kind = "lounge" | "sofa" | "arclamp" | "tablelamp" | "coffee" | "roundtable" | "sideboard" | "stool" | "shelf" | "diningchair";
export type LegStyle = "tapered" | "straight" | "hairpin" | "sled" | "swivel";
export type Params = {
  kind: Kind;
  frame: string; // wood / main structure material
  fabric: string; // upholstery
  metal: string; // metal hardware
  accent: string; // table top, lamp base, shade
  legs: LegStyle;
  sx: number; sy: number; sz: number; // proportional size multipliers
  arms: "standard" | "thin" | "none";
  back: "low" | "high";
  cushion: number; // 0.7 – 1.4, plumpness and roundness
  taper: number; // 0 – 1
};

export const KIND_LABEL: Record<Kind, string> = {
  lounge: "Lounge chair", sofa: "Sofa", arclamp: "Arc floor lamp", tablelamp: "Table lamp", coffee: "Coffee table",
  roundtable: "Dining table", sideboard: "Sideboard", stool: "Bar stool", shelf: "Bookshelf", diningchair: "Dining chair",
};

export const PART_LABEL: Record<string, string> = {
  frame: "Frame", legs: "Legs", seat: "Seat cushion", back: "Back cushion", armL: "Armrest L", armR: "Armrest R",
  body: "Body", top: "Top", base: "Base", shade: "Shade", arm: "Arc arm", doors: "Doors", shelves: "Shelves", panel: "Back panel", foot: "Footrest",
};

export const KIND_PARTS: Record<Kind, string[]> = {
  lounge: ["frame", "legs", "seat", "back", "armL", "armR"],
  sofa: ["body", "seat", "back", "armL", "armR", "legs"],
  arclamp: ["base", "arm", "shade"],
  tablelamp: ["base", "shade"],
  coffee: ["top", "frame", "legs"],
  roundtable: ["top", "base"],
  sideboard: ["body", "doors", "top", "legs"],
  stool: ["seat", "legs", "foot"],
  shelf: ["frame", "shelves", "panel"],
  diningchair: ["frame", "legs", "seat", "back"],
};

/** Which material slot each part uses, so the material panel can target the selected part. */
export const PART_SLOT: Record<string, keyof Pick<Params, "frame" | "fabric" | "metal" | "accent">> = {
  frame: "frame", legs: "frame", seat: "fabric", back: "fabric", armL: "frame", armR: "frame", body: "fabric",
  top: "accent", base: "accent", shade: "accent", arm: "metal", doors: "frame", shelves: "frame", panel: "frame", foot: "metal",
};

const base: Omit<Params, "kind"> = { frame: "oak", fabric: "boucle", metal: "brass", accent: "oak", legs: "tapered", sx: 1, sy: 1, sz: 1, arms: "standard", back: "low", cushion: 1, taper: 0.5 };
export const defaults = (kind: Kind, over: Partial<Params> = {}): Params => ({ ...base, kind, ...KIND_DEFAULTS[kind], ...over });
const KIND_DEFAULTS: Record<Kind, Partial<Params>> = {
  lounge: {}, sofa: { fabric: "cream-boucle", cushion: 1.2 }, arclamp: { accent: "marble", metal: "brass", fabric: "shade" },
  tablelamp: { accent: "ceramic", fabric: "shade" }, coffee: { frame: "walnut", accent: "walnut" }, roundtable: { frame: "oak", accent: "oak" },
  sideboard: { frame: "oak", metal: "black-steel", legs: "straight" }, stool: { frame: "walnut", fabric: "walnut", metal: "brass", legs: "hairpin" },
  shelf: { frame: "oak", accent: "oak" }, diningchair: { frame: "oak", fabric: "linen" },
};

export const PRODUCT_PARAMS: Record<string, Params> = {
  "walnut-coffee-table": defaults("coffee"),
  "brass-floor-lamp": defaults("arclamp"),
  "boucle-sofa": defaults("sofa"),
  "ribbed-oak-sideboard": defaults("sideboard"),
  "oak-bookshelf": defaults("shelf"),
  "oak-dining-chair": defaults("diningchair"),
  "oak-round-table": defaults("roundtable"),
  "ceramic-table-lamp": defaults("tablelamp"),
  "walnut-bar-stool": defaults("stool"),
  "leather-office-chair": defaults("lounge", { fabric: "cognac", frame: "black-ash", metal: "black-steel", legs: "swivel", back: "high", cushion: 0.85 }),
  "linen-lounge-chair": defaults("lounge"),
  "green-lounge-chair": defaults("lounge", { frame: "walnut", fabric: "olive" }),
};
export const paramsForImg = (img: string) => {
  const id = img.split("/").pop()?.replace(/\.\w+$/, "") ?? "";
  return PRODUCT_PARAMS[id];
};

export function variationsFor(p: Params): Params[] {
  const k = p.kind;
  const v: Partial<Params>[] = {
    lounge: [{}, { fabric: "cream-boucle", arms: "thin" as const }, { frame: "walnut", fabric: "olive" }, { frame: "ash", fabric: "linen", back: "high" as const }],
    sofa: [{}, { fabric: "sage", cushion: 1 }, { fabric: "rust", arms: "thin" as const }, { fabric: "charcoal", legs: "sled" as const, metal: "black-steel" }],
    arclamp: [{}, { metal: "black-steel", accent: "travertine" }, { metal: "steel", fabric: "linen" }, { metal: "bronze", accent: "black-ash" }],
    tablelamp: [{}, { accent: "travertine" }, { accent: "rust" }, { accent: "black-ash", fabric: "linen" }],
    coffee: [{}, { frame: "oak", accent: "marble" }, { frame: "black-ash", accent: "travertine", legs: "straight" as const }, { frame: "teak", accent: "teak", legs: "hairpin" as const, metal: "black-steel" }],
    roundtable: [{}, { frame: "walnut", accent: "walnut" }, { accent: "marble", frame: "black-ash" }, { frame: "ash", accent: "ash" }],
    sideboard: [{}, { frame: "walnut" }, { frame: "black-ash", metal: "brass" }, { frame: "lacquer", metal: "brass" }],
    stool: [{}, { fabric: "cognac", frame: "black-ash", metal: "black-steel" }, { fabric: "oak", frame: "oak", legs: "tapered" as const }, { fabric: "olive", metal: "steel" }],
    shelf: [{}, { frame: "walnut" }, { frame: "black-ash" }, { frame: "birch" }],
    diningchair: [{}, { frame: "walnut", fabric: "cognac" }, { frame: "black-ash", fabric: "charcoal" }, { frame: "ash", fabric: "olive" }],
  }[k];
  return v.map((o) => ({ ...p, ...o }));
}

/* ---------- scene context ---------- */
type Ctx = { selected: string | null; hidden: string[]; explode: number; wire: boolean; onPick?: (part: string) => void; onHover?: (part: string | null) => void; hover?: string | null };
export const SceneCtx = createContext<Ctx>({ selected: null, hidden: [], explode: 0, wire: false });

type V3 = [number, number, number];
const sel = new THREE.Color("#f59a55");

function P({ part, mat, geo, position = [0, 0, 0], rotation, ex = [0, 0, 0], children, scale, cast = true }: {
  part: string; mat: string; geo?: THREE.BufferGeometry; position?: V3; rotation?: V3; ex?: V3; children?: React.ReactNode; scale?: V3; cast?: boolean;
}) {
  const c = useContext(SceneCtx);
  const isSel = c.selected === part;
  const isHover = c.hover === part && !isSel;
  const m = useMemo(() => {
    const b = getMaterial(mat);
    if (!isSel && !isHover && !c.wire) return b;
    const x = b.clone();
    if (isSel || isHover) { x.emissive = sel; x.emissiveIntensity = isSel ? 0.28 : 0.12; }
    x.wireframe = c.wire;
    return x;
  }, [mat, isSel, isHover, c.wire]);
  useEffect(() => () => { if (m !== getMaterial(mat)) m.dispose(); }, [m, mat]);
  if (c.hidden.includes(part)) return null;
  const e = c.explode;
  const pos: V3 = [position[0] + ex[0] * e, position[1] + ex[1] * e, position[2] + ex[2] * e];
  return (
    <mesh
      geometry={geo} position={pos} rotation={rotation} scale={scale} material={m} castShadow={cast} receiveShadow userData={{ part }}
      onClick={c.onPick ? (ev: ThreeEvent<MouseEvent>) => { ev.stopPropagation(); c.onPick!(part); } : undefined}
      onPointerOver={c.onHover ? (ev: ThreeEvent<PointerEvent>) => { ev.stopPropagation(); c.onHover!(part); } : undefined}
      onPointerOut={c.onHover ? () => c.onHover!(null) : undefined}
    >
      {children}
    </mesh>
  );
}

const rbCache = new Map<string, THREE.BufferGeometry>();
function rb(w: number, h: number, d: number, r: number) {
  const k = [w, h, d, r].map((n) => n.toFixed(3)).join("|");
  let g = rbCache.get(k);
  if (!g) { g = new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)); rbCache.set(k, g); }
  return g;
}

/* ---------- legs ---------- */
function Legs({ p, w, d, h, inset = 0.04, wood }: { p: Params; w: number; d: number; h: number; inset?: number; wood: string }) {
  const xs = w / 2 - inset, zs = d / 2 - inset;
  const corners: [number, number][] = [[-xs, -zs], [xs, -zs], [-xs, zs], [xs, zs]];
  const ex = (x: number, z: number): V3 => [Math.sign(x) * 0.12, -0.15, Math.sign(z) * 0.12];
  if (p.legs === "swivel") {
    return <>
      <P part="legs" mat={p.metal} position={[0, h / 2 + 0.03, 0]} ex={[0, -0.2, 0]}><cylinderGeometry args={[0.028, 0.034, h - 0.06, 24]} /></P>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return <group key={i}>
          <P part="legs" mat={p.metal} position={[Math.cos(a) * 0.16, 0.045, Math.sin(a) * 0.16]} rotation={[0, -a, 0]} ex={[0, -0.2, 0]}><boxGeometry args={[0.32, 0.03, 0.04]} /></P>
          <P part="legs" mat="black-steel" position={[Math.cos(a) * 0.31, 0.022, Math.sin(a) * 0.31]} ex={[0, -0.2, 0]}><sphereGeometry args={[0.022, 16, 12]} /></P>
        </group>;
      })}
    </>;
  }
  if (p.legs === "sled") {
    return <>{[-xs, xs].map((x) => <group key={x}>
      <P part="legs" mat={p.metal} position={[x, h / 2, -zs]} ex={[Math.sign(x) * 0.12, -0.15, 0]}><cylinderGeometry args={[0.011, 0.011, h, 16]} /></P>
      <P part="legs" mat={p.metal} position={[x, h / 2, zs]} ex={[Math.sign(x) * 0.12, -0.15, 0]}><cylinderGeometry args={[0.011, 0.011, h, 16]} /></P>
      <P part="legs" mat={p.metal} position={[x, 0.011, 0]} rotation={[Math.PI / 2, 0, 0]} ex={[Math.sign(x) * 0.12, -0.15, 0]}><cylinderGeometry args={[0.011, 0.011, zs * 2 + 0.06, 16]} /></P>
    </group>)}</>;
  }
  if (p.legs === "hairpin") {
    return <>{corners.map(([x, z]) => (
      <group key={`${x}${z}`}>
        {[-1, 1].map((s) => (
          <P key={s} part="legs" mat={p.metal} position={[x + s * 0.018, h / 2, z]} rotation={[0, 0, s * -0.05]} ex={ex(x, z)}><cylinderGeometry args={[0.005, 0.005, h, 10]} /></P>
        ))}
      </group>
    ))}</>;
  }
  const straight = p.legs === "straight";
  const top = 0.022, bottom = straight ? 0.022 : 0.022 * (1 - 0.6 * p.taper);
  return <>{corners.map(([x, z]) => (
    straight
      ? <P key={`${x}${z}`} part="legs" mat={wood} position={[x, h / 2, z]} ex={ex(x, z)}><boxGeometry args={[0.04, h, 0.04]} /></P>
      : <P key={`${x}${z}`} part="legs" mat={wood} position={[x, h / 2, z]} rotation={[Math.sign(z) * 0.06 * p.taper, 0, -Math.sign(x) * 0.06 * p.taper]} ex={ex(x, z)}><cylinderGeometry args={[top, bottom, h, 24]} /></P>
  ))}</>;
}

/* ---------- models ---------- */
const UP = new THREE.Vector3(0, 1, 0);
/** A rounded beam or rod running from point a to point b. */
function Beam({ part, mat, a, b, w, h, round, ex = [0, 0, 0], taper = 1 }: { part: string; mat: string; a: V3; b: V3; w: number; h?: number; round?: boolean; ex?: V3; taper?: number }) {
  const { pos, rot, len } = useMemo(() => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va); const len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize());
    const e = new THREE.Euler().setFromQuaternion(q);
    return { pos: va.add(vb).multiplyScalar(0.5).toArray() as V3, rot: [e.x, e.y, e.z] as V3, len };
  }, [a, b]);
  if (round) return <P part={part} mat={mat} position={pos} rotation={rot} ex={ex}><cylinderGeometry args={[w / 2, (w / 2) * taper, len, 20]} /></P>;
  return <P part={part} mat={mat} position={pos} rotation={rot} ex={ex} geo={rb(w, len + 0.01, h ?? w, Math.min(w, h ?? w) * 0.35)} />;
}

function Lounge({ p }: { p: Params }) {
  const w = 0.72, d = 0.78, seatH = 0.37, armH = 0.6;
  const x = w / 2 - 0.045;
  const zf = d / 2 - 0.09, zb = -(d / 2 - 0.1);
  const high = p.back === "high";
  const topY = high ? 0.98 : 0.8, topZ = zb - (high ? 0.2 : 0.15);
  const wood = p.legs === "tapered" || p.legs === "straight";
  const round = p.legs === "tapered";
  const lw = 0.044, tp = 1 - 0.45 * p.taper;
  const armW = p.arms === "thin" ? 0.04 : 0.062;
  const ch = 0.17 * p.cushion, cr = Math.min(0.08, 0.065 * p.cushion);
  const backH = high ? 0.56 : 0.42;
  // rear leg meets the back post at the seat rail
  const kneeZ = zb - 0.02;
  const memo = useMemo(() => ({
    fl: [-1, 1].map((s) => ({ s, a: [s * x, 0, zf + 0.02] as V3, b: [s * x, armH, zf] as V3 })),
    rl: [-1, 1].map((s) => ({ s, a: [s * x, 0, zb + 0.06] as V3, b: [s * x, seatH, kneeZ] as V3 })),
    post: [-1, 1].map((s) => ({ s, a: [s * x, seatH, kneeZ] as V3, b: [s * x, topY, topZ] as V3 })),
    side: [-1, 1].map((s) => ({ s, a: [s * x, seatH - 0.02, zf] as V3, b: [s * x, seatH - 0.02, kneeZ] as V3 })),
    arm: [-1, 1].map((s) => ({ s, a: [s * (x + 0.004), armH + 0.016, zf + 0.05] as V3, b: [s * (x + 0.004), armH - 0.03, zb - 0.07] as V3 })),
    rails: { f: [[-x, seatH - 0.02, zf], [x, seatH - 0.02, zf]] as [V3, V3], b: [[-x, seatH - 0.02, kneeZ], [x, seatH - 0.02, kneeZ]] as [V3, V3], t: [[-x, (seatH + topY) / 2 + 0.05, (kneeZ + topZ) / 2 - 0.02], [x, (seatH + topY) / 2 + 0.05, (kneeZ + topZ) / 2 - 0.02]] as [V3, V3] },
  }), [x, zf, zb, kneeZ, seatH, armH, topY, topZ]);
  const tilt = Math.atan2(topZ - kneeZ, topY - seatH);
  const armGeo = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, armH - 0.005, zf + 0.06), new THREE.Vector3(0, armH + 0.014, zf - 0.02),
      new THREE.Vector3(0, armH + 0.01, (zf + zb) / 2), new THREE.Vector3(0, armH - 0.02, zb - 0.02), new THREE.Vector3(0, armH - 0.045, zb - 0.075),
    ]);
    const g = new THREE.TubeGeometry(c, 48, 0.021, 14, false);
    g.translate(0, -armH, 0); g.scale(armW / 0.042, 0.8, 1); g.translate(0, armH, 0);
    return g;
  }, [armH, zf, zb, armW]);
  return <group>
    {wood ? <>
      {memo.fl.map(({ s, a, b }) => <Beam key={`fl${s}`} part="legs" mat={p.frame} a={a} b={b} w={lw} round={round} taper={1 / tp} ex={[s * 0.14, -0.1, 0.1]} />)}
      {memo.rl.map(({ s, a, b }) => <Beam key={`rl${s}`} part="legs" mat={p.frame} a={a} b={b} w={lw} round={round} taper={1 / tp} ex={[s * 0.14, -0.1, -0.1]} />)}
    </> : <Legs p={p} w={w} d={d} h={seatH - 0.04} wood={p.frame} />}
    {memo.post.map(({ s, a, b }) => <Beam key={`po${s}`} part="frame" mat={p.frame} a={a} b={b} w={lw} h={0.05} ex={[s * 0.14, 0.05, -0.15]} />)}
    {memo.side.map(({ s, a, b }) => <Beam key={`si${s}`} part="frame" mat={p.frame} a={a} b={b} w={0.036} h={0.07} ex={[s * 0.12, 0, 0]} />)}
    <Beam part="frame" mat={p.frame} a={memo.rails.f[0]} b={memo.rails.f[1]} w={0.04} h={0.07} ex={[0, 0, 0.12]} />
    <Beam part="frame" mat={p.frame} a={memo.rails.b[0]} b={memo.rails.b[1]} w={0.04} h={0.07} ex={[0, 0, -0.12]} />
    <Beam part="frame" mat={p.frame} a={memo.rails.t[0]} b={memo.rails.t[1]} w={0.03} h={0.05} ex={[0, 0.05, -0.18]} />
    {p.arms !== "none" && [-1, 1].map((s) => <P key={`ar${s}`} part={s < 0 ? "armL" : "armR"} mat={p.frame} geo={armGeo} position={[s * (x + 0.004), 0, 0]} ex={[s * 0.2, 0.12, 0]} />)}
    <P part="seat" mat={p.fabric} position={[0, seatH + 0.012 + ch / 2, 0.005]} ex={[0, 0.22, 0.06]} geo={rb(w - 0.11, ch, d - 0.17, cr)} />
    <P part="back" mat={p.fabric} position={[0, seatH + 0.05 + backH / 2, (kneeZ + topZ) / 2 + 0.07]} rotation={[tilt, 0, 0]} ex={[0, 0.25, -0.22]} geo={rb(w - 0.13, backH, 0.15 * p.cushion, cr)} />
  </group>;
}

function DiningChair({ p }: { p: Params }) {
  const w = 0.46, d = 0.5, seatH = 0.45;
  return <group>
    <Legs p={p} w={w} d={d} h={seatH - 0.02} inset={0.03} wood={p.frame} />
    <P part="frame" mat={p.frame} position={[0, seatH - 0.02, 0]} ex={[0, 0.05, 0]} geo={rb(w, 0.04, d, 0.01)} />
    <P part="seat" mat={p.fabric} position={[0, seatH + 0.02, 0.01]} ex={[0, 0.18, 0]} geo={rb(w - 0.04, 0.05 * p.cushion, d - 0.05, 0.02)} />
    {[-1, 1].map((s) => <P key={s} part="frame" mat={p.frame} position={[s * (w / 2 - 0.03), seatH + 0.2, -(d / 2 - 0.03)]} rotation={[-0.08, 0, 0]} ex={[s * 0.08, 0.05, -0.1]} geo={rb(0.035, 0.42, 0.035, 0.008)} />)}
    <P part="back" mat={p.frame} position={[0, seatH + (p.back === "high" ? 0.36 : 0.3), -(d / 2 - 0.01)]} rotation={[-0.08, 0, 0]} ex={[0, 0.15, -0.15]} geo={rb(w - 0.02, p.back === "high" ? 0.16 : 0.1, 0.03, 0.012)} />
  </group>;
}

function Sofa({ p }: { p: Params }) {
  const w = 1.9, d = 0.9, seatH = 0.42;
  const armW = p.arms === "none" ? 0 : p.arms === "thin" ? 0.1 : 0.2;
  const inner = w - armW * 2;
  const n = 2;
  const cw = inner / n;
  const legH = p.legs === "swivel" ? 0.1 : 0.1;
  return <group>
    <Legs p={{ ...p, legs: p.legs === "swivel" ? "tapered" : p.legs }} w={w - 0.1} d={d - 0.1} h={legH} wood={p.frame} />
    <P part="body" mat={p.fabric} position={[0, legH + 0.12, 0]} ex={[0, 0, 0]} geo={rb(w, 0.24, d, 0.05)} />
    <P part="body" mat={p.fabric} position={[0, legH + 0.42, -(d / 2 - 0.1)]} ex={[0, 0.05, -0.15]} geo={rb(w, 0.44, 0.2, 0.06)} />
    {armW > 0 && [-1, 1].map((s) => <P key={s} part={s < 0 ? "armL" : "armR"} mat={p.fabric} position={[s * (w / 2 - armW / 2), legH + 0.33, 0.02]} ex={[s * 0.3, 0.08, 0]} geo={rb(armW, 0.42, d - 0.04, Math.min(0.08 * p.cushion, armW / 2 - 0.005))} />)}
    {Array.from({ length: n }).map((_, i) => {
      const x = -inner / 2 + cw / 2 + i * cw;
      return <group key={i}>
        <P part="seat" mat={p.fabric} position={[x, seatH + 0.04 * p.cushion, 0.06]} ex={[(i - 0.5) * 0.2, 0.25, 0.1]} geo={rb(cw - 0.02, 0.15 * p.cushion, d - 0.24, 0.06 * p.cushion)} />
        <P part="back" mat={p.fabric} position={[x, seatH + 0.28, -(d / 2 - 0.26)]} rotation={[-0.16, 0, 0]} ex={[(i - 0.5) * 0.2, 0.35, -0.1]} geo={rb(cw - 0.04, (p.back === "high" ? 0.5 : 0.4), 0.18 * p.cushion, 0.08 * p.cushion)} />
      </group>;
    })}
  </group>;
}

function ArcLamp({ p }: { p: Params }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.05, 0), new THREE.Vector3(0, 0.9, 0), new THREE.Vector3(0.12, 1.55, 0), new THREE.Vector3(0.5, 1.85, 0), new THREE.Vector3(0.88, 1.72, 0), new THREE.Vector3(0.98, 1.5, 0),
  ]), []);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 120, 0.012, 12, false), [curve]);
  const c = useContext(SceneCtx);
  return <group position={[-0.45, 0, 0]}>
    <P part="base" mat={p.accent} position={[0, 0.03, 0]} ex={[0, -0.15, 0]}><cylinderGeometry args={[0.18, 0.19, 0.06, 48]} /></P>
    <P part="arm" mat={p.metal} geo={tube} ex={[0, 0.05, 0]} />
    <group position={[0.98 + 0.25 * c.explode, 1.38, 0]}>
      <P part="shade" mat={p.fabric} position={[0, 0, 0]}><cylinderGeometry args={[0.1, 0.24, 0.22, 48, 1, true]} /></P>
      <mesh position={[0, -0.04, 0]}><sphereGeometry args={[0.045, 16, 12]} /><meshStandardMaterial emissive="#ffd9a0" emissiveIntensity={3} color="#fff4e0" /></mesh>
      <pointLight position={[0, -0.08, 0]} intensity={1.2} distance={2.5} color="#ffd9a0" />
    </group>
  </group>;
}

function TableLamp({ p }: { p: Params }) {
  const body = useMemo(() => {
    const pts = [[0, 0], [0.07, 0], [0.11, 0.05], [0.13, 0.14], [0.11, 0.24], [0.05, 0.3], [0.03, 0.34], [0, 0.34]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 48);
  }, []);
  const shade = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.12, 0.2, 0.22, 64, 1, true);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) { // pleats
      const x = pos.getX(i), z = pos.getZ(i); const a = Math.atan2(z, x); const k = 1 + Math.sin(a * 32) * 0.025;
      pos.setX(i, x * k); pos.setZ(i, z * k);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return <group>
    <P part="base" mat={p.accent} geo={body} ex={[0, -0.1, 0]} />
    <P part="shade" mat={p.fabric} geo={shade} position={[0, 0.45, 0]} ex={[0, 0.2, 0]} />
    <mesh position={[0, 0.4, 0]}><sphereGeometry args={[0.035, 16, 12]} /><meshStandardMaterial emissive="#ffd9a0" emissiveIntensity={3} color="#fff4e0" /></mesh>
    <pointLight position={[0, 0.38, 0]} intensity={0.8} distance={1.5} color="#ffd9a0" />
  </group>;
}

function Coffee({ p }: { p: Params }) {
  const w = 1.2, d = 0.6, h = 0.42;
  return <group>
    <Legs p={p} w={w} d={d} h={h - 0.08} inset={0.07} wood={p.frame} />
    <P part="frame" mat={p.frame} position={[0, h - 0.06, 0]} ex={[0, 0.05, 0]} geo={rb(w - 0.1, 0.05, d - 0.1, 0.008)} />
    <P part="top" mat={p.accent} position={[0, h - 0.02, 0]} ex={[0, 0.2, 0]} geo={rb(w, 0.04, d, 0.018 * p.cushion)} />
  </group>;
}

function RoundTable({ p }: { p: Params }) {
  return <group>
    <P part="top" mat={p.accent} position={[0, 0.735, 0]} ex={[0, 0.25, 0]}><cylinderGeometry args={[0.6, 0.6, 0.035, 96]} /></P>
    <P part="base" mat={p.frame} position={[0, 0.37, 0]} ex={[0, 0, 0]}><cylinderGeometry args={[0.07, 0.11 + 0.04 * p.taper, 0.7, 48]} /></P>
    <P part="base" mat={p.frame} position={[0, 0.02, 0]} ex={[0, -0.1, 0]}><cylinderGeometry args={[0.3, 0.32, 0.04, 64]} /></P>
  </group>;
}

function Sideboard({ p }: { p: Params }) {
  const w = 1.6, d = 0.45, h = 0.6, legH = 0.15;
  const ribs = useMemo(() => {
    const doors = 4, per = 12, dw = (w - 0.06) / doors;
    const out: number[] = [];
    for (let i = 0; i < doors; i++) for (let j = 0; j < per; j++) out.push(-w / 2 + 0.03 + i * dw + (j + 0.5) * (dw / per));
    return { out, r: (w - 0.06) / doors / per / 2 };
  }, []);
  return <group>
    <Legs p={p} w={w} d={d} h={legH} inset={0.08} wood={p.legs === "straight" || p.legs === "tapered" ? p.metal : p.frame} />
    <P part="body" mat={p.frame} position={[0, legH + h / 2, -0.01]} geo={rb(w, h, d - 0.02, 0.01)} />
    <P part="top" mat={p.frame} position={[0, legH + h + 0.012, 0]} ex={[0, 0.2, 0]} geo={rb(w + 0.02, 0.024, d + 0.01, 0.006)} />
    {ribs.out.map((x, i) => (
      <P key={i} part="doors" mat={p.frame} position={[x, legH + h / 2, d / 2 - 0.01]} ex={[0, 0, 0.2]}><cylinderGeometry args={[ribs.r, ribs.r, h - 0.03, 10, 1, false, 0, Math.PI]} /></P>
    ))}
  </group>;
}

function Stool({ p }: { p: Params }) {
  const h = 0.75;
  return <group>
    <P part="seat" mat={p.fabric} position={[0, h - 0.02, 0]} ex={[0, 0.2, 0]} geo={rb(0.4, 0.05 * p.cushion, 0.4, 0.02 * p.cushion)} />
    <Legs p={p} w={0.4} d={0.4} h={h - 0.045} inset={0.04} wood={p.frame} />
    <P part="foot" mat={p.metal} position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} ex={[0, -0.05, 0]}><torusGeometry args={[0.2, 0.009, 12, 64]} /></P>
  </group>;
}

function Shelf({ p }: { p: Params }) {
  const w = 0.9, d = 0.34, h = 1.8, t = 0.022;
  return <group>
    {[-1, 1].map((s) => <P key={s} part="frame" mat={p.frame} position={[s * (w / 2 - t / 2), h / 2, 0]} ex={[s * 0.2, 0, 0]} geo={rb(t, h, d, 0.004)} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <P key={i} part="shelves" mat={p.frame} position={[0, 0.05 + i * ((h - 0.08) / 5), 0]} ex={[0, (i - 2.5) * 0.06, 0.1]} geo={rb(w - t * 2, t, d - 0.01, 0.003)} />)}
    <P part="panel" mat={p.frame} position={[0, h / 2, -d / 2 + 0.004]} ex={[0, 0, -0.2]} geo={rb(w - t * 2, h - 0.02, 0.008, 0.002)} />
  </group>;
}

export function Furniture({ p }: { p: Params }) {
  const M = { lounge: Lounge, sofa: Sofa, arclamp: ArcLamp, tablelamp: TableLamp, coffee: Coffee, roundtable: RoundTable, sideboard: Sideboard, stool: Stool, shelf: Shelf, diningchair: DiningChair }[p.kind];
  return <group scale={[p.sx, p.sy, p.sz]}><M p={p} /></group>;
}

/** Real-world size in cm of the model at scale 1 (W × D × H). */
export const BASE_SIZE: Record<Kind, [number, number, number]> = {
  lounge: [72, 78, 80], sofa: [190, 90, 78], arclamp: [140, 38, 186], tablelamp: [40, 40, 56], coffee: [120, 60, 42],
  roundtable: [120, 120, 75], sideboard: [160, 45, 78], stool: [42, 42, 75], shelf: [90, 34, 180], diningchair: [46, 50, 82],
};

/** Material slot that actually drives a part for a given model. */
export function slotFor(p: Params, part: string): keyof Pick<Params, "frame" | "fabric" | "metal" | "accent"> {
  if (part === "legs") return p.kind === "sideboard" || ["hairpin", "sled", "swivel"].includes(p.legs) ? "metal" : "frame";
  if (p.kind === "sideboard" && ["body", "top", "doors"].includes(part)) return "frame";
  if (p.kind === "roundtable" && part === "base") return "frame";
  if (p.kind === "diningchair" && part === "back") return "frame";
  if ((p.kind === "arclamp" || p.kind === "tablelamp") && part === "shade") return "fabric";
  return PART_SLOT[part];
}
