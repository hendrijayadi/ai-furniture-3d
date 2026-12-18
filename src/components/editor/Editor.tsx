"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import {
  ArrowLeft01Icon, ArrowUpDownIcon, SparklesIcon, PaintBrush02Icon, AiBrain01Icon, ArrowDown01Icon, Chair01Icon, Sofa01Icon, Lamp02Icon,
  Layers01Icon, CubeIcon, ShapesIcon, PaintBoardIcon, Sun03Icon, Idea01Icon, Settings02Icon, Share08Icon, Download04Icon, MoreHorizontalIcon,
  RefreshIcon, Tick02Icon, GridIcon, Globe02Icon, HierarchyIcon, Add01Icon, Copy01Icon, Delete02Icon, Cursor01Icon, MagicWand01Icon,
  Undo02Icon, Redo02Icon, ImageAdd01Icon, Cancel01Icon, Search01Icon, Move01Icon, RulerIcon, ArrowRight01Icon, ArrowDataTransferHorizontalIcon,
  MinusSignIcon, CheckmarkCircle02Icon, ViewIcon, LockIcon,
} from "@hugeicons/core-free-icons";
import { Icon } from "../Icon";
import { AppShell } from "../AppShell";

type Tool = "select" | "transform" | "measure" | "material" | "parts" | "ai" | "lighting" | "layers" | "compare" | null;

const woods = [
  { n: "Natural oak", c: "linear-gradient(135deg,#d9b07c,#b98a55 60%,#cfa06a)", f: "" },
  { n: "Smoked oak", c: "linear-gradient(135deg,#8a6a4e,#5d4532)", f: "sepia(.3) brightness(.8)" },
  { n: "Walnut", c: "linear-gradient(135deg,#6a452b,#3e2615)", f: "sepia(.5) brightness(.62) saturate(1.3)" },
  { n: "Teak", c: "linear-gradient(135deg,#b07a47,#80522b)", f: "sepia(.35) saturate(1.3) brightness(.9)" },
  { n: "Ash", c: "linear-gradient(135deg,#e8dcc6,#c9b89a)", f: "brightness(1.08) saturate(.7)" },
  { n: "Black ash", c: "linear-gradient(135deg,#3a3633,#1b1918)", f: "grayscale(.6) brightness(.45)" },
  { n: "Birch ply", c: "linear-gradient(135deg,#e6cfa6,#cdb28a)", f: "brightness(1.05)" },
  { n: "Rattan", c: "repeating-linear-gradient(45deg,#c9a36b 0 4px,#b38b55 4px 8px)", f: "" },
  { n: "Lacquer", c: "linear-gradient(135deg,#f2eee8,#d8d2c8)", f: "brightness(1.15) saturate(.5)" },
];
const legs = [
  { n: "Tapered oak", d: "Current" }, { n: "Straight", d: "Classic" }, { n: "Hairpin metal", d: "Steel · black" },
  { n: "Sled base", d: "Steel · brushed" }, { n: "Swivel base", d: "4-star" },
];
const envs = [
  { n: "Studio", c: "radial-gradient(circle at 50% 40%,#5a4434,#1c1410)" },
  { n: "Daylight", c: "radial-gradient(circle at 50% 30%,#f4f8ff,#9fb3c8)" },
  { n: "Warm evening", c: "radial-gradient(circle at 50% 50%,#f0a06a,#5c2d14)" },
  { n: "Gallery", c: "radial-gradient(circle at 50% 50%,#ffffff,#8a8a8a)" },
];
const layers = [
  { n: "Frame · Oak", t: "mesh" }, { n: "Seat cushion", t: "mesh" }, { n: "Back cushion", t: "mesh" }, { n: "Armrest L", t: "mesh" },
  { n: "Armrest R", t: "mesh" }, { n: "Legs ×4", t: "mesh" },
];

function Popover({ title, sub, icon, onClose, children, style }: { title: string; sub?: string; icon: never; onClose: () => void; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className="popover col g12" style={{ position: "absolute", width: 260, padding: 14, zIndex: 20, animation: "pop .18s ease", ...style }}>
      <div className="row g10">
        <span className="row center" style={{ width: 28, height: 28, borderRadius: "50%", border: "1px solid var(--border-subtle)" }}><Icon icon={icon} size={14} /></span>
        <span className="col grow"><span className="label-sm">{title}</span>{sub && <span className="para-xs t-secondary">{sub}</span>}</span>
        <button onClick={onClose} className="t-secondary" aria-label="Close"><Icon icon={Cancel01Icon} size={14} /></button>
      </div>
      {children}
    </div>
  );
}

