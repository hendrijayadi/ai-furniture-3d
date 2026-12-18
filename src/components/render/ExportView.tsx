"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Download04Icon, RulerIcon, PrinterIcon, File01Icon, CheckmarkCircle02Icon, Hourglass, Link01Icon, SmartPhone01Icon, CubeIcon, Pdf01Icon,
} from "@hugeicons/core-free-icons";
import { Icon } from "../Icon";
import { StudioShell, Float, KV } from "../StudioShell";
import { AppShell } from "../AppShell";
import { Stage } from "../Stage";
import { PipelineTabs } from "./PipelineTabs";
import { byId } from "@/lib/data";

export type ExportStep = "options" | "cutlist" | "exporting" | "success";

const pieces = [
  { n: "Ribbed oak sideboard", d: "180 × 45 × 80 cm", on: true }, { n: "Ceramic table lamp", d: "On sideboard", on: true },
  { n: "Round mirror", d: "Wall, 80 cm", on: true }, { n: "Wool runner", d: "200 × 80 cm", on: true }, { n: "Room shell", d: "Walls and floor", on: false },
];
const formats = [
  { k: "GLB", d: "Web, Three.js, most 3D apps", best: true }, { k: "OBJ", d: "Older tools and CAD" }, { k: "FBX", d: "Blender, Unreal, Unity" },
  { k: "USDZ", d: "iPhone and iPad AR" }, { k: "STL", d: "3D printing, no color" },
];
const parts = [
  ["Top", 1, "1800 × 450", "Oak 18 mm"], ["Base", 1, "1764 × 432", "Oak 18 mm"], ["Side panel", 2, "720 × 450", "Oak 18 mm"], ["Divider", 2, "684 × 432", "Oak 18 mm"],
  ["Door, ribbed", 3, "596 × 680", "Oak 18 mm"], ["Shelf", 3, "570 × 400", "Oak 18 mm"], ["Back panel", 1, "1764 × 700", "Plywood 6 mm"], ["Leg", 4, "Ø 40 × 100", "Solid oak"],
] as const;

