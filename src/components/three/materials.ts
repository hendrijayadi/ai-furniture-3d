import * as THREE from "three";

export type MatGroup = "Wood" | "Fabric" | "Leather" | "Metal" | "Stone";
type Tex = "wood" | "boucle" | "linen" | "leather" | "brushed" | "marble" | "rattan" | "ceramic" | "lacquer";
export type MatDef = { id: string; label: string; group: MatGroup; color: string; tex: Tex; rough: number; metal?: number; sheen?: boolean; swatch: string };

const sw = (a: string, b: string) => `linear-gradient(135deg, ${a}, ${b})`;

export const MATERIALS: MatDef[] = [
  { id: "oak", label: "Natural oak", group: "Wood", color: "#cba174", tex: "wood", rough: 0.55, swatch: sw("#d9b07c", "#b98a55") },
  { id: "smoked-oak", label: "Smoked oak", group: "Wood", color: "#6e5039", tex: "wood", rough: 0.55, swatch: sw("#8a6a4e", "#5d4532") },
  { id: "walnut", label: "Walnut", group: "Wood", color: "#5a3720", tex: "wood", rough: 0.5, swatch: sw("#6a452b", "#3e2615") },
  { id: "teak", label: "Teak", group: "Wood", color: "#9c6a3c", tex: "wood", rough: 0.5, swatch: sw("#b07a47", "#80522b") },
  { id: "ash", label: "Ash", group: "Wood", color: "#dccbab", tex: "wood", rough: 0.6, swatch: sw("#e8dcc6", "#c9b89a") },
  { id: "black-ash", label: "Black ash", group: "Wood", color: "#262321", tex: "wood", rough: 0.45, swatch: sw("#3a3633", "#1b1918") },
  { id: "birch", label: "Birch ply", group: "Wood", color: "#dcc196", tex: "wood", rough: 0.6, swatch: sw("#e6cfa6", "#cdb28a") },
  { id: "rattan", label: "Rattan", group: "Wood", color: "#c49a60", tex: "rattan", rough: 0.7, swatch: "repeating-linear-gradient(45deg,#c9a36b 0 4px,#b38b55 4px 8px)" },
  { id: "lacquer", label: "White lacquer", group: "Wood", color: "#efebe4", tex: "lacquer", rough: 0.25, swatch: sw("#f2eee8", "#d8d2c8") },
  { id: "boucle", label: "Oatmeal bouclé", group: "Fabric", color: "#b3a28d", tex: "boucle", rough: 0.95, sheen: true, swatch: sw("#e2d8c8", "#c4b59e") },
  { id: "cream-boucle", label: "Cream bouclé", group: "Fabric", color: "#ece4d6", tex: "boucle", rough: 0.95, sheen: true, swatch: sw("#f4eee4", "#d9cfbf") },
  { id: "olive", label: "Olive linen", group: "Fabric", color: "#7c8a5a", tex: "linen", rough: 0.9, sheen: true, swatch: sw("#93a06d", "#66734a") },
  { id: "sage", label: "Sage velvet", group: "Fabric", color: "#8fa38a", tex: "linen", rough: 0.8, sheen: true, swatch: sw("#a6b8a1", "#73876e") },
  { id: "rust", label: "Rust wool", group: "Fabric", color: "#a5532e", tex: "linen", rough: 0.9, sheen: true, swatch: sw("#bf6a40", "#8a4222") },
  { id: "charcoal", label: "Charcoal wool", group: "Fabric", color: "#3b3a3a", tex: "linen", rough: 0.9, sheen: true, swatch: sw("#4a4949", "#2a2929") },
  { id: "linen", label: "Natural linen", group: "Fabric", color: "#cfc2a8", tex: "linen", rough: 0.9, sheen: true, swatch: sw("#ddd2bb", "#bcae92") },
  { id: "cognac", label: "Cognac leather", group: "Leather", color: "#8e4f27", tex: "leather", rough: 0.45, swatch: sw("#a8622f", "#6e3a1a") },
  { id: "black-leather", label: "Black leather", group: "Leather", color: "#1e1c1b", tex: "leather", rough: 0.4, swatch: sw("#302d2b", "#141312") },
  { id: "tan", label: "Tan aniline", group: "Leather", color: "#b88456", tex: "leather", rough: 0.5, swatch: sw("#c99768", "#9c6c42") },
  { id: "brass", label: "Brushed brass", group: "Metal", color: "#c9a25a", tex: "brushed", rough: 0.32, metal: 1, swatch: sw("#e0c27e", "#a8823c") },
  { id: "steel", label: "Brushed steel", group: "Metal", color: "#b8bcc0", tex: "brushed", rough: 0.35, metal: 1, swatch: sw("#d4d8dc", "#8e9296") },
  { id: "black-steel", label: "Black steel", group: "Metal", color: "#222222", tex: "brushed", rough: 0.45, metal: 0.9, swatch: sw("#3a3a3a", "#151515") },
  { id: "bronze", label: "Bronze", group: "Metal", color: "#7a5532", tex: "brushed", rough: 0.4, metal: 1, swatch: sw("#946a42", "#5a3d22") },
  { id: "marble", label: "Carrara marble", group: "Stone", color: "#ebe8e3", tex: "marble", rough: 0.2, swatch: sw("#f6f4f0", "#d6d2cc") },
  { id: "travertine", label: "Travertine", group: "Stone", color: "#d9c7a7", tex: "marble", rough: 0.6, swatch: sw("#e5d6bb", "#c4b08e") },
  { id: "ceramic", label: "Matte ceramic", group: "Stone", color: "#e3dccf", tex: "ceramic", rough: 0.75, swatch: sw("#ece6db", "#cfc6b6") },
  { id: "shade", label: "Linen shade", group: "Fabric", color: "#f1e7d4", tex: "linen", rough: 0.9, swatch: sw("#f8f0e2", "#ddd0b8") },
];
export const matById = (id: string) => MATERIALS.find((m) => m.id === id) ?? MATERIALS[0];

