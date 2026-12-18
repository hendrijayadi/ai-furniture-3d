"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowRight01Icon, RulerIcon, HierarchyIcon, Home01Icon, BedDoubleIcon, DiningTableIcon, ComputerDeskIcon, Sofa01Icon,
  Search01Icon, Copy01Icon, Delete02Icon, Undo02Icon, CheckmarkCircle02Icon, PaintBoardIcon, Sun03Icon, Layers01Icon,
  MagicWand01Icon, ViewIcon, ViewOffIcon, Image01Icon, File01Icon, PrinterIcon, Download04Icon, SmartPhone01Icon, Link01Icon,
  Globe02Icon, Edit02Icon, Square01Icon, Cursor01Icon, Upload04Icon, GridIcon, Tick02Icon,
} from "@hugeicons/core-free-icons";
import { Icon } from "../Icon";
import { StudioShell, Float, KV } from "../StudioShell";
import { Stage } from "../Stage";
import { byId } from "@/lib/data";

export type RoomStep = "setup" | "place" | "finish" | "snap" | "plan" | "ar";

type Item = { id: string; name: string; x: number; y: number; w: number; h: number; round?: boolean; product?: string; hidden?: boolean };
const startItems: Item[] = [
  { id: "sideboard", name: "Sideboard", x: 32, y: 3, w: 38, h: 7, product: "ribbed-oak-sideboard" },
  { id: "rug", name: "Rug", x: 25, y: 22, w: 52, h: 38 },
  { id: "armchair", name: "Armchair", x: 12, y: 30, w: 14, h: 14, product: "linen-lounge-chair" },
  { id: "coffee", name: "Coffee table", x: 41, y: 34, w: 19, h: 11, product: "walnut-coffee-table" },
  { id: "sofa", name: "Sofa", x: 31, y: 56, w: 38, h: 14, product: "boucle-sofa" },
  { id: "bookshelf", name: "Bookshelf", x: 91, y: 22, w: 7, h: 30, product: "oak-bookshelf" },
  { id: "lamp", name: "Floor lamp", x: 15, y: 57, w: 8, h: 8, round: true, product: "brass-floor-lamp" },
  { id: "plant", name: "Plant", x: 88, y: 64, w: 8, h: 8, round: true },
];
const floors = [
  { n: "Warm oak", c: "#8b5e3c" }, { n: "Walnut", c: "#5a3a24" }, { n: "Ash", c: "#c9b393" },
  { n: "Terrazzo", c: "#d6d1c8" }, { n: "Concrete", c: "#8d8a85" }, { n: "Herringbone", c: "#b07a48" },
];
const presets = [
  { n: "Living room", w: 5.6, l: 4.05 }, { n: "Bedroom", w: 4.2, l: 3.6 }, { n: "Home office", w: 3.2, l: 2.8 },
  { n: "Dining room", w: 4.8, l: 3.9 }, { n: "Studio flat", w: 7.2, l: 5.0 },
];
const catalog: Record<string, string[]> = {
  Seats: ["linen-lounge-chair", "oak-dining-chair", "leather-office-chair", "walnut-bar-stool"],
  Tables: ["walnut-coffee-table", "oak-round-table"],
  Lights: ["brass-floor-lamp", "ceramic-table-lamp", "brass-floor-lamp", "ceramic-table-lamp"],
  Storage: ["ribbed-oak-sideboard", "oak-bookshelf"],
};
const lightNames = ["Arc floor lamp", "Ceramic lamp", "Reading lamp", "Bedside lamp"];

