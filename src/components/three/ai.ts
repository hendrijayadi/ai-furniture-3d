import { MATERIALS, matById } from "./materials";
import { defaults, BASE_SIZE, KIND_LABEL, type Params, type Kind } from "./models";

/** Turns a plain-language edit into parameter changes. Runs locally, so it works without a backend. */
const KIND_WORDS: [RegExp, Kind][] = [
  [/\b(table|bedside|desk) lamp\b/, "tablelamp"], [/\b(arc|floor) lamp\b|\blamp\b/, "arclamp"],
  [/\bcoffee table\b|\bside table\b/, "coffee"], [/\b(dining|round|pedestal) table\b|\btable\b/, "roundtable"],
  [/\bsideboard|credenza|cabinet|dresser\b/, "sideboard"], [/\bstool\b/, "stool"], [/\bbook ?(shelf|case)|shelving|shelf\b/, "shelf"],
  [/\bsofa|couch|loveseat\b/, "sofa"], [/\bdining chair\b/, "diningchair"], [/\b(lounge chair|armchair|chair|seat)\b/, "lounge"],
];

const MAT_WORDS: [RegExp, string][] = [
  [/smoked oak/, "smoked-oak"], [/black ash|ebon/, "black-ash"], [/walnut/, "walnut"], [/teak/, "teak"], [/\bash\b/, "ash"], [/birch|plywood/, "birch"], [/\boak\b/, "oak"],
  [/rattan|cane|wicker/, "rattan"], [/lacquer|white wood/, "lacquer"],
  [/cream|ivory|white (boucle|bouclé|fabric)/, "cream-boucle"], [/bouc?l[eé]/, "boucle"], [/olive|green/, "olive"], [/sage|velvet/, "sage"],
  [/rust|terracotta|orange/, "rust"], [/charcoal|gr[ae]y|dark fabric/, "charcoal"], [/linen/, "linen"],
  [/cognac|leather/, "cognac"], [/black leather/, "black-leather"], [/\btan\b|aniline/, "tan"],
  [/brass|gold/, "brass"], [/steel|chrome|silver/, "steel"], [/black (metal|steel)/, "black-steel"], [/bronze/, "bronze"],
  [/marble/, "marble"], [/travertine|stone/, "travertine"], [/ceramic/, "ceramic"],
];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function applyPrompt(p: Params, raw: string, creativity = 40): { next: Params; changes: string[] } {
  const t = raw.toLowerCase();
  let n: Params = { ...p };
  const changes: string[] = [];

  for (const [re, k] of KIND_WORDS) {
    if (re.test(t) && /\b(make|new|create|turn|generate|design|a |an )/.test(t) && k !== p.kind) {
      n = defaults(k); changes.push(`New ${KIND_LABEL[k].toLowerCase()}`); break;
    }
    if (re.test(t)) break;
  }

  const seen = new Set<string>();
  for (const [re, id] of MAT_WORDS) {
    if (!re.test(t) || seen.has(matById(id).group)) continue;
    const m = matById(id); seen.add(m.group);
    if (m.group === "Wood") { n.frame = id; if (["coffee", "roundtable", "shelf"].includes(n.kind) && !/top/.test(t)) n.accent = id; }
    else if (m.group === "Fabric" || m.group === "Leather") { if (n.kind === "stool") n.fabric = id; else if (n.kind === "arclamp" || n.kind === "tablelamp") n.fabric = id; else n.fabric = id; }
    else if (m.group === "Metal") { n.metal = id; if (/legs?/.test(t) && n.legs !== "hairpin" && n.legs !== "sled" && n.legs !== "swivel") n.legs = "hairpin"; if (n.kind === "stool" && /seat/.test(t)) n.fabric = id; }
    else if (m.group === "Stone") n.accent = id;
    changes.push(m.label);
  }

  if (/taper/.test(t)) { n.legs = "tapered"; n.taper = clamp(n.taper + (/more|extra|strong/.test(t) ? 0.35 : 0.25), 0, 1); changes.push("Tapered legs"); }
  if (/straight legs?|square legs?/.test(t)) { n.legs = "straight"; changes.push("Straight legs"); }
  if (/hairpin|metal legs?|wire legs?/.test(t)) { n.legs = "hairpin"; changes.push("Hairpin legs"); }
  if (/sled|cantilever/.test(t)) { n.legs = "sled"; changes.push("Sled base"); }
  if (/swivel|office|star base/.test(t)) { n.legs = "swivel"; changes.push("Swivel base"); }

  const cm = t.match(/(\d{2,3})\s*cm\s*(wide|width|long)/);
  if (cm) { n.sx = clamp(+cm[1] / BASE_SIZE[n.kind][0], 0.5, 2); changes.push(`${cm[1]} cm wide`); }
  const ch = t.match(/(\d{2,3})\s*cm\s*(tall|high|height)/);
  if (ch) { n.sy = clamp(+ch[1] / BASE_SIZE[n.kind][2], 0.5, 2); changes.push(`${ch[1]} cm tall`); }
  if (/wider|broader/.test(t)) { n.sx = clamp(n.sx + 0.12, 0.5, 2); changes.push("Wider"); }
  if (/narrower|slimmer/.test(t)) { n.sx = clamp(n.sx - 0.1, 0.5, 2); changes.push("Narrower"); }
  if (/taller|higher(?! back)/.test(t)) { n.sy = clamp(n.sy + 0.1, 0.5, 2); changes.push("Taller"); }
  if (/lower(?! back)|shorter/.test(t)) { n.sy = clamp(n.sy - 0.1, 0.5, 2); changes.push("Lower"); }
  if (/deeper/.test(t)) { n.sz = clamp(n.sz + 0.1, 0.5, 2); changes.push("Deeper"); }
  if (/smaller|compact/.test(t)) { n.sx = clamp(n.sx - 0.1, 0.5, 2); n.sz = clamp(n.sz - 0.1, 0.5, 2); changes.push("More compact"); }
  if (/bigger|larger|oversized/.test(t)) { n.sx = clamp(n.sx + 0.1, 0.5, 2); n.sz = clamp(n.sz + 0.1, 0.5, 2); changes.push("Larger"); }

  if (/no arms|armless|remove (the )?arm/.test(t)) { n.arms = "none"; changes.push("No armrests"); }
  else if (/thin(ner)? arm|slim(mer)? arm/.test(t)) { n.arms = "thin"; changes.push("Thinner armrests"); }
  else if (/add arm|wide arm|chunky arm|thick(er)? arm/.test(t)) { n.arms = "standard"; changes.push("Fuller armrests"); }
  if (/high(er)? back|tall(er)? back/.test(t)) { n.back = "high"; changes.push("High back"); }
  if (/low(er)? back/.test(t)) { n.back = "low"; changes.push("Low back"); }
  if (/plump|soft(er)?|chunk|thick(er)? cushion|round(ed|er)?|cozy|cosy|padding/.test(t)) { n.cushion = clamp(n.cushion + 0.2, 0.6, 1.5); changes.push("Softer, rounder cushions"); }
  if (/flat(ter)?|thin(ner)? cushion|tailored|crisp/.test(t)) { n.cushion = clamp(n.cushion - 0.2, 0.6, 1.5); changes.push("Slimmer cushions"); }

  if (!changes.length) {
    n = remix(p, creativity, hash(t));
    changes.push("New take on the current design");
  }
  return { next: n, changes };
}