/* ---------- procedural textures (browser only) ---------- */
const cache = new Map<string, { map: THREE.Texture; bump: THREE.Texture }>();

function rng(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function draw(kind: Tex, color: string) {
  const S = 512;
  const c = document.createElement("canvas"); c.width = c.height = S;
  const b = document.createElement("canvas"); b.width = b.height = S;
  const g = c.getContext("2d")!; const h = b.getContext("2d")!;
  const r = rng(kind.length * 977 + color.length * 31 + 7);
  const base = new THREE.Color(color);
  const shade = (k: number) => { const t = base.clone(); t.offsetHSL(0, 0, k); return `#${t.getHexString()}`; };
  g.fillStyle = color; g.fillRect(0, 0, S, S);
  h.fillStyle = "#808080"; h.fillRect(0, 0, S, S);

  if (kind === "wood") {
    for (let y = 0; y < S; y += 1) {
      const w = Math.sin(y * 0.045 + Math.sin(y * 0.011) * 4) * 0.5 + 0.5;
      g.fillStyle = shade((w - 0.5) * 0.09 + (r() - 0.5) * 0.02);
      g.fillRect(0, y, S, 1);
    }
    for (let i = 0; i < 260; i++) {
      const y = r() * S; const len = 40 + r() * 300; const x = r() * S;
      g.strokeStyle = shade(-0.08 - r() * 0.06); g.globalAlpha = 0.35; g.lineWidth = 0.6 + r();
      g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + len / 3, y + (r() - 0.5) * 6, x + (2 * len) / 3, y + (r() - 0.5) * 6, x + len, y + (r() - 0.5) * 4); g.stroke();
      h.strokeStyle = "#5a5a5a"; h.globalAlpha = 0.5; h.lineWidth = 1; h.beginPath(); h.moveTo(x, y); h.lineTo(x + len, y); h.stroke();
    }
    g.globalAlpha = 1; h.globalAlpha = 1;
  } else if (kind === "boucle") {
    for (let i = 0; i < 9000; i++) {
      const x = r() * S, y = r() * S, rad = 1.5 + r() * 3.2;
      g.fillStyle = shade((r() - 0.5) * 0.16); g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
      const v = Math.floor(90 + r() * 140); h.fillStyle = `rgb(${v},${v},${v})`; h.beginPath(); h.arc(x, y, rad, 0, 7); h.fill();
    }
  } else if (kind === "linen" || kind === "rattan") {
    const step = kind === "rattan" ? 16 : 4;
    for (let y = 0; y < S; y += step) for (let x = 0; x < S; x += step) {
      const over = ((x + y) / step) % 2 === 0;
      g.fillStyle = shade((over ? 0.03 : -0.03) + (r() - 0.5) * 0.04); g.fillRect(x, y, step, step);
      h.fillStyle = over ? "#a0a0a0" : "#606060"; h.fillRect(x, y, step, step);
    }
    if (kind === "rattan") { g.strokeStyle = shade(-0.15); g.lineWidth = 1; for (let i = 0; i < S; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, S); g.moveTo(0, i); g.lineTo(S, i); g.stroke(); } }
  } else if (kind === "leather") {
    for (let i = 0; i < 6000; i++) {
      const x = r() * S, y = r() * S, rad = 1 + r() * 4;
      g.fillStyle = shade((r() - 0.5) * 0.06); g.globalAlpha = 0.5; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
      const v = Math.floor(100 + r() * 60); h.fillStyle = `rgb(${v},${v},${v})`; h.beginPath(); h.arc(x, y, rad, 0, 7); h.fill();
    }
    g.globalAlpha = 1;
  } else if (kind === "brushed") {
    for (let y = 0; y < S; y++) {
      g.fillStyle = shade((r() - 0.5) * 0.08); g.globalAlpha = 0.6; g.fillRect(0, y, S, 1);
      const v = Math.floor(110 + r() * 40); h.fillStyle = `rgb(${v},${v},${v})`; h.fillRect(0, y, S, 1);
    }
    g.globalAlpha = 1;
  } else if (kind === "marble") {
    for (let i = 0; i < 14; i++) {
      let x = r() * S, y = 0; g.strokeStyle = shade(-0.18 - r() * 0.15); g.globalAlpha = 0.25 + r() * 0.4; g.lineWidth = 0.6 + r() * 2;
      g.beginPath(); g.moveTo(x, y);
      while (y < S) { x += (r() - 0.5) * 40; y += 10 + r() * 20; g.lineTo(x, y); }
      g.stroke();
    }
    g.globalAlpha = 1;
  } else if (kind === "ceramic" || kind === "lacquer") {
    for (let i = 0; i < 3000; i++) { g.fillStyle = shade((r() - 0.5) * 0.04); g.globalAlpha = 0.4; g.fillRect(r() * S, r() * S, 2, 2); }
    g.globalAlpha = 1;
  }
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  const bump = new THREE.CanvasTexture(b);
  for (const t of [map, bump]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; }
  return { map, bump };
}

