"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft01Icon, ArrowUpDownIcon, SparklesIcon, PaintBrush02Icon, AiBrain01Icon, ArrowDown01Icon, Chair01Icon, Sofa01Icon, Lamp02Icon,
  Layers01Icon, CubeIcon, ShapesIcon, PaintBoardIcon, Sun03Icon, Idea01Icon, Share08Icon, Download04Icon, MoreHorizontalIcon,
  RefreshIcon, Tick02Icon, GridIcon, HierarchyIcon, Add01Icon, Copy01Icon, Delete02Icon, Cursor01Icon, MagicWand01Icon,
  Undo02Icon, Redo02Icon, ImageAdd01Icon, Cancel01Icon, Search01Icon, Move01Icon, RulerIcon, ArrowRight01Icon, ArrowDataTransferHorizontalIcon,
  MinusSignIcon, CheckmarkCircle02Icon, ViewIcon, ViewOffIcon, Table01Icon, Cabinet01Icon, Bookshelf01Icon, Chair03Icon, ArrowExpand01Icon,
  Rotate360Icon, CenterFocusIcon, Image01Icon, ThreeDMoveIcon, ThreeDRotateIcon, ThreeDScaleIcon, KeyboardIcon, Moon02Icon,
} from "@hugeicons/core-free-icons";
import { Icon } from "../Icon";
import { AppShell } from "../AppShell";
import { useTheme } from "../Theme";
import {
  Viewport3D, defaults, variationsFor, KIND_LABEL, KIND_PARTS, PART_LABEL, slotFor, BASE_SIZE, PRODUCT_PARAMS,
  type Params, type Kind, type LegStyle, type ViewportApi, type Xform, type EnvName, type Mood, type Unit,
} from "../three";
import { MATERIALS, matById, type MatGroup } from "../three/materials";
import { applyPrompt, remix, describe } from "../three/ai";

type Tool = "select" | "transform" | "measure" | "material" | "parts" | "ai" | "lighting" | "layers" | "compare" | "add" | "keys" | null;
type IconT = Parameters<typeof Icon>[0]["icon"];
type Snap = { p: Params; xf: Xform; label: string };

const CATS: { label: string; kind: Kind; icon: IconT }[] = [
  { label: "Seating", kind: "lounge", icon: Chair01Icon }, { label: "Sofa", kind: "sofa", icon: Sofa01Icon }, { label: "Lighting", kind: "arclamp", icon: Lamp02Icon },
  { label: "Table", kind: "coffee", icon: Table01Icon }, { label: "Storage", kind: "sideboard", icon: Cabinet01Icon }, { label: "Stool", kind: "stool", icon: Chair03Icon },
];
const ADD: { kind: Kind; icon: IconT }[] = [
  { kind: "lounge", icon: Chair01Icon }, { kind: "diningchair", icon: Chair03Icon }, { kind: "sofa", icon: Sofa01Icon }, { kind: "coffee", icon: Table01Icon },
  { kind: "roundtable", icon: Table01Icon }, { kind: "sideboard", icon: Cabinet01Icon }, { kind: "shelf", icon: Bookshelf01Icon }, { kind: "stool", icon: Chair03Icon },
  { kind: "arclamp", icon: Lamp02Icon }, { kind: "tablelamp", icon: Lamp02Icon },
];
const LEGS: { id: LegStyle; n: string; d: string }[] = [
  { id: "tapered", n: "Tapered", d: "Solid wood · current frame" }, { id: "straight", n: "Straight", d: "Square section" }, { id: "hairpin", n: "Hairpin", d: "Steel rod" },
  { id: "sled", n: "Sled base", d: "Bent steel tube" }, { id: "swivel", n: "Swivel base", d: "5-star with casters" },
];
const STYLES: Record<string, Partial<Params>> = {
  Scandinavian: { frame: "oak", fabric: "boucle", legs: "tapered", cushion: 1 },
  Japandi: { frame: "black-ash", fabric: "linen", legs: "straight", cushion: 0.85 },
  "Mid-century": { frame: "walnut", fabric: "rust", legs: "tapered", taper: 0.9 },
  "Soft modern": { frame: "ash", fabric: "cream-boucle", cushion: 1.35, arms: "standard" },
  Industrial: { frame: "smoked-oak", fabric: "cognac", legs: "hairpin", metal: "black-steel" },
};
const ENVS: { n: EnvName; c: string }[] = [
  { n: "Studio", c: "radial-gradient(circle at 50% 40%,#5a4434,#1c1410)" }, { n: "Daylight", c: "radial-gradient(circle at 50% 30%,#f4f8ff,#9fb3c8)" },
  { n: "Warm evening", c: "radial-gradient(circle at 50% 50%,#f0a06a,#5c2d14)" }, { n: "Gallery", c: "radial-gradient(circle at 50% 50%,#ffffff,#8a8a8a)" },
];
const KEYS: [string, string][] = [["W / E / R", "Move · Rotate · Scale"], ["Esc", "Deselect, close panel"], ["Delete", "Hide selected part"], ["⌘Z / ⇧⌘Z", "Undo · Redo"], ["F", "Frame the model"], ["G", "Toggle floor grid"], ["X", "Exploded view"], ["M", "Measurements"], ["Space", "Auto-rotate"], ["?", "This list"]];

function Popover({ title, sub, icon, onClose, children, style }: { title: string; sub?: string; icon: IconT; onClose: () => void; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className="popover col g12" style={{ position: "absolute", width: 260, padding: 14, zIndex: 20, animation: "pop .18s ease", maxHeight: "calc(100% - 220px)", overflowY: "auto", ...style }}>
      <div className="row g10">
        <span className="row center" style={{ width: 28, height: 28, borderRadius: "50%", border: "1px solid var(--border-subtle)" }}><Icon icon={icon} size={14} /></span>
        <span className="col grow"><span className="label-sm">{title}</span>{sub && <span className="para-xs t-secondary">{sub}</span>}</span>
        <button onClick={onClose} className="t-secondary" aria-label="Close"><Icon icon={Cancel01Icon} size={14} /></button>
      </div>
      {children}
    </div>
  );
}

function NumField({ label, value, onChange, accent, step = 1 }: { label: string; value: number; onChange: (v: number) => void; accent?: boolean; step?: number }) {
  return (
    <label className="row g4 para-xs" style={{ flex: 1, height: 30, padding: "0 8px", borderRadius: 8, background: "var(--surface-field)", border: accent ? "1px solid var(--text-body)" : "1px solid transparent" }}>
      <span className="t-secondary">{label}</span>
      <input type="number" step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="mono" style={{ width: "100%", background: "none", border: 0, outline: "none", fontSize: 11 }} />
    </label>
  );
}

function Slider({ label, value, min, max, step = 1, display, onChange }: { label: string; value: number; min: number; max: number; step?: number; display: string; onChange: (v: number) => void }) {
  return (
    <div className="col g6">
      <div className="row between para-xs"><span className="t-body">{label}</span><span className="mono">{display}</span></div>
      <input type="range" className="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} aria-label={label} />
    </div>
  );
}