function hash(s: string) { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 100000; return h; }

export function remix(p: Params, creativity: number, seed: number): Params {
  let s = seed + 1;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const pick = (g: string[]) => { const list = MATERIALS.filter((m) => g.includes(m.group)); return list[Math.floor(r() * list.length)].id; };
  const amt = creativity / 100;
  const n = { ...p };
  if (r() < 0.4 + amt) n.frame = pick(["Wood"]);
  if (r() < 0.5 + amt) n.fabric = n.kind === "arclamp" || n.kind === "tablelamp" ? "shade" : pick(["Fabric", "Leather"]);
  if (r() < amt) n.metal = pick(["Metal"]);
  if (["coffee", "roundtable"].includes(n.kind) && r() < 0.5) n.accent = r() < 0.5 ? n.frame : pick(["Stone"]);
  if (n.kind === "tablelamp" || n.kind === "arclamp") n.accent = r() < 0.5 ? pick(["Stone"]) : n.accent;
  if (r() < amt * 0.8) n.legs = (["tapered", "straight", "hairpin", "sled"] as const)[Math.floor(r() * 4)];
  if (r() < amt) n.arms = (["standard", "thin", "none"] as const)[Math.floor(r() * 3)];
  if (r() < amt) n.back = r() < 0.5 ? "low" : "high";
  n.cushion = clamp(p.cushion + (r() - 0.5) * amt, 0.7, 1.4);
  n.sx = clamp(p.sx + (r() - 0.5) * 0.2 * amt, 0.7, 1.4);
  return n;
}

export const shortMat = (id: string) => { const w = matById(id).label.replace(/^Natural /, "").split(" ").pop() ?? ""; return w.charAt(0).toUpperCase() + w.slice(1); };

export function describe(p: Params, style = "") {
  const f = matById(p.frame).label.replace(/^Natural /, ""), c = matById(p.fabric).label;
  const legs = { tapered: "tapered legs", straight: "straight legs", hairpin: "hairpin legs", sled: "a sled base", swivel: "a swivel base" }[p.legs];
  switch (p.kind) {
    case "arclamp": return `Arc floor lamp, ${matById(p.metal).label.toLowerCase()} arm, ${matById(p.accent).label.toLowerCase()} base, ${c.toLowerCase()} shade.`;
    case "tablelamp": return `Table lamp with a ${matById(p.accent).label.toLowerCase()} body and pleated ${c.toLowerCase()} shade.`;
    case "coffee": case "roundtable": return `${KIND_LABEL[p.kind]} in ${f.toLowerCase()} with a ${matById(p.accent).label.toLowerCase()} top on ${legs}.`;
    case "sideboard": case "shelf": return `${KIND_LABEL[p.kind]} in ${f.toLowerCase()}${p.kind === "sideboard" ? ", ribbed doors" : ""}, ${matById(p.metal).label.toLowerCase()} details.`;
    default: {
      const lg = { tapered: "tapered", straight: "straight-leg", hairpin: "hairpin-leg", sled: "sled-base", swivel: "swivel" }[p.legs];
      const seat = Math.round((p.kind === "sofa" ? 44 : p.kind === "diningchair" ? 46 : 42) * p.sy);
      return `${p.back === "high" ? "High-back" : "Low"}${style ? ` ${style}` : ""} ${KIND_LABEL[p.kind].toLowerCase()}, ${lg} ${f.toLowerCase()} frame, ${c.toLowerCase()} cushions${p.arms === "thin" ? ", slim arms" : p.arms === "none" ? ", armless" : ""}, ${seat} cm seat height.`;
    }
  }
}
