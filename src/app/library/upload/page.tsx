"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft01Icon, CloudUploadIcon, Upload04Icon, Link01Icon, CubeIcon, Delete02Icon, Cancel01Icon, Edit02Icon, Table01Icon, Add01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AppShell } from "@/components/AppShell";

type Up = { name: string; size: number; pct: number; state: "Ready" | "Uploading" | "Queued" };

export default function Upload() {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [ups, setUps] = useState<Up[]>([
    { name: "walnut-desk.glb", size: 24, pct: 100, state: "Ready" },
    { name: "rattan-pendant.fbx", size: 51.4, pct: 62, state: "Uploading" },
    { name: "velvet-ottoman.obj", size: 12.5, pct: 0, state: "Queued" },
  ]);
  const [name, setName] = useState("Walnut writing desk");
  const [unit, setUnit] = useState("cm");
  const [saved, setSaved] = useState("");
  useEffect(() => {
    const id = setInterval(() => setUps((u) => {
      let started = false;
      return u.map((x) => {
        if (x.state === "Uploading") { const p = Math.min(100, x.pct + 6); return { ...x, pct: p, state: p >= 100 ? "Ready" : "Uploading" }; }
        if (x.state === "Queued" && !u.some((y) => y.state === "Uploading") && !started) { started = true; return { ...x, state: "Uploading" }; }
        return x;
      });
    }), 400);
    return () => clearInterval(id);
  }, []);
  const add = (files: FileList | null) => { if (!files) return; setUps((u) => [...u, ...Array.from(files).map((f) => ({ name: f.name, size: +(f.size / 1e6).toFixed(1), pct: 0, state: "Queued" as const }))]); };
  return (
    <AppShell title={<div className="row g12"><Link href="/library" className="icon-btn glass" aria-label="Back"><Icon icon={ArrowLeft01Icon} size={18} /></Link><div className="col g2"><h1 className="h4">Upload 3D model</h1><p className="para-sm t-secondary">Add your own furniture to the library</p></div></div>} search={false} actions={<Link href="/library/mine" className="btn btn-secondary">Cancel</Link>}>
      <div className="row g20 gen-grid" style={{ alignItems: "flex-start" }}>
        <div className="col g16 grow">
          <div className={`dropzone col center g12 ${over ? "over" : ""}`} style={{ padding: "60px 24px", textAlign: "center" }} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}>
            <span className="empty-icon" style={{ width: 52, height: 52, background: "var(--surface-strong)" }}><Icon icon={CloudUploadIcon} /></span>
            <span className="label-lg">Drop your model here</span>
            <span className="para-sm t-secondary" style={{ maxWidth: 360 }}>Up to 200 MB per file. Textures inside GLB or a zipped folder are kept.</span>
            <div className="row g8"><button className="btn btn-primary" onClick={() => input.current?.click()}>Browse files <Icon icon={Upload04Icon} size={16} /></button><button className="btn btn-secondary">Import from link <Icon icon={Link01Icon} size={16} /></button></div>
            <div className="row g6">{["GLB", "OBJ", "FBX", "USDZ", "STL"].map((f) => <span key={f} className="tag" style={{ padding: "3px 8px", fontSize: 10 }}>{f}</span>)}</div>
            <input ref={input} type="file" multiple accept=".glb,.gltf,.obj,.fbx,.usdz,.stl,.zip" hidden onChange={(e) => add(e.target.files)} />
          </div>
          <section className="glass col g10" style={{ borderRadius: 22, padding: 20 }}>
            <div className="row between"><div className="col g2"><span className="label-lg">Uploads</span><span className="para-xs t-secondary">{ups.length} files</span></div><button className="para-xs t-body" onClick={() => setUps(ups.filter((u) => u.state !== "Ready"))}>Clear done</button></div>
            {ups.map((u, i) => (
              <div key={u.name + i} className="row g12" style={{ padding: 12, borderRadius: 14, background: "var(--surface-field)" }}>
                <span className="row center" style={{ width: 32, height: 32, borderRadius: 10, background: "var(--surface-strong)" }}><Icon icon={CubeIcon} size={16} /></span>
                <div className="col g6 grow">
                  <div className="row between"><span className="label-sm">{u.name}</span><span className="para-xs t-secondary">{u.state === "Uploading" ? `${(u.size * u.pct / 100).toFixed(1)} MB of ` : ""}{u.size} MB</span></div>
                  <span className="progress" style={{ height: 4 }}><span style={{ width: `${u.pct}%` }} /></span>
                </div>
                <span className={`tag ${u.state === "Ready" ? "success" : u.state === "Uploading" ? "accent" : ""}`}>{u.state === "Uploading" ? `${u.pct}%` : u.state}</span>
                <button className="icon-btn sm" onClick={() => setUps(ups.filter((_, j) => j !== i))} aria-label="Remove">{u.state === "Ready" ? <Icon icon={Delete02Icon} size={16} /> : <Icon icon={Cancel01Icon} size={16} />}</button>
              </div>
            ))}
          </section>
        </div>
        <aside className="col g16" style={{ width: 400, flexShrink: 0 }}>
          <div className="media" style={{ aspectRatio: "1.6", borderRadius: 22 }}><img src="/products/walnut-coffee-table.webp" alt="" /><span className="tag" style={{ position: "absolute", left: 10, top: 10, background: "#0008", color: "#fff" }}>walnut-desk.glb · Preview</span></div>
          <section className="glass col g12" style={{ borderRadius: 22, padding: 20 }}>
            <div className="col g2"><span className="label-lg">Model details</span><span className="para-xs t-secondary">Shown in your library</span></div>
            <label className="col g6"><span className="para-sm t-body">Name</span><span className="input" style={{ height: 42, borderRadius: 12 }}><Icon icon={Edit02Icon} size={16} /><input value={name} onChange={(e) => setName(e.target.value)} /></span></label>
            <label className="col g6"><span className="para-sm t-body">Category</span><span className="input" style={{ height: 42, borderRadius: 12 }}><Icon icon={Table01Icon} size={16} /><select defaultValue="Tables"><option>Seating</option><option>Tables</option><option>Lighting</option><option>Sofas</option><option>Storage</option></select></span></label>
            <span className="para-sm t-body">Model units</span>
            <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{["cm", "m", "in"].map((u) => <button key={u} className={`grow ${unit === u ? "active" : ""}`} style={{ justifyContent: "center" }} onClick={() => setUnit(u)}>{u}</button>)}</div>
            <label className="row between"><span className="col"><span className="label-sm">Ready for AR</span><span className="para-xs t-secondary">Make a USDZ copy for phones</span></span><input type="checkbox" className="toggle" defaultChecked /></label>
            <label className="row between"><span className="col"><span className="label-sm">Share with team</span><span className="para-xs t-secondary">Everyone in your workspace can use it</span></span><input type="checkbox" className="toggle" /></label>
          </section>
          <div className="row g8"><button className="btn btn-secondary btn-lg grow" onClick={() => setSaved("Draft saved")}>Save draft</button><button className="btn btn-primary btn-lg grow" onClick={() => setSaved(`${name} added to your library`)}>Add to library <Icon icon={Add01Icon} size={16} /></button></div>
          {saved && <p className="para-xs t-success" style={{ textAlign: "center" }}>{saved}</p>}
        </aside>
      </div>
    </AppShell>
  );
}