const matCache = new Map<string, THREE.MeshPhysicalMaterial>();

export function getMaterial(id: string): THREE.MeshPhysicalMaterial {
  const hit = matCache.get(id);
  if (hit) return hit;
  const d = matById(id);
  const key = `${d.tex}:${d.color}`;
  let t = cache.get(key);
  if (!t) { t = draw(d.tex, d.color); cache.set(key, t); }
  const repeat = d.tex === "boucle" ? 3 : d.tex === "linen" ? 4 : d.tex === "wood" ? 1.5 : 2;
  const map = t.map.clone(); map.repeat.set(repeat, repeat); map.needsUpdate = true;
  const bump = t.bump.clone(); bump.repeat.set(repeat, repeat); bump.needsUpdate = true;
  const m = new THREE.MeshPhysicalMaterial({
    map, bumpMap: bump, bumpScale: d.tex === "boucle" ? 3 : d.tex === "wood" ? 0.6 : 1,
    roughness: d.rough, metalness: d.metal ?? 0,
    sheen: d.sheen ? 0.6 : 0, sheenRoughness: 0.8, sheenColor: new THREE.Color(d.color).offsetHSL(0, 0, 0.15),
    clearcoat: d.tex === "lacquer" || d.tex === "marble" ? 0.6 : d.group === "Wood" ? 0.15 : 0, clearcoatRoughness: 0.4,
  });
  m.name = d.label;
  matCache.set(id, m);
  return m;
}

export function kelvinToColor(k: number) {
  const t = k / 100; let r: number, g: number, b: number;
  if (t <= 66) { r = 255; g = 99.47 * Math.log(t) - 161.12; b = t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04; }
  else { r = 329.7 * Math.pow(t - 60, -0.133); g = 288.12 * Math.pow(t - 60, -0.0755); b = 255; }
  const c = (v: number) => Math.min(255, Math.max(0, v)) / 255;
  return new THREE.Color(c(r), c(g), c(b));
}
