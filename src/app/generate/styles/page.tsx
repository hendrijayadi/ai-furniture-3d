"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AppShell } from "@/components/AppShell";
import { AssetCard } from "@/components/AssetCard";
import { byId } from "@/lib/data";

const styles = [
  { name: "Japandi", body: "Light oak, paper cord, calm lines", img: "oak-dining-chair", tags: ["Living", "Dining"], wood: "Light oak", fabric: "Cream boucle" },
  { name: "Mid-century", body: "Walnut, leather, tapered legs", img: "leather-office-chair", tags: ["Living", "Office"], wood: "Walnut", fabric: "Cognac leather" },
  { name: "Soft modern", body: "Boucle, rounded forms", img: "boucle-sofa", tags: ["Living"], wood: "White oak", fabric: "Cream boucle" },
  { name: "Industrial", body: "Steel, brass, bare wood", img: "walnut-bar-stool", tags: ["Dining", "Office"], wood: "Smoked ash", fabric: "Black leather" },
  { name: "Art deco", body: "Brass, curves, linen", img: "brass-floor-lamp", tags: ["Living"], wood: "Walnut", fabric: "Natural linen" },
  { name: "Minimal", body: "Ceramic, matte, pale tones", img: "ceramic-table-lamp", tags: ["Living", "Dining"], wood: "White oak", fabric: "Natural linen" },
];
const mats = [
  { name: "Walnut", group: "Wood", c: "#5b3a22" }, { name: "Light oak", group: "Wood", c: "#c9a47a" }, { name: "White marble", group: "Stone", c: "#ebe7e1" },
  { name: "Brushed brass", group: "Metal", c: "#b48c3c" }, { name: "Cream boucle", group: "Fabric", c: "#e8dfd0" }, { name: "Black steel", group: "Metal", c: "#2a2a2a" },
];

export default function Styles() {
  const [tab, setTab] = useState("All");
  const [style, setStyle] = useState(0);
  const [sel, setSel] = useState(["Light oak", "Brushed brass", "Cream boucle"]);
  const [useNew, setUseNew] = useState(true);
  const [applied, setApplied] = useState(false);
  const s = styles[style];
  const shown = styles.filter((x) => tab === "All" || x.tags.includes(tab));
  return (
    <AppShell title={<div className="row g12"><Link href="/generate" className="icon-btn glass" aria-label="Back"><Icon icon={ArrowLeft01Icon} size={18} /></Link><div className="col g2"><h1 className="h4">Style &amp; materials</h1><p className="para-sm t-secondary">Pick a look, then fine-tune the materials</p></div></div>} actions={<></>}>
      <div className="row g24 gen-grid" style={{ alignItems: "flex-start" }}>
        <div className="col g20 grow">
          <div className="row between"><div className="col g2"><span className="label-lg">Style</span><span className="para-xs t-secondary">Applied to every new generation</span></div>
            <div className="segmented glass">{["All", "Living", "Dining", "Office"].map((t) => <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>)}</div></div>
          <div className="grid-3">{shown.map((x) => { const i = styles.indexOf(x); return <AssetCard key={x.name} img={byId(x.img).img} title={x.name} meta={x.body} selected={i === style} onClick={() => setStyle(i)} />; })}</div>
          <div className="col g2"><span className="label-lg">Materials</span><span className="para-xs t-secondary">Used when the prompt does not name one</span></div>
          <div className="grid-5" style={{ gridTemplateColumns: "repeat(6, minmax(0,1fr))" }}>
            {mats.map((m) => {
              const on = sel.includes(m.name);
              return (
                <button key={m.name} onClick={() => setSel(on ? sel.filter((x) => x !== m.name) : [...sel, m.name])} className="col g8" style={{ textAlign: "left", padding: 12, borderRadius: 16, border: on ? "1px solid var(--border-selected)" : "1px solid var(--border-tile)", background: on ? "#f59a551a" : "var(--surface-field)" }}>
                  <span style={{ width: 32, height: 32, borderRadius: "50%", background: m.c }} />
                  <span className="col g2" style={{ marginTop: 10 }}><span className="label-sm">{m.name}</span><span className="para-xs t-secondary">{m.group}</span></span>
                </button>
              );
            })}
          </div>
        </div>
        <aside className="glass col g12" style={{ width: 360, flexShrink: 0, borderRadius: 22, padding: 20 }}>
          <div className="col g2"><span className="label-lg">Your mix</span><span className="para-xs t-secondary">{s.name} with {sel.find((x) => x.includes("brass") || x.includes("steel"))?.toLowerCase() ?? "wood"} details</span></div>
          <div className="media" style={{ aspectRatio: "1.25" }}><img src={byId(s.img).img} alt="" /></div>
          {[["Style", s.name], ["Wood", sel.find((x) => ["Walnut", "Light oak"].includes(x)) ?? s.wood], ["Fabric", sel.find((x) => x.includes("boucle")) ?? s.fabric], ["Metal", sel.find((x) => ["Brushed brass", "Black steel"].includes(x)) ?? "None"], ["Finish", "Matte"]].map(([k, v]) => (
            <div key={k} className="row between para-sm"><span className="t-secondary">{k}</span><span className="label-sm">{v}</span></div>
          ))}
          <label className="row between para-sm t-body">Use for new projects<input type="checkbox" className="toggle" checked={useNew} onChange={(e) => setUseNew(e.target.checked)} /></label>
          <Link href="/generate" onClick={() => setApplied(true)} className="btn btn-primary btn-lg btn-block">{applied ? "Applied" : "Apply to prompt"} <Icon icon={CheckmarkCircle02Icon} size={18} /></Link>
        </aside>
      </div>
    </AppShell>
  );
}