export function RoomBuilder({ initial }: { initial: RoomStep }) {
  const [step, setStep] = useState<RoomStep>(initial);
  const [shape, setShape] = useState("Rectangle");
  const [w, setW] = useState(5.6);
  const [l, setL] = useState(4.05);
  const [ceil, setCeil] = useState(2.7);
  const [rtype, setRtype] = useState("Living room");
  const [items, setItems] = useState<Item[]>(step === "setup" ? [] : startItems);
  const [sel, setSel] = useState<string | null>(step === "snap" ? "coffee" : step === "place" ? "sofa" : step === "plan" ? "sofa" : null);
  const [cat, setCat] = useState("Lights");
  const [finishTab, setFinishTab] = useState("Floor");
  const [floor, setFloor] = useState(0);
  const [dir, setDir] = useState("Along");
  const [northWall, setNorthWall] = useState("#8fa58a");
  const [snaps, setSnaps] = useState({ walls: true, furniture: true, grid: true, distances: true, walkways: false });
  const [grid, setGrid] = useState(10);
  const [hist, setHist] = useState<Item[][]>([]);
  const [zoom, setZoom] = useState(100);
  const [toast, setToast] = useState("");
  const [view, setView] = useState<"2d" | "3d" | "walk">(step === "ar" ? "3d" : "2d");
  const planRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string; dx: number; dy: number } | null>(null);

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2000); };
  const go = (s: RoomStep) => { setStep(s); if (s !== "setup" && items.length === 0) setItems(startItems); window.history.replaceState(null, "", `/room/${s}`); };
  const selected = items.find((i) => i.id === sel);
  const snapV = (v: number) => (snaps.grid ? Math.round(v / (grid / 10)) * (grid / 10) : v);
  const cm = (pct: number, axis: "x" | "y") => Math.round((pct / 100) * (axis === "x" ? w : l) * 100);

  const onDown = (e: React.PointerEvent, it: Item) => {
    if (step === "plan" || step === "finish") { setSel(it.id); return; }
    const r = planRef.current!.getBoundingClientRect();
    drag.current = { id: it.id, dx: ((e.clientX - r.left) / r.width) * 100 - it.x, dy: ((e.clientY - r.top) / r.height) * 100 - it.y };
    setSel(it.id);
    setHist((h) => [...h.slice(-20), items]);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const r = planRef.current!.getBoundingClientRect();
    const d = drag.current;
    setItems((arr) => arr.map((it) => it.id !== d.id ? it : {
      ...it,
      x: Math.max(0, Math.min(100 - it.w, snapV(((e.clientX - r.left) / r.width) * 100 - d.dx))),
      y: Math.max(0, Math.min(100 - it.h, snapV(((e.clientY - r.top) / r.height) * 100 - d.dy))),
    }));
  };
  const onUp = () => { drag.current = null; };
  const addItem = (pid: string, name: string) => {
    const p = byId(pid);
    const round = /lamp/i.test(pid);
    const id = `${pid}-${Date.now()}`;
    setHist((h) => [...h, items]);
    setItems([...items, { id, name, x: 44, y: 44, w: round ? 8 : 16, h: round ? 8 : 10, round, product: pid }]);
    setSel(id);
    flash(`${p.name} added · drag it into place`);
  };

  const sub = { setup: "Step 1 of 3 · Size and shape", place: `${w.toFixed(2)} × ${l.toFixed(2)} m · ${items.length} items`, finish: "Floor and walls", snap: `Snapping on · ${grid} cm grid`, plan: "Plan view · 1:50", ar: "Ready for AR" }[step];
  const floorColor = step === "finish" ? floors[floor].c : undefined;

  const viewToggle = (
    <div className="segmented glass" style={{ position: "absolute", left: "50%", top: 0, transform: "translateX(-50%)", zIndex: 11 }}>
      <button className={view === "2d" ? "active" : ""} onClick={() => { setView("2d"); if (step === "ar") go("place"); }}>2D plan</button>
      <button className={view === "3d" ? "active" : ""} onClick={() => { setView("3d"); go("ar"); }}>3D view</button>
      <button className={view === "walk" ? "active" : ""} onClick={() => { setView("walk"); go("ar"); }}>Walk</button>
    </div>
  );

  if (step === "ar") {
    const p = byId(selected?.product ?? "boucle-sofa");
    return (
      <StudioShell title={p.name} sub={sub} back="/room/place">
        {viewToggle}
        <Float style={{ left: 0, top: 64, width: 300 }} className="col g12">
          <div className="col g2"><span className="label-lg">See it at home</span><span className="para-xs t-secondary">Real size, in your room</span></div>
          <KV k="Item" v={p.name} /><KV k="Size" v={p.dims} /><KV k="File" v="USDZ and GLB" /><KV k="Weight" v="6.4 MB" />
          <span className="row g8 label-xs t-success" style={{ padding: "10px 12px", borderRadius: 12, background: "#3ccf7a1a" }}><Icon icon={CheckmarkCircle02Icon} size={16} />Fits your living room plan</span>
        </Float>
        <Float style={{ right: 0, top: 64, width: 320 }} className="col center g12">
          <span className="label-lg">Scan with your phone</span>
          <QR />
          <p className="para-xs t-secondary" style={{ textAlign: "center" }}>Open the camera and point it at the code. The {p.name.toLowerCase()} appears at real size on your floor.</p>
          {["Scan the code", "Point at the floor", `Tap to place the ${p.name.split(" ").pop()?.toLowerCase()}`].map((s, i) => <span key={s} className="row g8 para-xs t-body w-full"><span className="row center label-xs" style={{ width: 20, height: 20, borderRadius: "50%", background: "#f59a5524", color: "var(--text-accent)" }}>{i + 1}</span>{s}</span>)}
          <button className="btn btn-secondary btn-block" onClick={() => flash("Link sent to your phone")}>Send link to my phone <Icon icon={SmartPhone01Icon} size={16} /></button>
        </Float>
        <div className="studio-center"><Stage img={p.img} style={{ width: "min(520px,60vw)" }} /></div>
        <div className="studio-bottom glass">
          <button className="icon-btn" aria-label="Rotate"><Icon icon={Globe02Icon} size={18} /></button>
          <button className="icon-btn" aria-label="Measure"><Icon icon={RulerIcon} size={18} /></button>
          <button className="icon-btn" aria-label="Light"><Icon icon={Sun03Icon} size={18} /></button>
          <button className="btn btn-secondary" onClick={() => { navigator.clipboard?.writeText("https://forma.studio/ar/boucle-sofa"); flash("AR link copied"); }}>Copy AR link <Icon icon={Link01Icon} size={16} /></button>
        </div>
        {toast && <div className="toast popover para-sm">{toast}</div>}
      </StudioShell>
    );
  }

  return (
    <StudioShell title={step === "setup" ? "New room" : "Living room"} sub={sub} back="/home"
      right={step === "place" ? <button className="btn btn-secondary glass" onClick={() => { const h = hist.pop(); if (h) { setItems(h); setHist([...hist]); } }}>Undo <Icon icon={Undo02Icon} size={16} /></button>
        : step === "plan" ? <button className="btn btn-primary" onClick={() => flash("Living room plan.pdf downloaded")}>Download PDF <Icon icon={File01Icon} size={16} /></button> : undefined}>
      {step === "setup" ? (
        <div className="row g4" style={{ position: "absolute", left: "50%", top: 0, transform: "translateX(-50%)", zIndex: 11 }}>{[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ width: i === 0 ? 24 : 10, height: 3, borderRadius: 2, background: i === 0 ? "var(--accent-400)" : "var(--surface-strong)" }} />)}</div>
      ) : viewToggle}

      {/* LEFT PANEL */}
      <Float style={{ left: 0, top: 64, width: 280 }} className="col g12">
        {step === "setup" && <>
          <div className="col g2"><span className="label-lg">Room shape</span><span className="para-xs t-secondary">Pick the closest match</span></div>
          <div className="grid-2" style={{ gap: 8 }}>{["Rectangle", "L-shape", "U-shape", "Open plan"].map((s) => (
            <button key={s} onClick={() => setShape(s)} className="col center g6 para-xs" style={{ padding: "12px 6px", borderRadius: 14, background: shape === s ? "#f59a5514" : "var(--surface-field)", border: shape === s ? "1px solid var(--accent-400)" : "1px solid var(--border-tile)" }}>
              <svg width="42" height="30" viewBox="0 0 42 30" fill="none" stroke={shape === s ? "#f59a55" : "currentColor"} strokeWidth="2">{s === "Rectangle" ? <rect x="2" y="2" width="38" height="26" rx="2" /> : s === "L-shape" ? <path d="M2 2h20v12h18v14H2z" /> : s === "U-shape" ? <path d="M2 2h10v16h18V2h10v26H2z" /> : <path d="M2 2h38v26H2zM20 2v10" />}</svg>{s}
            </button>
          ))}</div>
          <div className="col g2"><span className="label-lg">Size</span><span className="para-xs t-secondary">In metres</span></div>
          {[["Width", w, setW], ["Length", l, setL], ["Ceiling height", ceil, setCeil]].map(([k, v, s]) => (
            <label key={k as string} className="col g6"><span className="para-sm t-body">{k as string}</span><span className="input" style={{ height: 40, borderRadius: 12 }}><Icon icon={RulerIcon} size={16} /><input type="number" step="0.05" min="1" max="20" value={v as number} onChange={(e) => (s as (n: number) => void)(+e.target.value || 1)} /><span className="para-xs t-secondary">m</span></span></label>
          ))}
          <span className="para-xs t-secondary">Room type</span>
          <div className="row wrap g6">{[["Living room", Home01Icon], ["Bedroom", BedDoubleIcon], ["Dining", DiningTableIcon], ["Office", ComputerDeskIcon]].map(([n, ic]) => <button key={n as string} className={`chip sm ${rtype === n ? "active" : ""}`} onClick={() => setRtype(n as string)}><Icon icon={ic as never} size={14} />{n as string}</button>)}</div>
          <button className="btn btn-primary btn-lg btn-block" onClick={() => go("place")}>Continue <Icon icon={ArrowRight01Icon} size={18} /></button>
        </>}
        {step === "place" && <>
          <div className="col g2"><span className="label-lg">Add furniture</span><span className="para-xs t-secondary">Tap to drop onto the plan</span></div>
          <span className="input pill" style={{ height: 38 }}><Icon icon={Search01Icon} size={16} /><input placeholder="Search furniture…" /><span className="kbd">⌘K</span></span>
          <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{Object.keys(catalog).map((c) => <button key={c} className={`grow ${cat === c ? "active" : ""}`} style={{ padding: "0 6px", height: 30, justifyContent: "center", fontSize: 12 }} onClick={() => setCat(c)}>{c}</button>)}</div>
          <div className="grid-2" style={{ gap: 8 }}>{catalog[cat].map((pid, i) => {
            const name = cat === "Lights" ? lightNames[i] : byId(pid).name;
            return <button key={pid + i} onClick={() => addItem(pid, name)} className="col g4" style={{ textAlign: "left" }}><span className="thumb" style={{ width: "100%", height: 92, borderRadius: 14, border: i === 0 ? "2px solid var(--border-selected)" : "1px solid var(--border-tile)" }}><img src={byId(pid).img} alt="" /></span><span className="para-xs t-body">{name}</span></button>;
          })}</div>
          <span className="para-xs t-secondary">Tip: hold Shift while dragging to keep it straight.</span>
        </>}
        {step === "finish" && <>
          <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{["Floor", "Walls", "Ceiling"].map((c) => <button key={c} className={`grow ${finishTab === c ? "active" : ""}`} style={{ height: 30, justifyContent: "center" }} onClick={() => setFinishTab(c)}>{c}</button>)}</div>
          <div className="col g2"><span className="label-lg">{finishTab} material</span><span className="para-xs t-secondary">Applies to the whole room</span></div>
          {finishTab === "Walls" ? (
            <div className="row wrap g8">{["#8fa58a", "#e9e2d6", "#c4a58a", "#6f7b8c", "#2b2723", "#d9c3a5"].map((c) => <button key={c} className={`swatch ${northWall === c ? "active" : ""}`} style={{ background: c, width: 40, height: 40 }} onClick={() => setNorthWall(c)} aria-label={c} />)}</div>
          ) : (
            <div className="grid-3" style={{ gap: 8 }}>{floors.map((f, i) => (
              <button key={f.n} onClick={() => setFloor(i)} className="col center g6 para-xs" style={{ padding: "10px 4px", borderRadius: 12, background: "var(--surface-field)", border: floor === i ? "1.5px solid var(--border-selected)" : "1px solid var(--border-tile)" }}><span style={{ width: 28, height: 28, borderRadius: "50%", background: f.c }} />{f.n}</button>
            ))}</div>
          )}
          <span className="para-xs t-secondary">Plank direction</span>
          <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{["Along", "Across", "Diagonal"].map((c) => <button key={c} className={`grow ${dir === c ? "active" : ""}`} style={{ height: 30, justifyContent: "center" }} onClick={() => setDir(c)}>{c}</button>)}</div>
          <label className="row between para-sm t-body">Add skirting boards<input type="checkbox" className="toggle" defaultChecked /></label>
        </>}
        {step === "snap" && <>
          <div className="col g2"><span className="label-lg">Snap &amp; align</span><span className="para-xs t-secondary">Keeps things tidy as you drag</span></div>
          {([["walls", "Snap to walls"], ["furniture", "Snap to other furniture"], ["grid", "Snap to grid"], ["distances", "Show distances"], ["walkways", "Keep walkways clear"]] as const).map(([k, label]) => (
            <label key={k} className="row between para-sm t-body">{label}<input type="checkbox" className="toggle" checked={snaps[k]} onChange={(e) => setSnaps({ ...snaps, [k]: e.target.checked })} /></label>
          ))}
          <span className="para-xs t-secondary">Grid size</span>
          <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{[5, 10, 25].map((g) => <button key={g} className={`grow ${grid === g ? "active" : ""}`} style={{ height: 30, justifyContent: "center" }} onClick={() => setGrid(g)}>{g} cm</button>)}</div>
          <span className="para-xs t-secondary">Walkway width</span>
          <span className="para-sm t-body">Minimum</span>
          <span className="input" style={{ height: 40, borderRadius: 12 }}><Icon icon={RulerIcon} size={16} /><input defaultValue="80 cm" /></span>
        </>}
        {step === "plan" && <>
          <div className="col g2"><span className="label-lg">Layers</span><span className="para-xs t-secondary">{items.length} items</span></div>
          <span className="list-row para-sm"><Icon icon={Square01Icon} size={16} /><span className="grow">Walls &amp; doors</span><Icon icon={ViewIcon} size={14} /></span>
          {items.map((it) => (
            <button key={it.id} onClick={() => setSel(it.id)} className={`list-row para-sm ${sel === it.id ? "active" : ""}`} style={{ opacity: it.hidden ? 0.45 : 1, background: sel === it.id ? "#f59a551f" : undefined }}>
              <Icon icon={it.round ? Sun03Icon : Sofa01Icon} size={16} /><span className="grow" style={{ textAlign: "left" }}>{it.name}</span>
              <span onClick={(e) => { e.stopPropagation(); setItems(items.map((x) => x.id === it.id ? { ...x, hidden: !x.hidden } : x)); }}><Icon icon={it.hidden ? ViewOffIcon : ViewIcon} size={14} /></span>
            </button>
          ))}
        </>}
      </Float>

      {/* PLAN */}
      <div className="studio-center" style={{ inset: "64px 300px 90px 300px" }}>
        <div style={{ position: "relative", width: "100%", maxWidth: 720, transform: `scale(${zoom / 100})`, transition: "transform .2s" }}>
          <div className="row center para-xs t-secondary" style={{ marginBottom: 8, gap: 8 }}><span style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} /><span className="tag" style={{ padding: "2px 8px" }}>{w.toFixed(2)} m</span><span style={{ flex: 1, height: 1, background: "var(--border-subtle)" }} />{step === "plan" && <span className="row center label-xs" style={{ width: 22, height: 22, borderRadius: "50%", border: "1px solid var(--border-subtle)" }}>N</span>}</div>
          <div ref={planRef} onPointerMove={onMove} onPointerUp={onUp} onPointerDown={(e) => { if (e.target === planRef.current) setSel(null); }}
            style={{
              position: "relative", aspectRatio: `${w} / ${l}`, border: "6px solid #5b524b", borderTopColor: step === "finish" ? northWall : "#5b524b", borderRadius: 2,
              background: floorColor ? `repeating-linear-gradient(${dir === "Along" ? 90 : dir === "Across" ? 0 : 45}deg, ${floorColor} 0 22px, color-mix(in srgb, ${floorColor} 88%, #000) 22px 23px)` : "var(--surface-thumb)",
              backgroundImage: floorColor ? undefined : `linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)`,
              backgroundSize: floorColor ? undefined : `${100 / (w * 2)}% ${100 / (l * 2)}%`,
              clipPath: shape === "L-shape" && step === "setup" ? "polygon(0 0,60% 0,60% 40%,100% 40%,100% 100%,0 100%)" : undefined,
              touchAction: "none",
            }}>
            <span style={{ position: "absolute", right: "0", top: -6, width: "25%", height: 6, background: "var(--accent-400)" }} />
            <span style={{ position: "absolute", left: -6, top: "14%", height: "22%", width: 6, background: "var(--accent-400)" }} />
            <svg style={{ position: "absolute", left: 0, bottom: 0, width: "16%", height: "24%" }} viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100 L0 0 A100 100 0 0 1 100 100" fill="none" stroke="var(--border-subtle)" /></svg>
            {step === "finish" && <span className="tag accent" style={{ position: "absolute", left: "50%", top: -34, transform: "translateX(-50%)", background: "var(--accent-gradient)", color: "#0e1012" }}>North wall · Sage green</span>}
            {step === "setup" && <span className="glass row g6 label-xs" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", padding: "6px 12px", borderRadius: 999 }}><Icon icon={GridIcon} size={14} />{(w * l).toFixed(1)} m² · {(w * l * ceil).toFixed(1)} m³</span>}
            {step !== "setup" && items.filter((i) => !i.hidden).map((it) => {
              const isSel = sel === it.id;
              return (
                <div key={it.id} onPointerDown={(e) => onDown(e, it)} className="row center para-xs"
                  style={{
                    position: "absolute", left: `${it.x}%`, top: `${it.y}%`, width: `${it.w}%`, height: `${it.h}%`, borderRadius: it.round ? "50%" : 6,
                    background: it.id === "rug" ? "#f59a551a" : isSel ? "#f59a5533" : "color-mix(in srgb, var(--text-primary) 14%, transparent)",
                    border: isSel ? "1.5px solid var(--accent-400)" : it.id === "rug" ? "1px solid #f59a5530" : "1px solid var(--border-subtle)",
                    color: "var(--text-body)", cursor: step === "place" || step === "snap" ? "grab" : "pointer", userSelect: "none", zIndex: it.id === "rug" ? 0 : isSel ? 3 : 1,
                  }}>
                  {it.id !== "lamp" && <span className="truncate" style={{ padding: 2 }}>{it.name}</span>}
                  {isSel && (step === "place" || step === "snap") && <>
                    {[[0, 0], [100, 0], [0, 100], [100, 100]].map(([a, b]) => <span key={`${a}${b}`} style={{ position: "absolute", left: `${a}%`, top: `${b}%`, width: 7, height: 7, margin: -3.5, borderRadius: 2, background: "#fff", border: "1px solid var(--accent-400)" }} />)}
                    <span className="tag mono" style={{ position: "absolute", top: -26, left: "50%", transform: "translateX(-50%)", fontSize: 10, background: "var(--accent-gradient)", color: "#0e1012", padding: "2px 8px" }}>{it.name} · {cm(it.w, "x")} × {cm(it.h, "y")} cm</span>
                  </>}
                </div>
              );
            })}
            {step === "snap" && selected && snaps.distances && <>
              <div style={{ position: "absolute", left: `${selected.x + selected.w / 2}%`, top: 0, bottom: 0, borderLeft: "1px solid var(--accent-400)", opacity: 0.6, pointerEvents: "none" }} />
              <div style={{ position: "absolute", top: `${selected.y + selected.h / 2}%`, left: 0, right: 0, borderTop: "1px solid var(--accent-400)", opacity: 0.6, pointerEvents: "none" }} />
              <span className="tag accent mono" style={{ position: "absolute", left: `${selected.x + selected.w / 2}%`, top: `${selected.y - 9}%`, transform: "translateX(-50%)", fontSize: 10 }}>Centered</span>
              <span className="tag accent mono" style={{ position: "absolute", left: `${selected.x - 9}%`, top: `${selected.y + selected.h / 2}%`, transform: "translateY(-50%)", fontSize: 10 }}>{cm(Math.max(0, selected.x - 26), "x")} cm</span>
              <span className="tag accent mono" style={{ position: "absolute", left: `${selected.x + selected.w + 1}%`, top: `${selected.y + selected.h + 2}%`, fontSize: 10 }}>{cm(Math.max(0, 56 - selected.y - selected.h), "y")} cm</span>
            </>}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      {step === "setup" && (
        <Float style={{ right: 0, top: 64, width: 260 }} className="col g8">
          <div className="col g2" style={{ marginBottom: 4 }}><span className="label-lg">Start from a room</span><span className="para-xs t-secondary">Sizes you can change</span></div>
          {presets.map((p) => (
            <button key={p.n} onClick={() => { setW(p.w); setL(p.l); setRtype(p.n === "Dining room" ? "Dining" : p.n === "Home office" ? "Office" : p.n === "Bedroom" ? "Bedroom" : "Living room"); }} className={`list-row ${w === p.w && l === p.l ? "active" : ""}`} style={{ textAlign: "left", border: w === p.w && l === p.l ? "1px solid var(--accent-400)" : "1px solid transparent", background: w === p.w && l === p.l ? "#f59a551a" : undefined }}>
              <span className="row center" style={{ width: 28, height: 28, borderRadius: 8, background: "var(--surface-strong)" }}><Icon icon={Square01Icon} size={14} /></span>
              <span className="col"><span className="label-sm">{p.n}</span><span className="para-xs t-secondary">{p.w.toFixed(2)} × {p.l.toFixed(2)} m</span></span>
            </button>
          ))}
        </Float>
      )}
      {(step === "place" || step === "snap") && selected && (
        <Float style={{ right: 0, top: 64, width: 270 }} className="col g10">
          <div className="row between"><span className="col"><span className="label-lg">{selected.name}</span><span className="para-xs t-secondary">{step === "snap" ? "Snapped to sofa and rug" : "Selected"}</span></span></div>
          {selected.product && <div className="media" style={{ aspectRatio: "1.6" }}><img src={byId(selected.product).img} alt="" /></div>}
          {step === "snap" ? <>
            <KV k="Position X" v={`${(selected.x / 100 * w).toFixed(2)} m`} /><KV k="Position Y" v={`${(selected.y / 100 * l).toFixed(2)} m`} />
            <KV k="Gap to sofa" v="45 cm" /><KV k="Rotation" v="0°" />
            <span className="row g8 label-xs t-success" style={{ padding: "10px 12px", borderRadius: 12, background: "#3ccf7a1a" }}><Icon icon={CheckmarkCircle02Icon} size={16} />Walkways are at least 80 cm</span>
          </> : <>
            <KV k="Width" v={`${cm(selected.w, "x")} cm`} /><KV k="Depth" v={`${cm(selected.h, "y")} cm`} /><KV k="Height" v={selected.product ? byId(selected.product).dims.split("×").pop() : "—"} /><KV k="Rotation" v="0°" /><KV k="Distance to wall" v={`${cm(Math.min(selected.x, selected.y), "x")} cm`} />
            <div className="row g8"><button className="btn btn-secondary btn-sm grow" onClick={() => { const id = selected.id + "-copy" + Date.now(); setItems([...items, { ...selected, id, x: Math.min(90, selected.x + 4), y: Math.min(90, selected.y + 4) }]); setSel(id); }}>Duplicate <Icon icon={Copy01Icon} size={14} /></button><button className="btn btn-secondary btn-sm grow" onClick={() => { setHist([...hist, items]); setItems(items.filter((i) => i.id !== selected.id)); setSel(null); }}>Remove <Icon icon={Delete02Icon} size={14} /></button></div>
          </>}
        </Float>
      )}
      {step === "finish" && (
        <Float style={{ right: 0, top: 64, width: 270 }} className="col g10">
          <div className="col g2"><span className="label-lg">Room finish</span><span className="para-xs t-secondary">What changes</span></div>
          <div className="media" style={{ aspectRatio: "1.6" }}><img src={byId("ribbed-oak-sideboard").img} alt="" /></div>
          <KV k="Floor" v={`${floors[floor].n}, matte`} /><KV k="North wall" v="Sage green" /><KV k="Other walls" v="Warm white" /><KV k="Floor area" v={`${(w * l).toFixed(1)} m²`} /><KV k="Wall area" v={`${((w + l) * 2 * ceil * 0.95).toFixed(1)} m²`} />
          <div className="row g8">{[floors[floor].c, northWall, "#ede6da", "#2b2723"].map((c, i) => <span key={i} style={{ width: 28, height: 28, borderRadius: "50%", background: c }} />)}</div>
          <button className="btn btn-primary btn-block" onClick={() => flash("Finish applied to Living room")}>Apply to room <Icon icon={CheckmarkCircle02Icon} size={16} /></button>
        </Float>
      )}
      {step === "plan" && (
        <Float style={{ right: 0, top: 64, width: 270 }} className="col g10">
          <span className="label-lg">Plan details</span>
          <KV k="Floor area" v={`${(w * l).toFixed(1)} m²`} /><KV k="Furniture" v={`${items.length} pieces`} /><KV k="Free floor" v="61%" /><KV k="Scale" v="1:50" /><KV k="Units" v="Metric" />
          <span className="para-xs t-secondary">Show on export</span>
          {["Dimensions", "Furniture labels", "Grid"].map((x, i) => <label key={x} className="row g8 para-sm t-body"><input type="checkbox" className="checkbox" defaultChecked={i < 2} />{x}</label>)}
          <div className="row g8"><button className="btn btn-secondary btn-sm grow" onClick={() => flash("Plan.png downloaded")}>PNG <Icon icon={Image01Icon} size={14} /></button><button className="btn btn-secondary btn-sm grow" onClick={() => flash("Plan.dxf downloaded")}>DXF <Icon icon={File01Icon} size={14} /></button></div>
        </Float>
      )}

      {/* BOTTOM */}
      <div className="studio-bottom glass">
        {step === "setup" && <>
          <div className="segmented" style={{ padding: 0 }}><button className="active">2D plan</button><button onClick={() => go("ar")}>3D view</button><button onClick={() => go("ar")}>Walk</button></div>
          <button className="icon-btn" aria-label="Measure"><Icon icon={RulerIcon} size={18} /></button>
          <button className="icon-btn" aria-label="Grid"><Icon icon={GridIcon} size={18} /></button>
          <button className="btn btn-ghost" onClick={() => flash("Pick a PDF, PNG or DXF floor plan")}>Import floor plan <Icon icon={Upload04Icon} size={16} /></button>
        </>}
        {step !== "setup" && step !== "plan" && <>
          {([["place", Cursor01Icon, "Place"], ["finish", PaintBoardIcon, "Finish"], ["snap", RulerIcon, "Snap"], ["plan", Layers01Icon, "Plan"]] as const).map(([s, ic, lab]) => <button key={s} className={`rail-item ${step === s ? "active" : ""}`} style={{ width: 38, height: 38 }} onClick={() => go(s)} aria-label={lab} title={lab}><Icon icon={ic} size={18} /></button>)}
          {step === "place" && <button className="btn btn-primary" onClick={() => flash("Living room saved")}>Save room <Icon icon={CheckmarkCircle02Icon} size={16} /></button>}
          {step === "finish" && <button className="btn btn-secondary" onClick={() => { setFloor(floor ? 0 : 1); }}>Compare before and after <Icon icon={Layers01Icon} size={16} /></button>}
          {step === "snap" && <button className="btn btn-secondary" onClick={() => { setItems(startItems); flash("Arranged around the rug with 80 cm walkways"); }}>Auto arrange <Icon icon={MagicWand01Icon} size={16} /></button>}
        </>}
        {step === "plan" && <>
          <button className="icon-btn sm" onClick={() => setZoom(Math.max(60, zoom - 10))} aria-label="Zoom out">−</button>
          <span className="label-xs" style={{ width: 40, textAlign: "center" }}>{zoom}%</span>
          <button className="icon-btn sm" onClick={() => setZoom(Math.min(140, zoom + 10))} aria-label="Zoom in">+</button>
          <button className="rail-item" style={{ width: 38, height: 38 }} onClick={() => go("place")} aria-label="Edit"><Icon icon={Edit02Icon} size={18} /></button>
          <button className="btn btn-ghost" onClick={() => window.print()}>Print <Icon icon={PrinterIcon} size={16} /></button>
        </>}
      </div>
      {toast && <div className="toast popover row g8 para-sm"><span className="t-success"><Icon icon={Tick02Icon} size={16} /></span>{toast}</div>}
    </StudioShell>
  );
}

function QR() {
  // decorative, deterministic QR-like code
  const n = 25;
  const cells: boolean[] = [];
  let s = 7;
  for (let i = 0; i < n * n; i++) { s = (s * 9301 + 49297) % 233280; cells.push(s / 233280 > 0.52); }
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  return (
    <div style={{ background: "#fff", padding: 10, borderRadius: 14 }}>
      <svg width="170" height="170" viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges">
        {cells.map((c, i) => { const x = i % n, y = Math.floor(i / n); return !finder(x, y) && c ? <rect key={i} x={x} y={y} width="1" height="1" fill="#111" /> : null; })}
        {[[0, 0], [n - 7, 0], [0, n - 7]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width="7" height="7" fill="#111" /><rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" /><rect x={x + 2} y={y + 2} width="3" height="3" fill="#111" /></g>)}
      </svg>
    </div>
  );
}
