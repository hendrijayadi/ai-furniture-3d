"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft01Icon, FavouriteIcon, Download04Icon, Add01Icon, Globe02Icon, ThreeDViewIcon, RulerIcon, Sun03Icon, SmartPhone01Icon } from "@hugeicons/core-free-icons";
import { Viewport3D, paramsForImg } from "../three";
import { Icon } from "../Icon";
import { AppShell } from "../AppShell";
import { byId, products } from "@/lib/data";

const finishes = [{ n: "Natural oak", c: "#c9a47a", f: "" }, { n: "Smoked oak", c: "#7a5b40", f: "sepia(.3) brightness(.75)" }, { n: "Black", c: "#2a2a2a", f: "grayscale(.7) brightness(.45)" }, { n: "White wash", c: "#e8e2d8", f: "brightness(1.15) saturate(.6)" }];

export function AssetDetail({ id }: { id: string }) {
  const p = byId(id);
  const [fin, setFin] = useState(0);
  const [img, setImg] = useState(0);
  const [fav, setFav] = useState(false);
  const [spin, setSpin] = useState(true);
  const [measure, setMeasure] = useState(false);
  const [day, setDay] = useState(false);
  const [added, setAdded] = useState(false);
  const gallery = [p, ...products.filter((x) => x.category === p.category && x.id !== p.id)].slice(0, 5);
  const finishWood = ["oak", "smoked-oak", "black-ash", "lacquer"][fin];
  const baseModel = paramsForImg(gallery[img].img);
  const model = baseModel && (img === 0 ? { ...baseModel, frame: finishWood, accent: ["coffee", "roundtable", "shelf"].includes(baseModel.kind) ? finishWood : baseModel.accent } : baseModel);
  const pairs = products.filter((x) => x.category !== p.category).slice(0, 3);
  return (
    <AppShell title={<div className="row g12"><Link href="/library" className="icon-btn glass" aria-label="Back"><Icon icon={ArrowLeft01Icon} size={18} /></Link><div className="col g2"><h1 className="h4">{p.name}</h1><p className="para-sm t-secondary">{p.category} · by Forma Studio</p></div></div>}
      search={false} actions={<>
        <button className={`icon-btn glass ${fav ? "t-accent" : ""}`} onClick={() => setFav(!fav)} aria-label="Favourite"><Icon icon={FavouriteIcon} size={18} /></button>
        <Link href="/export" className="btn btn-secondary">Download <Icon icon={Download04Icon} size={16} /></Link>
        <button className="btn btn-primary" onClick={() => setAdded(true)}>{added ? "Added to project" : "Add to project"} <Icon icon={Add01Icon} size={16} /></button>
      </>}>
      <div className="row g20 gen-grid" style={{ alignItems: "flex-start" }}>
        <div className="col g12 grow">
          <div className="media" style={{ aspectRatio: "1.45", borderRadius: 22, border: "1px solid var(--border-tile)" }}>
            {model ? (
              <Viewport3D models={[{ p: model, id: gallery[img].id }]} autoRotate={spin} measure={measure ? "cm" : null} env={day ? "Daylight" : "Studio"} mood={day ? "Natural" : "Studio"} fitPadding={1.15} style={{ position: "absolute", inset: 0 }} />
            ) : <img src={gallery[img].img} alt={p.name} />}
            <div className="glass row g4" style={{ position: "absolute", left: 12, top: 12, padding: 4, borderRadius: 999 }}>
              {([[Globe02Icon, "Auto-rotate", spin, () => setSpin(!spin)], [ThreeDViewIcon, "Open in 3D editor", false, null], [RulerIcon, "Dimensions", measure, () => setMeasure(!measure)], [Sun03Icon, "Daylight", day, () => setDay(!day)]] as const).map(([ic, label, on, fn]) => (
                fn ? <button key={label} title={label} aria-label={label} onClick={fn} className="icon-btn sm" style={on ? { background: "var(--surface-strong)", color: "var(--text-accent)" } : undefined}><Icon icon={ic} size={16} /></button>
                  : <Link key={label} title={label} aria-label={label} href={`/editor?product=${gallery[img].id}`} className="icon-btn sm"><Icon icon={ic} size={16} /></Link>
              ))}
            </div>
            <span className="para-xs t-secondary" style={{ position: "absolute", left: 16, bottom: 12, pointerEvents: "none" }}>Drag to rotate · scroll to zoom</span>
            <Link href="/room/ar" className="btn btn-inverse btn-sm" style={{ position: "absolute", right: 12, top: 12 }}>View in AR <Icon icon={SmartPhone01Icon} size={14} /></Link>
          </div>
          <div className="row g8">{gallery.map((g, i) => <button key={g.id} onClick={() => setImg(i)} className="thumb" style={{ width: 72, height: 56, borderRadius: 12, border: img === i ? "2px solid var(--border-selected)" : "1px solid var(--border-tile)" }}><img src={g.img} alt="" /></button>)}</div>
        </div>
        <aside className="col g16" style={{ width: 400, flexShrink: 0 }}>
          <section className="glass col g12" style={{ borderRadius: 22, padding: 20 }}>
            <div className="row wrap g6">{["Japandi", "Solid oak", p.category, "Ready for AR"].map((t, i) => <span key={t} className={`tag ${i === 3 ? "success" : ""}`}>{t}</span>)}</div>
            <p className="para-sm t-body">A {p.name.toLowerCase()} designed in real-world proportions. Clean joinery, soft edges and a finish that works in pairs or sets.</p>
            {[["Size", p.dims], ["Seat height", p.category === "Seating" ? "45 cm" : "—"], ["Polygons", "32,400"], ["Formats", "GLB, OBJ, FBX, USDZ"], ["License", "Free for personal and client work"]].map(([k, v]) => <div key={k} className="row between para-sm" style={{ paddingTop: 10, borderTop: "1px solid var(--border-subtle)" }}><span className="t-secondary">{k}</span><span className="label-sm">{v}</span></div>)}
          </section>
          <section className="glass col g12" style={{ borderRadius: 22, padding: 20 }}>
            <div className="col g2"><span className="label-lg">Finishes</span><span className="para-xs t-secondary">{finishes.length} options</span></div>
            <div className="row between">{finishes.map((f, i) => <button key={f.n} onClick={() => { setFin(i); setImg(0); }} className="col center g6 para-xs" style={{ color: fin === i ? "var(--text-primary)" : "var(--text-secondary)" }}><span className={`swatch ${fin === i ? "active" : ""}`} style={{ background: f.c, width: 36, height: 36 }} />{f.n}</button>)}</div>
          </section>
          <section className="glass col g12" style={{ borderRadius: 22, padding: 20 }}>
            <span className="label-lg">Goes well with</span>
            <div className="grid-3" style={{ gap: 8 }}>{pairs.map((x) => <Link key={x.id} href={`/library/asset/${x.id}`} className="thumb" style={{ width: "100%", height: 96, borderRadius: 14, border: "1px solid var(--border-tile)" }}><img src={x.img} alt={x.name} /></Link>)}</div>
          </section>
        </aside>
      </div>
    </AppShell>
  );
}