const pick = (on: boolean): React.CSSProperties => ({ background: on ? "#f59a5514" : "var(--surface-field)", border: on ? "1px solid var(--accent-400)" : "1px solid var(--border-tile)", color: on ? "var(--text-accent)" : "var(--text-body)" });
const groupSlot = (g: MatGroup): keyof Pick<Params, "frame" | "fabric" | "metal" | "accent"> => (g === "Wood" ? "frame" : g === "Metal" ? "metal" : g === "Stone" ? "accent" : "fabric");
const slotLabel = { frame: "Frame", fabric: "Upholstery", metal: "Metal", accent: "Top / base" };
const NAMES: Partial<Record<Kind, string>> = { lounge: "Oslo Lounge Chair", sofa: "Bergen Sofa", arclamp: "Arc Floor Lamp", coffee: "Walnut Coffee Table", sideboard: "Ribbed Sideboard", stool: "Bar Stool" };

export function Editor() {
  const sp = useSearchParams();
  const { theme, setTheme } = useTheme();
  const initial = useMemo<Params>(() => {
    const prod = sp.get("product"); const kind = sp.get("kind") as Kind | null;
    if (prod && PRODUCT_PARAMS[prod]) return PRODUCT_PARAMS[prod];
    if (kind && KIND_LABEL[kind]) return defaults(kind);
    return defaults("lounge");
  }, [sp]);

  const [p, setP] = useState<Params>(initial);
  const [xf, setXf] = useState<Xform>({ pos: [0, 0, 0], rot: [0, 0, 0], scale: [1, 1, 1] });
  const [hist, setHist] = useState<{ past: Snap[]; future: Snap[] }>({ past: [], future: [] });
  const [prevVersion, setPrevVersion] = useState<Params>(() => ({ ...initial, frame: "walnut", fabric: "olive" }));

  const [tool, setTool] = useState<Tool>((sp.get("panel") as Tool) ?? null);
  const [mode, setMode] = useState<"ai" | "manual">("ai");
  const [view, setView] = useState<"ortho" | "persp">("persp");
  const [vars, setVars] = useState(4);
  const [detail, setDetail] = useState<"standard" | "high">("high");
  const [style, setStyle] = useState("Scandinavian");
  const [mood, setMood] = useState<Mood>("Studio");
  const [creativity, setCreativity] = useState(38);
  const [variants, setVariants] = useState<Params[]>(() => variationsFor(initial));
  const [variant, setVariant] = useState(0);
  const [genStats, setGenStats] = useState({ n: 4, s: 12, c: 4 });
  const [matTab, setMatTab] = useState<MatGroup>("Wood");
  const [matQuery, setMatQuery] = useState("");
  const [unit, setUnit] = useState<Unit>("cm");
  const [tmode, setTmode] = useState<"translate" | "rotate" | "scale">("rotate");
  const [env, setEnv] = useState<EnvName>("Studio");
  const [intensity, setIntensity] = useState(80);
  const [temp, setTemp] = useState(45);
  const [soft, setSoft] = useState(60);
  const [shadow, setShadow] = useState(true);
  const [zoom, setZoom] = useState(100);
  const [aiText, setAiText] = useState("Make the armrests thinner and the cushions softer");
  const [prompt, setPrompt] = useState(sp.get("prompt") ?? "");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");
  const [realWorld, setRealWorld] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const [hidden, setHidden] = useState<string[]>([]);
  const [explodeOn, setExplodeOn] = useState(false);
  const [explode, setExplode] = useState(0);
  const [wire, setWire] = useState(false);
  const [spin, setSpin] = useState(false);
  const [grid, setGrid] = useState(true);
  const [dup, setDup] = useState(false);
  const [menu, setMenu] = useState<"export" | "more" | null>(null);
  const api = useRef<ViewportApi>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const flash = useCallback((m: string) => { setToast(m); clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToast(""), 2600); }, []);
  const t = (x: Tool) => setTool((cur) => (cur === x ? null : x));
  const kelvin = Math.round(2700 + temp * 40);
  const parts = KIND_PARTS[p.kind];
  const [bw, bd, bh] = BASE_SIZE[p.kind];
  const dims = { w: Math.round(bw * p.sx * xf.scale[0]), d: Math.round(bd * p.sz * xf.scale[2]), h: Math.round(bh * p.sy * xf.scale[1]) };
  const conv = (cm: number) => (unit === "cm" ? Math.round(cm) : unit === "mm" ? Math.round(cm * 10) : +(cm / 2.54).toFixed(1));
  const name = NAMES[p.kind] ?? KIND_LABEL[p.kind];

  /* ---------- history ---------- */
  const commit = useCallback((np: Params, nxf: Xform | null, label: string) => {
    setHist((h) => ({ past: [...h.past.slice(-60), { p, xf, label }], future: [] }));
    setP(np); if (nxf) setXf(nxf);
  }, [p, xf]);
  const undo = useCallback(() => {
    const s = hist.past[hist.past.length - 1]; if (!s) return flash("Nothing to undo");
    setHist({ past: hist.past.slice(0, -1), future: [...hist.future, { p, xf, label: s.label }] }); setP(s.p); setXf(s.xf); flash(`Undid: ${s.label}`);
  }, [p, xf, hist, flash]);
  const redo = useCallback(() => {
    const s = hist.future[hist.future.length - 1]; if (!s) return flash("Nothing to redo");
    setHist({ past: [...hist.past, { p, xf, label: s.label }], future: hist.future.slice(0, -1) }); setP(s.p); setXf(s.xf); flash(`Redid: ${s.label}`);
  }, [p, xf, hist, flash]);
  const setParam = <K extends keyof Params>(k: K, v: Params[K], label: string) => commit({ ...p, [k]: v }, null, label);

  /* ---------- exploded view animation ---------- */
  useEffect(() => {
    const target = explodeOn ? 1 : 0; let raf = 0; const start = performance.now(); const from = explode;
    const step = (now: number) => { const k = Math.min(1, (now - start) / 450); const e = 1 - Math.pow(1 - k, 3); setExplode(from + (target - from) * e); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [explodeOn]);

  /* ---------- AI actions (run locally) ---------- */
  const runAI = useCallback((text: string, scope?: string) => {
    if (!text.trim()) return;
    setBusy(true);
    setTimeout(() => {
      const { next, changes } = applyPrompt(p, scope ? `${text} ${scope}` : text, creativity);
      if (next.kind !== p.kind) { setSelected(null); setHidden([]); setVariants(variationsFor(next)); setVariant(0); }
      setPrevVersion(p);
      commit(next, next.kind !== p.kind ? { pos: [0, 0, 0], rot: [0, 0, 0], scale: [1, 1, 1] } : null, changes.join(", "));
      setBusy(false);
      flash(`AI · ${changes.slice(0, 3).join(" · ")}`);
    }, 1500);
  }, [p, creativity, commit, flash]);

  const regenerate = useCallback(() => {
    setBusy(true);
    setTimeout(() => {
      const seed = Math.floor(Math.random() * 99999);
      const list = Array.from({ length: vars }, (_, i) => (i === 0 ? p : remix(p, creativity, seed + i * 101)));
      setVariants(list); setVariant(0); setGenStats({ n: vars, s: 8 + Math.round(Math.random() * 9), c: vars });
      setBusy(false); flash(`Generated ${vars} new variations`);
    }, 1400);
  }, [vars, p, creativity, flash]);

  const switchKind = (k: Kind, label?: string) => {
    if (k === p.kind) return;
    const np = defaults(k);
    setSelected(null); setHidden([]); setVariants(variationsFor(np)); setVariant(0); setPrevVersion(p);
    commit(np, { pos: [0, 0, 0], rot: [0, 0, 0], scale: [1, 1, 1] }, label ?? `New ${KIND_LABEL[k].toLowerCase()}`);
    flash(`Loaded ${KIND_LABEL[k].toLowerCase()}`);
  };

  /* ---------- exports ---------- */
  const doExport = async (kind: "glb" | "usdz" | "png") => {
    setMenu(null);
    const file = name.toLowerCase().replace(/\s+/g, "-");
    try {
      if (kind === "png") { const url = api.current?.screenshot(); if (!url) return; const a = document.createElement("a"); a.href = url; a.download = `${file}.png`; a.click(); flash("Saved a PNG of the viewport"); }
      if (kind === "glb") { await api.current?.exportGLB(file); flash(`Downloaded ${file}.glb`); }
      if (kind === "usdz") { await api.current?.exportUSDZ(file); flash(`Downloaded ${file}.usdz for AR on iPhone`); }
    } catch { flash("Export failed. Try again."); }
  };

  /* ---------- keyboard ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable) return;
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "z") { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
      if (mod && e.key.toLowerCase() === "y") { e.preventDefault(); redo(); return; }
      if (mod) return;
      const k = e.key.toLowerCase();
      if (k === "w") { setTmode("translate"); setTool("transform"); }
      else if (k === "e") { setTmode("rotate"); setTool("transform"); }
      else if (k === "r") { setTmode("scale"); setTool("transform"); }
      else if (k === "escape") { setSelected(null); setTool(null); setMenu(null); }
      else if (k === "delete" || k === "backspace") { if (selected) { setHidden((h) => [...h, selected]); flash(`Hid ${PART_LABEL[selected]}`); setSelected(null); } }
      else if (k === "f") { api.current?.reset(); setZoom(100); }
      else if (k === "g") setGrid((g) => !g);
      else if (k === "x") setExplodeOn((x) => !x);
      else if (k === "m") t("measure");
      else if (k === " ") { e.preventDefault(); setSpin((s) => !s); }
      else if (k === "?") t("keys");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo, selected, flash]);

  /* ---------- scene ---------- */
  const offset = (bw / 100) * p.sx * 0.62 + 0.12;
  const models = tool === "compare"
    ? [{ p, id: "cur", offset: offset, label: "Current" }, { p: prevVersion, id: "prev", offset: -offset, label: "Previous version" }]
    : dup ? [{ p, id: "cur", offset: 0 }, { p, id: "dup", offset: offset * 2 }] : [{ p, id: "cur" }];
  const onPick = useCallback((part: string | null) => {
    setSelected(part);
    if (part) setMatTab(matById(p[slotFor(p, part)]).group);
  }, [p]);

  const toolbar: { k: Tool | "dup" | "del"; icon: IconT; label: string }[] = [
    { k: "add", icon: Add01Icon, label: "Add object" }, { k: "dup", icon: Copy01Icon, label: "Duplicate" },
    { k: "material", icon: PaintBoardIcon, label: "Materials" }, { k: "parts", icon: HierarchyIcon, label: "Parts" },
    { k: "lighting", icon: Sun03Icon, label: "Lighting" }, { k: "del", icon: Delete02Icon, label: "Hide selected part" },
    { k: "select", icon: Cursor01Icon, label: "Select" }, { k: "ai", icon: MagicWand01Icon, label: "AI edit" },
  ];
  const matsShown = MATERIALS.filter((m) => m.group === matTab && m.id !== "shade" && (!matQuery || m.label.toLowerCase().includes(matQuery.toLowerCase())));
  const targetSlot = selected ? slotFor(p, selected) : groupSlot(matTab);
  const hasLegs = parts.includes("legs");

  return (
    <AppShell hideTopbar>
      <div className="editor">
        {/* live 3D viewport, full bleed behind the floating panels */}
        <div className="editor-canvas">
          <Viewport3D
            api={api} models={models} ortho={view === "ortho"} autoRotate={spin} grid={grid} mood={mood} env={env} intensity={intensity} kelvin={kelvin} softness={soft} shadow={shadow}
            selected={selected} hidden={hidden} explode={explode} wire={wire} onPick={onPick}
            transformMode={tool === "transform" ? tmode : null} xform={xf} onXform={(n) => commit(p, n, tmode === "rotate" ? "Rotate" : tmode === "scale" ? "Scale" : "Move")}
            measure={tool === "measure" ? unit : null} zoom={zoom} scanning={busy} fitPadding={1.55} dpr={detail === "high" ? [1, 2] : 1}
            style={{ position: "absolute", inset: 0 }}
          />
        </div>

        {/* top bar */}
        <div className="editor-top">
          <div className="glass row g10" style={{ width: 290, padding: "6px 10px 6px 6px", borderRadius: 999 }}>
            <Link href="/projects" className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Back"><Icon icon={ArrowLeft01Icon} size={16} /></Link>
            <span className="col grow"><span className="label-sm">{name}</span><span className="para-xs t-secondary">Project · Furniture{hist.past.length ? ` · ${hist.past.length} edit${hist.past.length > 1 ? "s" : ""}` : ""}</span></span>
            <button onClick={() => t("add")} className="t-secondary" aria-label="Switch piece"><Icon icon={ArrowUpDownIcon} size={16} /></button>
          </div>
          <div className="segmented glass">
            <button className={view === "ortho" ? "active" : ""} onClick={() => setView("ortho")}>Orthographic</button>
            <button className={view === "persp" ? "active" : ""} onClick={() => setView("persp")}>Perspective</button>
          </div>
          <div className="glass row g6" style={{ padding: 5, borderRadius: 999, position: "relative" }}>
            <Link href="/share" className="btn btn-secondary" style={{ height: 36 }}><Icon icon={Share08Icon} size={16} />Share</Link>
            <button className="btn btn-inverse" style={{ height: 36 }} onClick={() => setMenu(menu === "export" ? null : "export")}><Icon icon={Download04Icon} size={16} />Export</button>
            <button className="icon-btn sm" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme"><Icon icon={theme === "dark" ? Sun03Icon : Moon02Icon} size={18} /></button>
            <button className="icon-btn sm" aria-label="More" onClick={() => setMenu(menu === "more" ? null : "more")}><Icon icon={MoreHorizontalIcon} size={18} /></button>
            {menu === "export" && (
              <div className="popover col" style={{ position: "absolute", right: 0, top: 52, width: 250, padding: 6, zIndex: 30 }}>
                {([["glb", CubeIcon, "Download GLB", "Web, Blender, Unity"], ["usdz", ImageAdd01Icon, "Download USDZ", "AR Quick Look on iPhone"], ["png", Image01Icon, "Save PNG", "Snapshot of the viewport"]] as const).map(([k, ic, l, d]) => (
                  <button key={k} className="list-row" onClick={() => doExport(k)}><Icon icon={ic} size={16} /><span className="col grow" style={{ textAlign: "left" }}><span className="label-xs">{l}</span><span className="para-xs t-secondary">{d}</span></span></button>
                ))}
                <Link href="/export" className="list-row para-xs t-accent">More formats, cut list, render <Icon icon={ArrowRight01Icon} size={14} /></Link>
              </div>
            )}
            {menu === "more" && (
              <div className="popover col" style={{ position: "absolute", right: 0, top: 52, width: 230, padding: 6, zIndex: 30 }}>
                <Link href="/share/versions" className="list-row para-xs">Version history</Link>
                <Link href="/render" className="list-row para-xs">Render this model</Link>
                <Link href="/room" className="list-row para-xs">Place in a room</Link>
                <button className="list-row para-xs" onClick={() => { setMenu(null); setTool("keys"); }}>Keyboard shortcuts <span className="kbd" style={{ marginLeft: "auto" }}>?</span></button>
              </div>
            )}
          </div>
        </div>

        {/* left panel */}
        <aside className="glass editor-left col g16">
          <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>
            <button className={`grow ${mode === "ai" ? "active" : ""}`} style={{ justifyContent: "center" }} onClick={() => setMode("ai")} aria-label="AI settings"><Icon icon={SparklesIcon} size={16} /></button>
            <button className={`grow ${mode === "manual" ? "active" : ""}`} style={{ justifyContent: "center" }} onClick={() => setMode("manual")} aria-label="Manual settings"><Icon icon={PaintBrush02Icon} size={16} /></button>
          </div>
          {mode === "ai" ? <>
            <div className="col g8"><span className="row g6 para-sm t-body"><Icon icon={AiBrain01Icon} size={16} />AI model</span>
              <label className="input" style={{ height: 56, borderRadius: 14 }}><span className="col grow"><select defaultValue="pro2" style={{ fontWeight: 500 }}><option value="pro2">Form Pro 2</option><option value="fast">Form Fast</option><option value="pro1">Form Pro 1</option></select><span className="para-xs t-secondary">High-fidelity furniture generation</span></span><Icon icon={ArrowDown01Icon} size={16} /></label>
            </div>
            <div className="col g8"><span className="row g6 para-sm t-body"><Icon icon={Chair01Icon} size={16} />Category</span>
              <div className="row wrap g6">{CATS.map((c) => {
                const on = c.kind === p.kind || (c.kind === "coffee" && p.kind === "roundtable") || (c.kind === "sideboard" && p.kind === "shelf") || (c.kind === "arclamp" && p.kind === "tablelamp") || (c.kind === "lounge" && p.kind === "diningchair");
                return <button key={c.label} className={`chip sm ${on ? "active" : ""}`} onClick={() => switchKind(c.kind)}><Icon icon={c.icon} size={14} />{c.label}</button>;
              })}</div>
            </div>
            <div className="row between para-sm t-body"><span className="row g6"><Icon icon={Layers01Icon} size={16} />Total variations</span>
              <span className="row g8"><button onClick={() => setVars(Math.max(1, vars - 1))} aria-label="Fewer"><Icon icon={MinusSignIcon} size={14} /></button><span className="label-sm">{vars}</span><button onClick={() => setVars(Math.min(6, vars + 1))} aria-label="More"><Icon icon={Add01Icon} size={14} /></button></span></div>
            <div className="col g8"><span className="row g6 para-sm t-body"><Icon icon={CubeIcon} size={16} />Mesh detail</span>
              <div className="grid-2" style={{ gap: 8 }}>
                {([["standard", "Standard", "~20k tris", CubeIcon], ["high", "High detail", "~120k tris", ShapesIcon]] as const).map(([k, l, s, ic]) => (
                  <button key={k} onClick={() => setDetail(k)} className="col center g6" style={{ padding: "16px 8px", borderRadius: 14, ...pick(detail === k) }}>
                    <Icon icon={ic} size={28} strokeWidth={1.3} /><span className="label-sm">{l}</span><span className="para-xs t-secondary">{s}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="col g8"><span className="row g6 para-sm t-body"><Icon icon={PaintBoardIcon} size={16} />Style</span>
              <label className="input" style={{ height: 40, borderRadius: 12 }}><select value={style} onChange={(e) => { setStyle(e.target.value); commit({ ...p, ...STYLES[e.target.value] }, null, `${e.target.value} style`); flash(`Applied ${e.target.value} style`); }}>{Object.keys(STYLES).map((s) => <option key={s}>{s}</option>)}</select><Icon icon={ArrowDown01Icon} size={16} /></label>
            </div>
            <div className="col g8"><span className="row g6 para-sm t-body"><Icon icon={Idea01Icon} size={16} />Lighting mood</span>
              <div className="grid-3" style={{ gap: 8 }}>{([["Studio", Sun03Icon], ["Soft", Idea01Icon], ["Natural", Lamp02Icon]] as const).map(([m, ic]) => (
                <button key={m} onClick={() => setMood(m)} className="col center g6 para-xs" style={{ padding: "12px 4px", borderRadius: 12, ...pick(mood === m) }}><Icon icon={ic} size={18} />{m}</button>
              ))}</div>
            </div>
            <div className="col g8"><span className="row g6 para-sm t-body"><Icon icon={SparklesIcon} size={16} />Creativity level</span>
              <div style={{ position: "relative", height: 32, borderRadius: 10, background: "var(--surface-field)", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, width: `${creativity}%`, background: "linear-gradient(90deg,#6b3d20,#c47b45)", borderRadius: 10 }} />
                <input type="range" min={0} max={100} value={creativity} onChange={(e) => setCreativity(+e.target.value)} aria-label="Creativity" style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }} />
              </div>
              <div className="row between para-xs t-secondary"><span>Faithful</span><span>Experimental</span></div>
            </div>
            <div className="col g8"><span className="row g6 para-sm t-body"><Icon icon={ImageAdd01Icon} size={16} />Texture resolution</span>
              <label className="input" style={{ height: 40, borderRadius: 12 }}><select defaultValue="4K · PBR"><option>2K · PBR</option><option>4K · PBR</option><option>8K · PBR</option></select><Icon icon={ArrowDown01Icon} size={16} /></label>
            </div>
            <button className="btn btn-secondary" onClick={regenerate} disabled={busy}><Icon icon={SparklesIcon} size={16} />Generate {vars} variations</button>
          </> : <>
            <div className="row between"><span className="label-sm">{selected ? `Selected · ${PART_LABEL[selected]}` : "Whole object"}</span>{selected && <button className="para-xs t-secondary" onClick={() => setSelected(null)}>Clear</button>}</div>
            <span className="para-xs t-secondary">Size (cm)</span>
            <div className="row g6">
              <NumField label="W" value={dims.w} onChange={(v) => setParam("sx", Math.max(0.4, v / bw / xf.scale[0]), "Width")} />
              <NumField label="D" value={dims.d} onChange={(v) => setParam("sz", Math.max(0.4, v / bd / xf.scale[2]), "Depth")} />
              <NumField label="H" value={dims.h} onChange={(v) => setParam("sy", Math.max(0.4, v / bh / xf.scale[1]), "Height")} />
            </div>
            <span className="para-xs t-secondary">Rotation (°)</span>
            <div className="row g6">{(["X", "Y", "Z"] as const).map((a, i) => <NumField key={a} label={a} value={xf.rot[i]} accent={a === "Y"} onChange={(v) => { const r = [...xf.rot] as Xform["rot"]; r[i] = v; commit(p, { ...xf, rot: r }, "Rotate"); }} />)}</div>
            {(["frame", "fabric"] as const).map((slot) => (
              <div key={slot} className="col g6">
                <span className="para-xs t-secondary">{slotLabel[slot]} · {matById(p[slot]).label}</span>
                <div className="row wrap g8">{MATERIALS.filter((m) => (slot === "frame" ? m.group === "Wood" : m.group === "Fabric" || m.group === "Leather") && m.id !== "shade").slice(0, 8).map((m) => (
                  <button key={m.id} className={`swatch ${p[slot] === m.id ? "active" : ""}`} style={{ background: m.swatch }} onClick={() => setParam(slot, m.id, `${slotLabel[slot]}: ${m.label}`)} aria-label={m.label} title={m.label} />
                ))}</div>
              </div>
            ))}
            {hasLegs && <>
              <span className="para-xs t-secondary">Legs</span>
              <label className="input" style={{ height: 40, borderRadius: 12 }}><select value={p.legs} onChange={(e) => setParam("legs", e.target.value as LegStyle, "Legs")}>{LEGS.map((l) => <option key={l.id} value={l.id}>{l.n}</option>)}</select></label>
            </>}
            {(p.kind === "lounge" || p.kind === "sofa") && <>
              <span className="para-xs t-secondary">Armrests</span>
              <div className="segmented" style={{ background: "var(--surface-field)" }}>{(["standard", "thin", "none"] as const).map((a) => <button key={a} className={`grow ${p.arms === a ? "active" : ""}`} style={{ height: 30, justifyContent: "center", textTransform: "capitalize" }} onClick={() => setParam("arms", a, "Armrests")}>{a}</button>)}</div>
              <span className="para-xs t-secondary">Back</span>
              <div className="segmented" style={{ background: "var(--surface-field)" }}>{(["low", "high"] as const).map((a) => <button key={a} className={`grow ${p.back === a ? "active" : ""}`} style={{ height: 30, justifyContent: "center", textTransform: "capitalize" }} onClick={() => setParam("back", a, "Back height")}>{a}</button>)}</div>
            </>}
            <Slider label="Cushion and edge softness" value={p.cushion} min={0.6} max={1.5} step={0.05} display={`${Math.round(p.cushion * 100)}%`} onChange={(v) => setP({ ...p, cushion: v })} />
            {p.legs === "tapered" && <Slider label="Leg taper" value={p.taper} min={0} max={1} step={0.05} display={`${Math.round(p.taper * 100)}%`} onChange={(v) => setP({ ...p, taper: v })} />}
            <Slider label="Exploded view" value={explode} min={0} max={1} step={0.01} display={`${Math.round(explode * 100)}%`} onChange={(v) => setExplode(v)} />
          </>}
        </aside>

        {/* mini tools */}
        <div className="col g8 editor-mini">
          <div className="glass col g6" style={{ padding: 5, borderRadius: 999 }}>
            <button className={`rail-item ${grid ? "active" : ""}`} onClick={() => setGrid(!grid)} aria-label="Floor grid" title="Floor grid (G)"><Icon icon={GridIcon} size={18} /></button>
            <button className={`rail-item ${tool === "transform" ? "active" : ""}`} onClick={() => t("transform")} aria-label="Transform" title="Transform (W/E/R)"><Icon icon={Move01Icon} size={18} /></button>
            <button className={`rail-item ${tool === "layers" ? "active" : ""}`} onClick={() => t("layers")} aria-label="Layers" title="Layers"><Icon icon={HierarchyIcon} size={18} /></button>
          </div>
          <div className="glass col g6" style={{ padding: 5, borderRadius: 999 }}>
            <button className={`rail-item ${tool === "measure" ? "active" : ""}`} onClick={() => t("measure")} aria-label="Measure" title="Measure (M)"><Icon icon={RulerIcon} size={18} /></button>
            <button className={`rail-item ${explodeOn ? "active" : ""}`} onClick={() => setExplodeOn(!explodeOn)} aria-label="Exploded view" title="Exploded view (X)"><Icon icon={ArrowExpand01Icon} size={18} /></button>
            <button className={`rail-item ${wire ? "active" : ""}`} onClick={() => setWire(!wire)} aria-label="Wireframe" title="Wireframe"><Icon icon={CubeIcon} size={18} /></button>
            <button className={`rail-item ${spin ? "active" : ""}`} onClick={() => setSpin(!spin)} aria-label="Auto-rotate" title="Auto-rotate (Space)"><Icon icon={Rotate360Icon} size={18} /></button>
            <button className="rail-item" onClick={() => { api.current?.reset(); setZoom(100); }} aria-label="Frame model" title="Frame model (F)"><Icon icon={CenterFocusIcon} size={18} /></button>
          </div>
        </div>

        {/* selection chip */}
        {selected && tool !== "compare" && (
          <div className="glass row g8 editor-chip">
            <span className="dot" style={{ background: "var(--accent-400)" }} />
            <span className="label-xs">{PART_LABEL[selected]}</span>
            <span className="para-xs t-secondary">{matById(p[slotFor(p, selected)]).label}</span>
            <button className="chip sm" onClick={() => setTool("material")}><Icon icon={PaintBoardIcon} size={12} />Material</button>
            <button className="chip sm" onClick={() => setTool("ai")}><Icon icon={MagicWand01Icon} size={12} />AI</button>
            <button className="chip sm" onClick={() => { setHidden([...hidden, selected]); setSelected(null); }}><Icon icon={ViewOffIcon} size={12} />Hide</button>
          </div>
        )}
        {hidden.length > 0 && tool !== "layers" && (
          <button className="glass chip sm" style={{ position: "absolute", left: 360, bottom: 140, zIndex: 6 }} onClick={() => setHidden([])}><Icon icon={ViewIcon} size={12} />Show {hidden.length} hidden part{hidden.length > 1 ? "s" : ""}</button>
        )}

        {/* compare chrome */}
        {tool === "compare" && (
          <div className="glass row g12 editor-chip">
            <span className="col"><span className="label-xs">Previous · {matById(prevVersion.frame).label} + {matById(prevVersion.fabric).label}</span><span className="para-xs t-secondary">Left · drag to orbit both</span></span>
            <button className="btn btn-primary btn-sm" onClick={() => { const cur = p; commit(prevVersion, null, "Restore previous version"); setPrevVersion(cur); flash("Restored the previous version"); setTool(null); }}>Restore</button>
            <button className="chip sm" onClick={() => setTool(null)}>Done</button>
          </div>
        )}

        {/* popovers */}
        {tool === "transform" && (
          <Popover title="Transform" sub="Drag the gizmo or type values" icon={Move01Icon} onClose={() => setTool(null)} style={{ left: 370, top: 64 }}>
            <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>
              {([["translate", "Move", ThreeDMoveIcon, "W"], ["rotate", "Rotate", ThreeDRotateIcon, "E"], ["scale", "Scale", ThreeDScaleIcon, "R"]] as const).map(([m, l, ic, k]) => (
                <button key={m} className={`grow ${tmode === m ? "active" : ""}`} style={{ height: 30, fontSize: 11, justifyContent: "center" }} onClick={() => setTmode(m)} title={`${l} (${k})`}><Icon icon={ic} size={14} />{l}</button>
              ))}
            </div>
            <span className="para-xs t-secondary">Position (cm)</span>
            <div className="row g6">{(["X", "Y", "Z"] as const).map((a, i) => <NumField key={a} label={a} value={xf.pos[i]} onChange={(v) => { const n = [...xf.pos] as Xform["pos"]; n[i] = v; commit(p, { ...xf, pos: n }, "Move"); }} />)}</div>
            <span className="para-xs t-secondary">Rotation (°)</span>
            <div className="row g6">{(["X", "Y", "Z"] as const).map((a, i) => <NumField key={a} label={a} value={xf.rot[i]} accent={a === "Y"} step={15} onChange={(v) => { const n = [...xf.rot] as Xform["rot"]; n[i] = v; commit(p, { ...xf, rot: n }, "Rotate"); }} />)}</div>
            <span className="para-xs t-secondary">Scale</span>
            <div className="row g6">{(["X", "Y", "Z"] as const).map((a, i) => <NumField key={a} label={a} value={xf.scale[i]} step={0.05} onChange={(v) => { const n = [...xf.scale] as Xform["scale"]; n[i] = Math.max(0.2, v); commit(p, { ...xf, scale: n }, "Scale"); }} />)}</div>
            <div className="row g8">
              <button className="btn btn-secondary btn-sm grow" onClick={() => commit(p, { ...xf, rot: [0, (xf.rot[1] + 90) % 360, 0] }, "Rotate 90°")}>Rotate 90°</button>
              <button className="btn btn-ghost btn-sm" onClick={() => commit(p, { pos: [0, 0, 0], rot: [0, 0, 0], scale: [1, 1, 1] }, "Reset transform")}>Reset</button>
            </div>
          </Popover>
        )}
        {tool === "measure" && (
          <Popover title="Measurements" sub="Real-world scale" icon={RulerIcon} onClose={() => setTool(null)} style={{ left: 370, top: 64 }}>
            <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{(["cm", "in", "mm"] as const).map((u) => <button key={u} className={`grow ${unit === u ? "active" : ""}`} style={{ justifyContent: "center", height: 30 }} onClick={() => setUnit(u)}>{u}</button>)}</div>
            {[["Overall W×D×H", `${conv(dims.w)}×${conv(dims.d)}×${conv(dims.h)}`], ...(p.kind === "lounge" || p.kind === "sofa" || p.kind === "diningchair" ? [["Seat height", conv(42 * p.sy * xf.scale[1])], ["Seat depth", conv(52 * p.sz * xf.scale[2])]] : []), ["Footprint", `${((dims.w * dims.d) / 10000).toFixed(2)} m²`]].map(([k, v]) => <div key={k as string} className="row between para-xs"><span className="t-body">{k}</span><span className="mono">{v}</span></div>)}
            <div className="row g6 para-xs" style={{ padding: "8px 10px", borderRadius: 8, background: "var(--surface-field)" }}>
              {dims.w <= 90 ? <><span style={{ color: "var(--success)" }}><Icon icon={Tick02Icon} size={14} /></span>Fits through a 90 cm doorway</> : <><span className="t-accent"><Icon icon={RulerIcon} size={14} /></span>Wider than a 90 cm door, tilt to move</>}
            </div>
          </Popover>
        )}
        {tool === "material" && (
          <Popover title="Material library" sub={`Applying to ${selected ? PART_LABEL[selected] : slotLabel[targetSlot]}`} icon={PaintBoardIcon} onClose={() => setTool(null)} style={{ right: 320, top: 64, width: 290 }}>
            <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{(["Wood", "Fabric", "Leather", "Metal", "Stone"] as const).map((w) => <button key={w} className={`grow ${matTab === w ? "active" : ""}`} style={{ height: 28, fontSize: 11, padding: "0 6px", justifyContent: "center" }} onClick={() => setMatTab(w)}>{w}</button>)}</div>
            <span className="input" style={{ height: 34, borderRadius: 10 }}><Icon icon={Search01Icon} size={14} /><input placeholder="Search materials" value={matQuery} onChange={(e) => setMatQuery(e.target.value)} style={{ fontSize: 12 }} /></span>
            <div className="grid-3" style={{ gap: 8 }}>{matsShown.map((m) => {
              const on = p[targetSlot] === m.id;
              return (
                <button key={m.id} className="col g4" style={{ textAlign: "left" }} onClick={() => { commit({ ...p, [targetSlot]: m.id }, null, `${slotLabel[targetSlot]}: ${m.label}`); }}>
                  <span style={{ height: 40, borderRadius: 8, background: m.swatch, outline: on ? "2px solid var(--border-selected)" : "none", outlineOffset: 1 }} />
                  <span className="para-xs t-body">{m.label}</span>
                </button>
              );
            })}</div>
            {!selected && <span className="para-xs t-secondary">Tip: click a part on the model to target it.</span>}
            <button className="btn btn-secondary btn-sm" onClick={() => runAI(`${matQuery || "a fresh"} finish`)}><Icon icon={SparklesIcon} size={14} />Generate a texture with AI</button>
          </Popover>
        )}
        {tool === "parts" && (
          <Popover title="Parts" sub={`${parts.length} parts · click to select`} icon={HierarchyIcon} onClose={() => setTool(null)} style={{ right: 320, top: 64, width: 270 }}>
            <div className="row wrap g6">{parts.map((pt) => <button key={pt} className={`chip sm ${selected === pt ? "active" : ""}`} onClick={() => onPick(selected === pt ? null : pt)}>{PART_LABEL[pt]}</button>)}</div>
            {hasLegs && <>
              <span className="label-xs" style={{ marginTop: 4 }}>Swap legs</span>
              {LEGS.map((l) => (
                <button key={l.id} onClick={() => setParam("legs", l.id, `Legs: ${l.n}`)} className="row g10" style={{ padding: 8, borderRadius: 10, background: p.legs === l.id ? "var(--surface-strong)" : "var(--surface-field)", border: p.legs === l.id ? "1px solid var(--border-subtle)" : "1px solid transparent", textAlign: "left" }}>
                  <span className="row center" style={{ width: 32, height: 32, borderRadius: 8, background: "var(--surface-thumb)" }}><svg width="20" height="22" viewBox="0 0 20 22" stroke="currentColor" fill="none" strokeWidth="1.5">{l.id === "swivel" ? <path d="M10 2v12M3 20l7-6 7 6" /> : l.id === "sled" ? <path d="M3 2v14h14V2M1 18h18" /> : l.id === "hairpin" ? <path d="M4 2l3 18M16 2l-3 18M7 20h6" /> : <path d={l.id === "straight" ? "M5 2v18M15 2v18" : "M5 2l1 18M15 2l-1 18"} />}</svg></span>
                  <span className="col grow"><span className="label-sm">{l.n}</span><span className="para-xs t-secondary">{l.d}</span></span>
                  {p.legs === l.id && <Icon icon={Tick02Icon} size={16} />}
                </button>
              ))}
            </>}
            <button className="btn btn-secondary btn-sm" onClick={() => setTool("ai")}><Icon icon={MagicWand01Icon} size={14} />Describe a custom change…</button>
          </Popover>
        )}
        {tool === "ai" && (
          <div className="popover col g10" style={{ position: "absolute", left: "50%", bottom: 150, transform: "translateX(-50%)", width: 380, padding: 14, zIndex: 20 }}>
            <div className="row between"><span className="row g6 label-sm"><span className="t-accent"><Icon icon={MagicWand01Icon} size={16} /></span>{selected ? `Reshape ${PART_LABEL[selected]}` : "Edit with AI"}</span><span className="tag" style={{ fontSize: 10 }}>−4 credits</span></div>
            <form className="row g8 quote" style={{ padding: "8px 8px 8px 12px" }} onSubmit={(e) => { e.preventDefault(); runAI(aiText, selected ? PART_LABEL[selected].toLowerCase() : undefined); setTool(null); }}>
              <textarea value={aiText} onChange={(e) => setAiText(e.target.value)} rows={2} className="para-sm grow" style={{ background: "none", border: 0, outline: "none", resize: "none", color: "var(--text-primary)" }} />
              <button className="logo" style={{ width: 32, height: 32 }} aria-label="Apply AI edit" disabled={busy}><Icon icon={ArrowRight01Icon} size={16} /></button>
            </form>
            <div className="row wrap g6">{["Thinner arms", "Softer cushions", "Taper the legs more", "High back", "Walnut frame", "Sage velvet", "Hairpin legs", "Make it wider"].map((q) => <button key={q} className="chip sm" onClick={() => setAiText(q)}>{q}</button>)}</div>
          </div>
        )}
        {tool === "lighting" && (
          <Popover title="Lighting & environment" sub="Live in the viewport" icon={Idea01Icon} onClose={() => setTool(null)} style={{ right: 320, top: 64, width: 270 }}>
            <div className="grid-2" style={{ gap: 8 }}>{ENVS.map((e) => <button key={e.n} onClick={() => setEnv(e.n)} className="col g4" style={{ textAlign: "left" }}><span style={{ height: 48, borderRadius: 10, background: e.c, outline: env === e.n ? "2px solid var(--border-selected)" : "none", outlineOffset: 1 }} /><span className="para-xs t-body">{e.n}</span></button>)}</div>
            <Slider label="Intensity" value={intensity} min={10} max={160} display={`${intensity}%`} onChange={setIntensity} />
            <Slider label="Color temperature" value={temp} min={0} max={100} display={`${kelvin} K`} onChange={setTemp} />
            <Slider label="Shadow softness" value={soft} min={0} max={100} display={(soft / 100).toFixed(1)} onChange={setSoft} />
            <label className="row between para-xs t-body">Floor contact shadow<input type="checkbox" className="toggle" checked={shadow} onChange={(e) => setShadow(e.target.checked)} /></label>
          </Popover>
        )}
        {tool === "layers" && (
          <Popover title="Layers" sub={`${name} · ${parts.length} parts`} icon={Layers01Icon} onClose={() => setTool(null)} style={{ left: 370, top: 64, width: 250 }}>
            <span className="label-xs">⌄ {name}</span>
            {parts.map((pt) => {
              const off = hidden.includes(pt);
              return (
                <div key={pt} className="row g8 para-xs" style={{ padding: "6px 8px", borderRadius: 8, background: selected === pt ? "var(--surface-strong)" : undefined, border: selected === pt ? "1px solid var(--border-subtle)" : "1px solid transparent", opacity: off ? 0.5 : 1 }}>
                  <Icon icon={CubeIcon} size={12} />
                  <button className="grow" style={{ textAlign: "left" }} onClick={() => onPick(selected === pt ? null : pt)}>{PART_LABEL[pt]} <span className="t-secondary">· {matById(p[slotFor(p, pt)]).label}</span></button>
                  <button onClick={() => setHidden(off ? hidden.filter((h) => h !== pt) : [...hidden, pt])} aria-label={off ? "Show" : "Hide"}><Icon icon={off ? ViewOffIcon : ViewIcon} size={12} /></button>
                </div>
              );
            })}
            <div className="row g6">
              <button className="chip sm" disabled={!selected} onClick={() => selected && setHidden(parts.filter((x) => x !== selected))}>Isolate</button>
              <button className="chip sm" onClick={() => setHidden([])}>Show all</button>
            </div>
            <span className="label-xs">⌄ Environment</span>
            {[["Key light", `${kelvin} K`], ["Fill light", mood], ["Camera", view === "ortho" ? "Orthographic" : "35 mm"]].map(([n, k]) => <span key={n} className="row g8 para-xs" style={{ padding: "6px 8px" }}><Icon icon={Sun03Icon} size={12} /><span className="grow">{n}</span><span className="t-secondary">{k}</span></span>)}
          </Popover>
        )}
        {tool === "add" && (
          <Popover title="Add or switch piece" sub="Loads a new parametric model" icon={Add01Icon} onClose={() => setTool(null)} style={{ left: "50%", bottom: 150, transform: "translateX(-50%)", width: 360 }}>
            <div className="grid-2" style={{ gap: 6 }}>{ADD.map((a) => (
              <button key={a.kind} className={`list-row para-xs ${p.kind === a.kind ? "active" : ""}`} onClick={() => { switchKind(a.kind); setTool(null); }}><Icon icon={a.icon} size={16} />{KIND_LABEL[a.kind]}</button>
            ))}</div>
          </Popover>
        )}
        {tool === "keys" && (
          <Popover title="Keyboard shortcuts" icon={KeyboardIcon} onClose={() => setTool(null)} style={{ left: "50%", top: 80, transform: "translateX(-50%)", width: 320 }}>
            {KEYS.map(([k, d]) => <div key={k} className="row between para-xs"><span className="t-body">{d}</span><span className="kbd">{k}</span></div>)}
          </Popover>
        )}

        {/* right panel */}
        <aside className="glass editor-right col g12">
          <div className="row between"><span className="col"><span className="label-md">Variations</span><span className="para-xs t-secondary">{genStats.n} results · {genStats.s} s · {genStats.c} credits</span></span><button className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} onClick={regenerate} disabled={busy} aria-label="Regenerate"><Icon icon={RefreshIcon} size={16} /></button></div>
          <div className="grid-2" style={{ gap: 8 }}>{variants.slice(0, 6).map((v, i) => (
            <button key={i} onClick={() => setVariant(i)} onDoubleClick={() => { commit(v, null, `Use V${i + 1}`); flash(`V${i + 1} applied`); }} style={{ position: "relative", height: 112, borderRadius: 16, overflow: "hidden", background: "var(--surface-thumb)", border: variant === i ? "2px solid var(--border-selected)" : "1px solid var(--border-tile)" }} aria-label={`Variation ${i + 1}`}>
              <Viewport3D models={[{ p: v, id: `v${i}-${JSON.stringify(v)}` }]} controls={false} grid={false} ring={false} frameloop="demand" dpr={1} fitPadding={1.05} mood={mood} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />
              <span className="label-xs" style={{ position: "absolute", left: 8, bottom: 6 }}>V{i + 1}</span>
              {variant === i && <span className="row center" style={{ position: "absolute", top: 6, right: 6, width: 18, height: 18, borderRadius: 9, background: "var(--accent-gradient)", color: "#1a0d04" }}><Icon icon={Tick02Icon} size={12} /></span>}
            </button>
          ))}</div>
          <div style={{ borderTop: "1px solid var(--border-subtle)" }} />
          <span className="para-xs t-secondary">Prompt</span>
          <p className="para-sm t-body">{describe(p)}</p>
          <div className="row wrap g6">{[`${dims.w} × ${dims.d} × ${dims.h} cm`, detail === "high" ? "118k tris" : "21k tris", "PBR 4K", `${matById(p.frame).label.split(" ").pop()} · ${matById(p.fabric).label.split(" ").pop()}`].map((x) => <span key={x} className="tag">{x}</span>)}</div>
          <label className="row between g8" style={{ padding: 12, borderRadius: 14, background: "var(--surface-field)" }}><span className="col"><span className="label-sm">Real-world proportions</span><span className="para-xs t-secondary">Ergonomic seat &amp; arm heights</span></span><input type="checkbox" className="toggle" checked={realWorld} onChange={(e) => { setRealWorld(e.target.checked); if (e.target.checked) commit({ ...p, sx: 1, sy: 1, sz: 1 }, null, "Real-world proportions"); }} /></label>
          <div className="row g8"><button className="btn btn-primary grow" onClick={() => { commit(variants[variant], null, `Use V${variant + 1}`); flash(`V${variant + 1} applied to the scene`); }}>Use V{variant + 1}</button><button className="icon-btn" style={{ border: "1px solid var(--border-subtle)" }} onClick={() => doExport("glb")} aria-label="Download GLB" title="Download GLB"><Icon icon={Download04Icon} size={16} /></button></div>
        </aside>

        {/* bottom toolbar */}
        <div className="editor-bottom col g8">
          <div className="glass row g4" style={{ padding: 5, borderRadius: 999, alignSelf: "center" }}>
            {toolbar.map((b) => (
              <button key={b.k} title={b.label} aria-label={b.label} className={`rail-item ${tool === b.k || (b.k === "select" && tool === null) || (b.k === "dup" && dup) ? "active" : ""}`} style={{ width: 38, height: 38 }}
                onClick={() => {
                  if (b.k === "dup") { setDup(!dup); return flash(dup ? "Removed the copy" : `Duplicated ${name}`); }
                  if (b.k === "del") { if (!selected) return flash("Click a part on the model first"); setHidden([...hidden, selected]); flash(`Hid ${PART_LABEL[selected]}`); setSelected(null); return; }
                  if (b.k === "select") { setTool(null); return; }
                  t(b.k as Tool);
                }}><Icon icon={b.icon} size={18} /></button>
            ))}
            <span className="row g4 para-xs" style={{ padding: "0 10px", height: 38, borderRadius: 999, background: "var(--surface-field)" }}>
              <button onClick={() => setZoom(Math.max(40, zoom - 10))} aria-label="Zoom out">−</button><span className="label-xs" style={{ width: 36, textAlign: "center" }}>{zoom}%</span><button onClick={() => setZoom(Math.min(250, zoom + 10))} aria-label="Zoom in">+</button>
            </span>
            <button className="rail-item" style={{ width: 38, height: 38, opacity: hist.past.length ? 1 : 0.4 }} onClick={undo} aria-label="Undo" title={hist.past.length ? `Undo ${hist.past[hist.past.length - 1].label} (⌘Z)` : "Undo"}><Icon icon={Undo02Icon} size={18} /></button>
            <button className={`rail-item ${tool === "compare" ? "active" : ""}`} style={{ width: 38, height: 38 }} onClick={() => t("compare")} aria-label="Compare versions" title="Compare versions"><Icon icon={ArrowDataTransferHorizontalIcon} size={18} /></button>
            <button className="rail-item" style={{ width: 38, height: 38, opacity: hist.future.length ? 1 : 0.4 }} onClick={redo} aria-label="Redo" title="Redo (⇧⌘Z)"><Icon icon={Redo02Icon} size={18} /></button>
          </div>
          <form className="glass row g10" style={{ padding: "6px 6px 6px 16px", borderRadius: 999 }} onSubmit={(e) => { e.preventDefault(); if (prompt.trim()) { runAI(prompt); setPrompt(""); } }}>
            <span className="t-secondary"><Icon icon={SparklesIcon} size={18} /></span>
            <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Describe a change… “taper the legs more”" className="grow para-sm" style={{ background: "none", border: 0, outline: "none" }} />
            <span className="kbd">⌘K</span>
            <Link href="/generate/image" className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Use an image"><Icon icon={ImageAdd01Icon} size={16} /></Link>
            <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? <span className="spinner" style={{ width: 16, height: 16 }} /> : <Icon icon={SparklesIcon} size={16} />}{busy ? "Working…" : "Generate"}</button>
          </form>
        </div>
        {busy && <div className="glass row g8 editor-chip" style={{ top: 64 }}><span className="spinner" style={{ width: 14, height: 14 }} /><span className="label-xs">Form Pro 2 is reshaping your model…</span></div>}
        {toast && <div className="toast popover row g8 para-sm"><span style={{ color: "var(--success)" }}><Icon icon={CheckmarkCircle02Icon} size={16} /></span>{toast}</div>}
      </div>
    </AppShell>
  );
}