function NumField({ label, value, onChange, accent }: { label: string; value: number; onChange: (v: number) => void; accent?: boolean }) {
  return (
    <label className="row g4 para-xs" style={{ flex: 1, height: 30, padding: "0 8px", borderRadius: 8, background: "var(--surface-field)", border: accent ? "1px solid var(--text-body)" : "1px solid transparent" }}>
      <span className="t-secondary">{label}</span>
      <input type="number" step="0.1" value={value} onChange={(e) => onChange(+e.target.value)} className="mono" style={{ width: "100%", background: "none", border: 0, outline: "none", fontSize: 11 }} />
    </label>
  );
}

export function Editor() {
  const sp = useSearchParams();
  const [tool, setTool] = useState<Tool>((sp.get("panel") as Tool) ?? null);
  const [mode, setMode] = useState<"ai" | "manual">("ai");
  const [view, setView] = useState<"ortho" | "persp">("persp");
  const [cat, setCat] = useState("Seating");
  const [vars, setVars] = useState(4);
  const [detail, setDetail] = useState<"standard" | "high">("high");
  const [mood, setMood] = useState("Studio");
  const [creativity, setCreativity] = useState(38);
  const [variant, setVariant] = useState(0);
  const [wood, setWood] = useState(0);
  const [pendingWood, setPendingWood] = useState(0);
  const [woodTab, setWoodTab] = useState("Wood");
  const [leg, setLeg] = useState(0);
  const [unit, setUnit] = useState<"cm" | "in" | "mm">("cm");
  const [rot, setRot] = useState({ x: 0, y: 0, z: 34 });
  const [pos, setPos] = useState({ x: 0, y: 0, z: 0 });
  const [scale, setScale] = useState({ x: 1, y: 1, z: 1 });
  const [env, setEnv] = useState("Studio");
  const [intensity, setIntensity] = useState(80);
  const [temp, setTemp] = useState(45);
  const [soft, setSoft] = useState(60);
  const [split, setSplit] = useState(50);
  const [zoom, setZoom] = useState(100);
  const [aiText, setAiText] = useState("Make the armrests thinner and gently curved at the front");
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");
  const [realWorld, setRealWorld] = useState(true);
  const [history, setHistory] = useState<number[]>([]);
  const [ctx, setCtx] = useState<number | null>(3);
  const stageRef = useRef<HTMLDivElement>(null);

  const t = (x: Tool) => setTool(tool === x ? null : x);
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const run = (msg: string) => { setBusy(true); setTimeout(() => { setBusy(false); flash(msg); }, 1600); };
  const conv = (cm: number) => (unit === "cm" ? cm : unit === "mm" ? cm * 10 : +(cm / 2.54).toFixed(1));
  const woodFilter = woods[tool === "material" ? pendingWood : wood].f;
  const tempFilter = tool === "lighting" ? `brightness(${0.6 + intensity / 200}) sepia(${(100 - temp) / 300})` : "";
  const chairImg = "/products/linen-lounge-chair.webp";

  const toolbar: { k: Tool | "add" | "dup" | "del" | "nodes"; icon: never; label: string }[] = [
    { k: "add", icon: Add01Icon as never, label: "Add object" }, { k: "dup", icon: Copy01Icon as never, label: "Duplicate" },
    { k: "material", icon: PaintBoardIcon as never, label: "Materials" }, { k: "parts", icon: HierarchyIcon as never, label: "Parts" },
    { k: "lighting", icon: Sun03Icon as never, label: "Lighting" }, { k: "del", icon: Delete02Icon as never, label: "Delete" },
    { k: "select", icon: Cursor01Icon as never, label: "Select" }, { k: "ai", icon: MagicWand01Icon as never, label: "AI edit" },
  ];

  return (
    <AppShell hideTopbar>
      <div className="editor">
        {/* top bar */}
        <div className="editor-top">
          <div className="glass row g10" style={{ width: 290, padding: "6px 10px 6px 6px", borderRadius: 999 }}>
            <Link href="/projects" className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Back"><Icon icon={ArrowLeft01Icon} size={16} /></Link>
            <span className="col grow"><span className="label-sm">Oslo Lounge Chair</span><span className="para-xs t-secondary">Project · Furniture</span></span>
            <Link href="/projects" className="t-secondary" aria-label="Switch project"><Icon icon={ArrowUpDownIcon} size={16} /></Link>
          </div>
          <div className="segmented glass">
            <button className={view === "ortho" ? "active" : ""} onClick={() => setView("ortho")}>Orthographic</button>
            <button className={view === "persp" ? "active" : ""} onClick={() => setView("persp")}>Perspective</button>
          </div>
          <div className="glass row g6" style={{ padding: 5, borderRadius: 999 }}>
            <Link href="/share" className="btn btn-secondary" style={{ height: 36 }}><Icon icon={Share08Icon} size={16} />Share</Link>
            <Link href="/export" className="btn btn-inverse" style={{ height: 36 }}><Icon icon={Download04Icon} size={16} />Export</Link>
            <Link href="/share/versions" className="icon-btn sm" aria-label="More"><Icon icon={MoreHorizontalIcon} size={18} /></Link>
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
              <div className="row g6">{[["Seating", Chair01Icon], ["Sofa", Sofa01Icon], ["Lighting", Lamp02Icon]].map(([c, ic]) => <button key={c as string} className={`chip sm ${cat === c ? "active" : ""}`} onClick={() => setCat(c as string)}><Icon icon={ic as never} size={14} />{c as string}</button>)}</div>
            </div>
            <div className="row between para-sm t-body"><span className="row g6"><Icon icon={Layers01Icon} size={16} />Total variations</span>
              <span className="row g8"><button onClick={() => setVars(Math.max(1, vars - 1))} aria-label="Fewer"><Icon icon={MinusSignIcon} size={14} /></button><span className="label-sm">{vars}</span><button onClick={() => setVars(Math.min(8, vars + 1))} aria-label="More"><Icon icon={Add01Icon} size={14} /></button></span></div>
            <div className="col g8"><span className="row g6 para-sm t-body"><Icon icon={CubeIcon} size={16} />Mesh detail</span>
              <div className="grid-2" style={{ gap: 8 }}>
                {([["standard", "Standard", "~20k tris", CubeIcon], ["high", "High detail", "~120k tris", ShapesIcon]] as const).map(([k, l, s, ic]) => (
                  <button key={k} onClick={() => setDetail(k)} className="col center g6" style={{ padding: "16px 8px", borderRadius: 14, background: detail === k ? "#f59a5514" : "var(--surface-field)", border: detail === k ? "1px solid var(--accent-400)" : "1px solid var(--border-tile)", color: detail === k ? "var(--text-accent)" : undefined }}>
                    <Icon icon={ic} size={28} strokeWidth={1.3} /><span className="label-sm">{l}</span><span className="para-xs t-secondary">{s}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="col g8"><span className="row g6 para-sm t-body"><Icon icon={PaintBoardIcon} size={16} />Style</span>
              <label className="input" style={{ height: 40, borderRadius: 12 }}><select defaultValue="Scandinavian"><option>Scandinavian</option><option>Japandi</option><option>Mid-century</option><option>Soft modern</option></select><Icon icon={ArrowDown01Icon} size={16} /></label>
            </div>
            <div className="col g8"><span className="row g6 para-sm t-body"><Icon icon={Idea01Icon} size={16} />Lighting mood</span>
              <div className="grid-3" style={{ gap: 8 }}>{[["Studio", Sun03Icon], ["Soft", Idea01Icon], ["Natural", Lamp02Icon]].map(([m, ic]) => (
                <button key={m as string} onClick={() => setMood(m as string)} className="col center g6 para-xs" style={{ padding: "12px 4px", borderRadius: 12, background: mood === m ? "#f59a5514" : "var(--surface-field)", border: mood === m ? "1px solid var(--accent-400)" : "1px solid var(--border-tile)", color: mood === m ? "var(--text-accent)" : "var(--text-body)" }}><Icon icon={ic as never} size={18} />{m as string}</button>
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
          </> : <>
            <span className="label-sm">Selected · Frame</span>
            <span className="para-xs t-secondary">Position</span>
            <div className="row g6"><NumField label="X" value={pos.x} onChange={(x) => setPos({ ...pos, x })} /><NumField label="Y" value={pos.y} onChange={(y) => setPos({ ...pos, y })} /><NumField label="Z" value={pos.z} onChange={(z) => setPos({ ...pos, z })} /></div>
            <span className="para-xs t-secondary">Rotation</span>
            <div className="row g6"><NumField label="X" value={rot.x} onChange={(x) => setRot({ ...rot, x })} /><NumField label="Y" value={rot.y} onChange={(y) => setRot({ ...rot, y })} /><NumField label="Z" value={rot.z} onChange={(z) => setRot({ ...rot, z })} /></div>
            <span className="para-xs t-secondary">Material</span>
            <div className="row wrap g8">{woods.slice(0, 6).map((w, i) => <button key={w.n} className={`swatch ${wood === i ? "active" : ""}`} style={{ background: w.c }} onClick={() => { setWood(i); setPendingWood(i); }} aria-label={w.n} title={w.n} />)}</div>
            <span className="para-xs t-secondary">Legs</span>
            <label className="input" style={{ height: 40, borderRadius: 12 }}><select value={leg} onChange={(e) => setLeg(+e.target.value)}>{legs.map((l, i) => <option key={l.n} value={i}>{l.n}</option>)}</select></label>
            <Link href="/editor?panel=layers" onClick={() => setTool("layers")} className="btn btn-secondary">Open layers <Icon icon={Layers01Icon} size={16} /></Link>
          </>}
        </aside>

        {/* mini tools */}
        <div className="glass col g6 editor-mini">
          <button className={`rail-item ${tool === "measure" ? "active" : ""}`} onClick={() => t("measure")} aria-label="Measurements"><Icon icon={GridIcon} size={18} /></button>
          <button className={`rail-item ${tool === "transform" || tool === null || tool === "select" ? "active" : ""}`} onClick={() => t("transform")} aria-label="Transform"><Icon icon={Globe02Icon} size={18} /></button>
          <button className={`rail-item ${tool === "layers" ? "active" : ""}`} onClick={() => t("layers")} aria-label="Layers"><Icon icon={HierarchyIcon} size={18} /></button>
        </div>

        {/* stage */}
        <div className="editor-stage" ref={stageRef} style={{ transform: `scale(${zoom / 100})` }}>
          <div className="stage" style={{ width: "min(520px, 46vw)" }}>
            <img className="ring" src="/figma/floor-ring.svg" alt="" />
            <img className="arc" src="/figma/rotation-arc.svg" alt="" />
            {tool === "compare" ? (
              <div className="model" style={{ mixBlendMode: "normal" }}>
                <img src="/products/green-lounge-chair.webp" alt="Version 3, walnut and olive" />
                <img src={chairImg} alt="Version 5, oak and boucle" style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - split}% 0 0)` }} />
              </div>
            ) : (
              <div className="model" style={{ filter: `${woodFilter} ${tempFilter} ${busy ? "blur(3px) brightness(.7)" : ""}`.trim() || undefined, transform: view === "ortho" ? "scale(.92)" : `rotate(${(rot.z - 34) / 6}deg)`, transition: "filter .3s, transform .3s" }}>
                <img src={chairImg} alt="Oslo lounge chair" style={{ filter: variant ? `hue-rotate(${variant * 8}deg) brightness(${1 - variant * 0.04})` : undefined }} />
              </div>
            )}
            {/* overlays */}
            {tool === "transform" && (
              <svg viewBox="0 0 400 400" style={{ position: "absolute", left: "18%", top: "10%", width: "64%", pointerEvents: "none" }}>
                <ellipse cx="200" cy="210" rx="150" ry="60" fill="none" stroke="#f07a55" strokeWidth="2" opacity=".8" />
                <ellipse cx="200" cy="210" rx="60" ry="150" fill="none" stroke="#7be38f" strokeWidth="2" opacity=".7" />
                <ellipse cx="200" cy="210" rx="150" ry="150" fill="none" stroke="#ffd9b8" strokeWidth="2" opacity=".6" transform={`rotate(${rot.z} 200 210)`} strokeDasharray="300 640" />
                <circle cx="200" cy="210" r="6" fill="#fff" />
              </svg>
            )}
            {tool === "transform" && <span className="tag mono" style={{ position: "absolute", right: "12%", top: "16%", background: "var(--accent-gradient)", color: "#0e1012", fontSize: 10 }}>Z {rot.z}° → 34°</span>}
            {tool === "measure" && <>
              <div style={{ position: "absolute", left: "22%", right: "22%", bottom: "7%", borderTop: "1px solid var(--text-secondary)" }} />
              <span className="tag mono" style={{ position: "absolute", left: "50%", bottom: "4%", transform: "translateX(-50%)", fontSize: 10 }}>W {conv(72)} {unit}</span>
              <div style={{ position: "absolute", left: "10%", top: "22%", bottom: "28%", borderLeft: "1px solid var(--text-secondary)" }} />
              <span className="tag mono" style={{ position: "absolute", left: "2%", top: "44%", fontSize: 10 }}>H {conv(80)} {unit}</span>
              <span className="tag mono" style={{ position: "absolute", right: "4%", top: "36%", background: "var(--accent-gradient)", color: "#0e1012", fontSize: 10 }}>Arm {conv(68)}</span>
              <span className="tag mono" style={{ position: "absolute", right: "4%", top: "47%", background: "var(--accent-gradient)", color: "#0e1012", fontSize: 10 }}>Seat {conv(42)}</span>
            </>}
            {tool === "material" && <span className="tag mono" style={{ position: "absolute", left: "26%", top: "52%", background: "var(--accent-gradient)", color: "#0e1012", fontSize: 10 }}>Frame · {woods[pendingWood].n}</span>}
            {tool === "parts" && <><div style={{ position: "absolute", left: "24%", right: "26%", top: "62%", height: "16%", border: "1.5px dashed var(--accent-400)", borderRadius: 12 }} /><span className="tag mono" style={{ position: "absolute", left: "24%", top: "58%", background: "var(--accent-gradient)", color: "#0e1012", fontSize: 10 }}>Legs ×4 · Ø 3.2 cm</span></>}
            {tool === "ai" && <><div style={{ position: "absolute", left: "26%", right: "16%", top: "40%", height: "14%", border: "1.5px dashed var(--accent-400)", borderRadius: 14 }} /><span className="tag mono" style={{ position: "absolute", left: "26%", top: "36%", background: "var(--accent-gradient)", color: "#0e1012", fontSize: 10 }}>Armrest L + R · 2 parts</span></>}
            {tool === "lighting" && <span className="row g8" style={{ position: "absolute", left: "2%", top: "4%" }}><span className="logo" style={{ width: 36, height: 36 }}><Icon icon={Sun03Icon} size={18} /></span><span className="tag mono" style={{ fontSize: 10 }}>Key light · {Math.round(2700 + temp * 40)} K</span></span>}
          </div>
        </div>

        {/* compare chrome */}
        {tool === "compare" && <>
          <div style={{ position: "absolute", left: `calc(370px + (100% - 680px) * ${split / 100})`, top: 60, bottom: 130, width: 1, background: "var(--text-body)", zIndex: 4 }} />
          <input type="range" min={10} max={90} value={split} onChange={(e) => setSplit(+e.target.value)} aria-label="Compare split" className="range" style={{ position: "absolute", left: 370, right: 310, top: "50%", zIndex: 6, background: "transparent" }} />
          <div className="glass row g8" style={{ position: "absolute", left: 380, top: 64, padding: "6px 10px", borderRadius: 12, zIndex: 6 }}><span className="col"><span className="label-xs">v5 · Oak + Bouclé</span><span className="para-xs t-secondary">Today 14:20 · 72×78×80</span></span><span className="tag accent">Current</span></div>
          <div className="col g8" style={{ position: "absolute", right: 320, top: 64, zIndex: 6, alignItems: "flex-start" }}>
            <div className="glass col" style={{ padding: "6px 10px", borderRadius: 12 }}><span className="label-xs">v3 · Walnut + Olive</span><span className="para-xs t-secondary">Yesterday · 74×80×82</span></div>
            <button className="btn btn-primary btn-sm" onClick={() => { flash("Restored v3 as a new version"); setTool(null); }}>Restore v3</button>
          </div>
        </>}

        {/* popovers */}
        {tool === "transform" && (
          <Popover title="Transform" sub="Whole object" icon={Move01Icon as never} onClose={() => setTool(null)} style={{ left: 370, top: 64 }}>
            <span className="para-xs t-secondary">Position</span>
            <div className="row g6"><NumField label="X" value={pos.x} onChange={(x) => setPos({ ...pos, x })} /><NumField label="Y" value={pos.y} onChange={(y) => setPos({ ...pos, y })} /><NumField label="Z" value={pos.z} onChange={(z) => setPos({ ...pos, z })} /></div>
            <span className="para-xs t-secondary">Rotation</span>
            <div className="row g6"><NumField label="X" value={rot.x} onChange={(x) => setRot({ ...rot, x })} /><NumField label="Y" value={rot.y} onChange={(y) => setRot({ ...rot, y })} /><NumField label="Z" value={rot.z} onChange={(z) => setRot({ ...rot, z })} accent /></div>
            <span className="para-xs t-secondary">Scale</span>
            <div className="row g6"><NumField label="X" value={scale.x} onChange={(x) => setScale({ ...scale, x })} /><NumField label="Y" value={scale.y} onChange={(y) => setScale({ ...scale, y })} /><NumField label="Z" value={scale.z} onChange={(z) => setScale({ ...scale, z })} /></div>
            <div className="row between para-xs" style={{ padding: "8px 10px", borderRadius: 8, background: "var(--surface-field)" }}><span className="t-body">Snap rotation</span><span>15°</span></div>
          </Popover>
        )}
        {tool === "measure" && (
          <Popover title="Measurements" sub="Real-world scale · centimetres" icon={RulerIcon as never} onClose={() => setTool(null)} style={{ left: 370, top: 64 }}>
            <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{(["cm", "in", "mm"] as const).map((u) => <button key={u} className={`grow ${unit === u ? "active" : ""}`} style={{ justifyContent: "center", height: 30 }} onClick={() => setUnit(u)}>{u}</button>)}</div>
            {[["Overall W×D×H", `${conv(72)}×${conv(78)}×${conv(80)}`], ["Seat height", conv(42)], ["Seat depth", conv(52)], ["Arm height", conv(68)], ["Seat width", conv(56)]].map(([k, v]) => <div key={k as string} className="row between para-xs"><span className="t-body">{k}</span><span className="mono">{v}</span></div>)}
            <div className="row g6 para-xs" style={{ padding: "8px 10px", borderRadius: 8, background: "var(--surface-field)" }}><span className="t-success"><Icon icon={Tick02Icon} size={14} /></span>Fits a 90 cm walkway</div>
          </Popover>
        )}
        {tool === "material" && (
          <Popover title="Material library" sub="Applying to Frame · Oak" icon={PaintBoardIcon as never} onClose={() => setTool(null)} style={{ right: 320, top: 64, width: 280 }}>
            <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{["Wood", "Fabric", "Leather", "Metal"].map((w) => <button key={w} className={`grow ${woodTab === w ? "active" : ""}`} style={{ height: 28, fontSize: 11, padding: "0 8px", justifyContent: "center" }} onClick={() => setWoodTab(w)}>{w}</button>)}</div>
            <span className="input" style={{ height: 34, borderRadius: 10 }}><Icon icon={Search01Icon} size={14} /><input placeholder="Search materials" style={{ fontSize: 12 }} /></span>
            <div className="grid-3" style={{ gap: 8 }}>{woods.map((w, i) => (
              <button key={w.n} className="col g4" style={{ textAlign: "left" }} onClick={() => setPendingWood(i)}>
                <span style={{ height: 40, borderRadius: 8, background: w.c, outline: pendingWood === i ? "2px solid var(--border-selected)" : "none", outlineOffset: 1 }} />
                <span className="para-xs t-body">{w.n}</span>
              </button>
            ))}</div>
            <div className="row g8"><button className="btn btn-secondary btn-sm grow" onClick={() => run("Generated a new texture from your prompt")}><Icon icon={SparklesIcon} size={14} />Generate texture</button><button className="btn btn-primary btn-sm" onClick={() => { setWood(pendingWood); setHistory([...history, wood]); flash(`Frame is now ${woods[pendingWood].n}`); }}>Apply</button></div>
          </Popover>
        )}
        {tool === "parts" && (
          <Popover title="Swap legs" sub="4 legs · keeps seat height 42 cm" icon={HierarchyIcon as never} onClose={() => setTool(null)} style={{ right: 320, top: 64, width: 270 }}>
            {legs.map((l, i) => (
              <button key={l.n} onClick={() => { setLeg(i); flash(`Legs swapped to ${l.n}`); }} className="row g10" style={{ padding: 8, borderRadius: 10, background: leg === i ? "var(--surface-strong)" : "var(--surface-field)", border: leg === i ? "1px solid var(--border-subtle)" : "1px solid transparent", textAlign: "left" }}>
                <span className="row center" style={{ width: 36, height: 36, borderRadius: 8, background: "var(--surface-thumb)" }}><svg width="20" height="22" viewBox="0 0 20 22" stroke="currentColor" fill="none" strokeWidth="1.5">{i === 4 ? <path d="M10 2v12M3 20l7-6 7 6" /> : i === 3 ? <path d="M3 2v14h14V2M1 18h18" /> : i === 2 ? <path d="M4 2l3 18M16 2l-3 18M7 20h6" /> : <path d={i === 1 ? "M5 2v18M15 2v18" : "M5 2l1 18M15 2l-1 18"} />}</svg></span>
                <span className="col grow"><span className="label-sm">{l.n}</span><span className="para-xs t-secondary">{l.d}</span></span>
                {leg === i && <Icon icon={Tick02Icon} size={16} />}
              </button>
            ))}
            <button className="btn btn-secondary btn-sm" onClick={() => setTool("ai")}><Icon icon={MagicWand01Icon} size={14} />Describe a custom leg…</button>
          </Popover>
        )}
        {tool === "ai" && (
          <div className="popover col g10" style={{ position: "absolute", left: "50%", bottom: 150, transform: "translateX(-40%)", width: 360, padding: 14, zIndex: 20 }}>
            <div className="row between"><span className="row g6 label-sm"><span className="t-accent"><Icon icon={MagicWand01Icon} size={16} /></span>Reshape selection</span><span className="tag" style={{ fontSize: 10 }}>−4 credits</span></div>
            <div className="row g8 quote" style={{ padding: "8px 8px 8px 12px" }}>
              <textarea value={aiText} onChange={(e) => setAiText(e.target.value)} rows={2} className="para-sm grow" style={{ background: "none", border: 0, outline: "none", resize: "none", color: "var(--text-primary)" }} />
              <button className="logo" style={{ width: 32, height: 32 }} onClick={() => run("Armrests reshaped · saved as version 6")} aria-label="Apply AI edit"><Icon icon={ArrowRight01Icon} size={16} /></button>
            </div>
            <div className="row wrap g6">{["Thinner", "Rounded edges", "Add padding", "Match right side"].map((q) => <button key={q} className="chip sm" onClick={() => setAiText(`${aiText.replace(/\.$/, "")}, ${q.toLowerCase()}`)}>{q}</button>)}</div>
          </div>
        )}
        {tool === "lighting" && (
          <Popover title="Lighting & environment" sub="For previews & renders" icon={Idea01Icon as never} onClose={() => setTool(null)} style={{ right: 320, top: 64, width: 270 }}>
            <div className="grid-2" style={{ gap: 8 }}>{envs.map((e) => <button key={e.n} onClick={() => setEnv(e.n)} className="col g4" style={{ textAlign: "left" }}><span style={{ height: 52, borderRadius: 10, background: e.c, outline: env === e.n ? "2px solid var(--border-selected)" : "none", outlineOffset: 1 }} /><span className="para-xs t-body">{e.n}</span></button>)}</div>
            {[["Intensity", intensity, setIntensity, `${intensity}%`], ["Color temperature", temp, setTemp, `${Math.round(2700 + temp * 40)} K`], ["Shadow softness", soft, setSoft, (soft / 100).toFixed(1)]].map(([l, v, s, d]) => (
              <div key={l as string} className="col g6"><div className="row between para-xs"><span className="t-body">{l as string}</span><span className="mono">{d as string}</span></div><input type="range" className="range" min={0} max={100} value={v as number} onChange={(e) => (s as (n: number) => void)(+e.target.value)} /></div>
            ))}
            <label className="row between para-xs t-body">Floor contact shadow<input type="checkbox" className="toggle" defaultChecked /></label>
          </Popover>
        )}
        {tool === "layers" && (
          <>
            <Popover title="Layers" sub="Scene · 9 objects" icon={Layers01Icon as never} onClose={() => setTool(null)} style={{ left: 370, top: 64, width: 240 }}>
              <span className="input" style={{ height: 32, borderRadius: 10 }}><Icon icon={Search01Icon} size={14} /><input placeholder="Search layers" style={{ fontSize: 12 }} /></span>
              <span className="label-xs">⌄ Oslo Lounge Chair</span>
              {layers.map((l, i) => (
                <button key={l.n} onClick={() => setCtx(ctx === i ? null : i)} className="row g8 para-xs" style={{ padding: "6px 8px", borderRadius: 8, background: ctx === i ? "var(--surface-strong)" : undefined, border: ctx === i ? "1px solid var(--border-subtle)" : "1px solid transparent" }}>
                  <Icon icon={CubeIcon} size={12} /><span className="grow" style={{ textAlign: "left" }}>{l.n}</span><span className="t-secondary">{l.t}</span><Icon icon={ViewIcon} size={12} />
                </button>
              ))}
              <span className="label-xs">⌄ Environment</span>
              {[["Key light", "light"], ["Fill light", "light"], ["Camera", "35 mm"]].map(([n, k]) => <span key={n} className="row g8 para-xs" style={{ padding: "6px 8px" }}><Icon icon={Sun03Icon} size={12} /><span className="grow">{n}</span><span className="t-secondary">{k}</span></span>)}
            </Popover>
            {ctx !== null && (
              <div className="popover col" style={{ position: "absolute", left: 620, top: 170, width: 210, padding: 6, zIndex: 21 }}>
                {[["Rename", "⌘R"], ["Duplicate", "⌘D"], ["Mirror to right side", ""], ["Group selection", "⌘G"], ["Hide", "H"], ["Lock", "L"]].map(([l, k]) => (
                  <button key={l} className="list-row para-xs" style={{ padding: "8px 10px" }} onClick={() => { flash(`${l} · ${layers[ctx].n}`); setCtx(null); }}><span className="grow" style={{ textAlign: "left" }}>{l}</span>{k && <span className="kbd" style={{ fontSize: 10 }}>{k}</span>}</button>
                ))}
                <button className="list-row para-xs t-accent" style={{ padding: "8px 10px" }} onClick={() => { setTool("ai"); setCtx(null); }}><Icon icon={SparklesIcon} size={12} />Ask AI about this part</button>
                <button className="list-row para-xs t-danger" style={{ padding: "8px 10px" }} onClick={() => { flash(`Deleted ${layers[ctx].n}`); setCtx(null); }}><span className="grow" style={{ textAlign: "left" }}>Delete</span><span className="kbd" style={{ fontSize: 10 }}>⌫</span></button>
              </div>
            )}
          </>
        )}

        {/* right panel */}
        <aside className="glass editor-right col g12">
          <div className="row between"><span className="col"><span className="label-md">Variations</span><span className="para-xs t-secondary">4 results · 12 s · 4 credits</span></span><button className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} onClick={() => run("Generated 4 new variations")} aria-label="Regenerate"><Icon icon={RefreshIcon} size={16} /></button></div>
          <div className="grid-2" style={{ gap: 8 }}>{[0, 1, 2, 3].map((i) => (
            <button key={i} onClick={() => setVariant(i)} style={{ position: "relative", height: 112, borderRadius: 16, overflow: "hidden", background: "var(--surface-thumb)", border: variant === i ? "2px solid var(--border-selected)" : "1px solid var(--border-tile)" }}>
              <img src={chairImg} alt={`V${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", filter: i ? `hue-rotate(${i * 8}deg) brightness(${1 - i * 0.04})` : undefined }} />
              <span className="label-xs" style={{ position: "absolute", left: 8, bottom: 6 }}>V{i + 1}</span>
              {variant === i && <span className="row center" style={{ position: "absolute", top: 6, right: 6, width: 18, height: 18, borderRadius: "50%", background: "var(--accent-gradient)", color: "#0e1012" }}><Icon icon={Tick02Icon} size={12} strokeWidth={2.4} /></span>}
            </button>
          ))}</div>
          <div className="divider" />
          <span className="para-xs t-secondary">Prompt</span>
          <p className="para-sm t-body">Low Scandinavian lounge chair, tapered oak frame, oatmeal bouclé cushions, 42 cm seat height.</p>
          <div className="row wrap g6">{["72 × 78 × 80 cm", detail === "high" ? "118k tris" : "21k tris", "PBR 4K", `${woods[wood].n.split(" ").pop()} · Bouclé`].map((x) => <span key={x} className="tag">{x}</span>)}</div>
          <label className="row between g8" style={{ padding: 12, borderRadius: 14, background: "var(--surface-field)" }}><span className="col"><span className="label-sm">Real-world proportions</span><span className="para-xs t-secondary">Ergonomic seat &amp; arm heights</span></span><input type="checkbox" className="toggle" checked={realWorld} onChange={(e) => setRealWorld(e.target.checked)} /></label>
          <div className="row g8"><button className="btn btn-primary grow" onClick={() => flash(`V${variant + 1} applied to the scene`)}>Use V{variant + 1}</button><Link href="/export" className="icon-btn" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Download"><Icon icon={Download04Icon} size={16} /></Link></div>
        </aside>

        {/* bottom toolbar */}
        <div className="editor-bottom col g8">
          <div className="glass row g4" style={{ padding: 5, borderRadius: 999, alignSelf: "center" }}>
            {toolbar.map((b) => (
              <button key={b.k} title={b.label} aria-label={b.label} className={`rail-item ${tool === b.k || (b.k === "select" && tool === null) ? "active" : ""}`} style={{ width: 38, height: 38 }}
                onClick={() => {
                  if (b.k === "add") return flash("Pick a piece from the Asset Library to add");
                  if (b.k === "dup") return flash("Duplicated Oslo Lounge Chair");
                  if (b.k === "del") return flash("Select a part first, then delete");
                  t(b.k as Tool);
                }}><Icon icon={b.icon} size={18} /></button>
            ))}
            <span className="row g4 para-xs" style={{ padding: "0 10px", height: 38, borderRadius: 999, background: "var(--surface-field)" }}>
              <button onClick={() => setZoom(Math.max(50, zoom - 10))} aria-label="Zoom out">−</button><span className="label-xs" style={{ width: 36, textAlign: "center" }}>{zoom}%</span><button onClick={() => setZoom(Math.min(150, zoom + 10))} aria-label="Zoom in">+</button>
            </span>
            <button className="rail-item" style={{ width: 38, height: 38 }} onClick={() => { if (history.length) { setWood(history[history.length - 1]); setHistory(history.slice(0, -1)); flash("Undone"); } }} aria-label="Undo"><Icon icon={Undo02Icon} size={18} /></button>
            <button className="rail-item" style={{ width: 38, height: 38 }} onClick={() => t("compare")} aria-label="Compare versions" title="Compare versions"><Icon icon={ArrowDataTransferHorizontalIcon} size={18} /></button>
            <button className="rail-item" style={{ width: 38, height: 38 }} aria-label="Redo"><Icon icon={Redo02Icon} size={18} /></button>
          </div>
          <form className="glass row g10" style={{ padding: "6px 6px 6px 16px", borderRadius: 999 }} onSubmit={(e) => { e.preventDefault(); if (prompt) { run(`Applied: “${prompt}”`); setPrompt(""); } }}>
            <span className="t-secondary"><Icon icon={SparklesIcon} size={18} /></span>
            <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Describe a change… “taper the legs more”" className="grow para-sm" style={{ background: "none", border: 0, outline: "none" }} />
            <span className="kbd">⌘K</span>
            <Link href="/generate/image" className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Use an image"><Icon icon={ImageAdd01Icon} size={16} /></Link>
            <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? <span className="spinner" style={{ width: 16, height: 16 }} /> : <Icon icon={SparklesIcon} size={16} />}Generate</button>
          </form>
        </div>
        {toast && <div className="toast popover row g8 para-sm"><span className="t-success"><Icon icon={CheckmarkCircle02Icon} size={16} /></span>{toast}</div>}
      </div>
    </AppShell>
  );
}