function CutList() {
  const [view, setView] = useState("Front");
  return (
    <AppShell title="Cut list & dimensions" subtitle="Ribbed oak sideboard · 180 × 45 × 80 cm" search={false} actions={<><button className="btn btn-secondary" onClick={() => window.print()}>Print <Icon icon={PrinterIcon} size={16} /></button><button className="btn btn-primary" onClick={() => window.print()}>Download PDF <Icon icon={Pdf01Icon} size={16} /></button></>}>
      <div className="row g20 gen-grid" style={{ alignItems: "flex-start" }}>
        <section className="glass col g16 grow" style={{ borderRadius: 22, padding: 20, minHeight: 520 }}>
          <div className="row between"><div className="col g2"><span className="label-lg">{view} view</span><span className="para-xs t-secondary">Scale 1:20 · all sizes in cm</span></div>
            <div className="segmented" style={{ background: "var(--surface-field)" }}>{["Front", "Side", "Top"].map((v) => <button key={v} className={view === v ? "active" : ""} onClick={() => setView(v)}>{v}</button>)}</div></div>
          <div className="grow row center" style={{ backgroundImage: "linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)", backgroundSize: "24px 24px", borderRadius: 14, padding: 24 }}>
            <svg viewBox="0 0 520 300" style={{ width: "100%", maxWidth: 560 }} fill="none" stroke="currentColor">
              {view === "Front" && <>
                <line x1="40" y1="30" x2="480" y2="30" stroke="#f59a55" /><text x="260" y="24" fill="#f59a55" fontSize="11" textAnchor="middle" stroke="none">180</text>
                <rect x="40" y="50" width="440" height="190" strokeWidth="1.5" />
                {[187, 333].map((x) => <line key={x} x1={x} y1="50" x2={x} y2="240" />)}
                {Array.from({ length: 44 }).map((_, i) => <line key={i} x1={44 + i * 10} y1="54" x2={44 + i * 10} y2="236" opacity=".18" />)}
                <rect x="60" y="240" width="8" height="40" /><rect x="452" y="240" width="8" height="40" />
                <line x1="500" y1="50" x2="500" y2="280" stroke="#f59a55" /><text x="512" y="168" fill="#f59a55" fontSize="11" stroke="none">78</text>
                <text x="100" y="262" fill="#f59a55" fontSize="11" stroke="none">60 each</text>
              </>}
              {view === "Side" && <><rect x="190" y="50" width="140" height="190" strokeWidth="1.5" /><rect x="200" y="240" width="8" height="40" /><rect x="312" y="240" width="8" height="40" /><line x1="190" y1="30" x2="330" y2="30" stroke="#f59a55" /><text x="260" y="24" fill="#f59a55" fontSize="11" textAnchor="middle" stroke="none">45</text></>}
              {view === "Top" && <><rect x="40" y="100" width="440" height="110" strokeWidth="1.5" /><line x1="40" y1="80" x2="480" y2="80" stroke="#f59a55" /><text x="260" y="74" fill="#f59a55" fontSize="11" textAnchor="middle" stroke="none">180</text><line x1="500" y1="100" x2="500" y2="210" stroke="#f59a55" /><text x="510" y="160" fill="#f59a55" fontSize="11" stroke="none">45</text></>}
            </svg>
          </div>
          <div className="row g8">{["Oak veneer, 18 mm", "Push-to-open doors", "3 adjustable shelves"].map((t) => <span key={t} className="tag">{t}</span>)}</div>
        </section>
        <div className="col g16" style={{ width: 560, flexShrink: 0 }}>
          <div className="grid-3">{[["Parts", "14", "In 3 materials"], ["Board area", "4.2 m²", "Oak veneer, 18 mm"], ["Hardware", "22", "Hinges, legs, pins"]].map(([l, v, n]) => <div key={l} className="glass col g8" style={{ borderRadius: 18, padding: 18 }}><span className="para-sm t-secondary">{l}</span><span className="h2">{v}</span><span className="para-xs t-accent">{n}</span></div>)}</div>
          <div className="glass" style={{ borderRadius: 18, padding: "4px 8px" }}>
            <table className="table"><thead><tr><th>Part</th><th>Qty</th><th>Size (mm)</th><th>Material</th></tr></thead>
              <tbody>{parts.map(([p, q, s, m]) => <tr key={p}><td className="label-sm t-primary">{p}</td><td>{q}</td><td className="mono para-sm">{s}</td><td>{m}</td></tr>)}</tbody></table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export function ExportView({ step }: { step: ExportStep }) {
  const router = useRouter();
  const [sel, setSel] = useState(pieces.map((p) => p.on));
  const [fmt, setFmt] = useState("GLB");
  const [pct, setPct] = useState(8);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (step !== "exporting") return;
    const id = setInterval(() => setPct((p) => { if (p >= 100) { clearInterval(id); router.push("/export/success"); return 100; } return p + 2.5; }), 120);
    return () => clearInterval(id);
  }, [step, router]);
  if (step === "cutlist") return <CutList />;
  const count = sel.filter(Boolean).length;
  const fileName = `sideboard.${fmt.toLowerCase()}`;
  return (
    <StudioShell title="Hallway · Sideboard" sub="Export" back="/editor">
      <PipelineTabs active="Export" />
      {step === "options" && <>
        <Float style={{ left: 0, top: 64, width: 280 }} className="col g12">
          <div className="col g2"><span className="label-lg">What to export</span><span className="para-xs t-secondary">{count} of {pieces.length} pieces</span></div>
          {pieces.map((p, i) => <label key={p.n} className="row g10" style={{ alignItems: "flex-start" }}><input type="checkbox" className="checkbox" checked={sel[i]} onChange={() => setSel(sel.map((x, j) => (j === i ? !x : x)))} style={{ marginTop: 2 }} /><span className="col"><span className="label-sm">{p.n}</span><span className="para-xs t-secondary">{p.d}</span></span></label>)}
          <div className="divider" />
          <label className="row between"><span className="col"><span className="label-sm">Include materials</span><span className="para-xs t-secondary">Textures packed in the file</span></span><input type="checkbox" className="toggle" defaultChecked /></label>
          <label className="row between"><span className="col"><span className="label-sm">Apply real-world scale</span><span className="para-xs t-secondary">1 unit = 1 cm</span></span><input type="checkbox" className="toggle" defaultChecked /></label>
        </Float>
        <Float style={{ right: 0, top: 64, width: 300 }} className="col g8">
          <div className="col g2" style={{ marginBottom: 4 }}><span className="label-lg">File format</span><span className="para-xs t-secondary">Pick where it opens</span></div>
          {formats.map((f) => (
            <button key={f.k} onClick={() => setFmt(f.k)} className="row g10" style={{ padding: 12, borderRadius: 14, textAlign: "left", background: fmt === f.k ? "#f59a551a" : "var(--surface-field)", border: fmt === f.k ? "1px solid var(--accent-400)" : "1px solid var(--border-tile)" }}>
              <input type="radio" className="radio" checked={fmt === f.k} readOnly /><span className="col grow"><span className="label-sm">{f.k}</span><span className="para-xs t-secondary">{f.d}</span></span>{f.best && <span className="tag accent" style={{ padding: "3px 8px" }}>Best</span>}
            </button>
          ))}
          <KV k="Polygons" v={`About ${(count * 21.5).toFixed(0)},000`} />
          <KV k="File size" v={`About ${count * 6} MB`} />
          <button className="btn btn-primary btn-lg btn-block" disabled={!count} onClick={() => router.push("/export/exporting")}>Export model <Icon icon={Download04Icon} size={16} /></button>
          <Link href="/export/cutlist" className="btn btn-secondary btn-block">Cut list and dimensions <Icon icon={RulerIcon} size={16} /></Link>
        </Float>
        <div className="studio-center"><Stage img={byId("ribbed-oak-sideboard").img} style={{ width: "min(520px,56vw)" }} /></div>
      </>}
      {(step === "exporting" || step === "success") && (
        <div className="studio-center">
          <div style={{ position: "relative", width: "min(520px, 56vw)" }}>
            <Stage img={byId("ribbed-oak-sideboard").img} spin={false} style={{ width: "100%", opacity: 0.18, filter: "blur(3px)" }} />
            <div className="popover col g12" style={{ position: "absolute", left: "50%", top: "40%", transform: "translate(-50%,-50%)", width: 420, padding: 22 }}>
              {step === "exporting" ? <>
                <span className="row center pulse" style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--surface-strong)", color: "var(--icon-accent)" }}><Icon icon={Hourglass} size={18} /></span>
                <span className="label-lg">Exporting sideboard.glb</span>
                <div className="row between para-xs"><span className="t-body">{pct < 40 ? "Merging pieces" : pct < 70 ? "Baking materials" : pct < 95 ? "Packing textures" : "Checking file"}</span><span className="label-xs">{Math.round(pct)}%</span></div>
                <span className="progress"><span style={{ width: `${pct}%` }} /></span>
                {[["Merging 4 pieces", "86,410 polygons", 40], ["Baking materials", "Oak, ceramic, wool", 70], ["Packing textures", `${Math.min(16, Math.round((pct - 70) / 1.8))} of 16 maps`, 95], ["Checking file", "", 100]].map(([t, d, at]) => {
                  const done = pct >= (at as number); const cur = !done && pct >= (at as number) - 30;
                  return <div key={t as string} className="row g10" style={{ opacity: done || cur ? 1 : 0.45 }}><span className={done ? "t-success" : "t-accent"}>{done ? <Icon icon={CheckmarkCircle02Icon} size={18} /> : cur ? <span className="spinner" style={{ width: 16, height: 16, display: "block" }} /> : <span style={{ display: "block", width: 6, height: 6, margin: 6, borderRadius: 3, background: "var(--text-secondary)" }} />}</span><span className="col"><span className="label-sm">{t as string}</span>{(done || cur) && d && <span className="para-xs t-secondary">{d as string}</span>}</span></div>;
                })}
                <Link href="/export" className="btn btn-ghost btn-sm" style={{ alignSelf: "flex-end" }}>Cancel export</Link>
              </> : <>
                <span className="row center" style={{ width: 40, height: 40, borderRadius: "50%", background: "#3ccf7a1f", color: "var(--success)" }}><Icon icon={CheckmarkCircle02Icon} size={20} /></span>
                <span className="label-lg">Your model is ready</span>
                <p className="para-sm t-secondary">We also saved a copy in your library, so you can download it again later.</p>
                {[[CubeIcon, fileName, "23.8 MB · GLB · 4 pieces"], [File01Icon, "sideboard-cut-list.pdf", "420 KB · 3 pages"]].map(([ic, n, d]) => (
                  <a key={n as string} href="#" onClick={(e) => e.preventDefault()} className="row g10" style={{ padding: 10, borderRadius: 12, background: "var(--surface-field)" }}><span className="row center" style={{ width: 32, height: 32, borderRadius: 10, background: "#f59a5524", color: "var(--icon-accent)" }}><Icon icon={ic as never} size={16} /></span><span className="col grow"><span className="label-sm">{n as string}</span><span className="para-xs t-secondary">{d as string}</span></span><Icon icon={Download04Icon} size={16} /></a>
                ))}
                <div className="row g8"><button className="btn btn-secondary grow" onClick={() => { navigator.clipboard?.writeText("https://forma.studio/d/sideboard"); setCopied(true); }}>{copied ? "Link copied" : "Copy link"} <Icon icon={Link01Icon} size={16} /></button><button className="btn btn-primary grow">Download all <Icon icon={Download04Icon} size={16} /></button></div>
                <Link href="/room/ar" className="row center g6 para-xs t-body">Open in AR on my phone <Icon icon={SmartPhone01Icon} size={14} /></Link>
              </>}
            </div>
          </div>
        </div>
      )}
    </StudioShell>
  );
}
