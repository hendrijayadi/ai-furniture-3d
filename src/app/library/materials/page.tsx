"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { Add01Icon, ArrowDown01Icon, SortingDownIcon, ArrowRight01Icon, CheckmarkCircle02Icon, MoreHorizontalIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AppShell } from "@/components/AppShell";
import { LibraryTabs } from "@/components/library/LibraryTabs";
import { byId } from "@/lib/data";

const mats = [
  { n: "Natural oak", g: "Wood", f: "Matte", c: "linear-gradient(160deg,#e0b98a,#b98a55)" }, { n: "Smoked walnut", g: "Wood", f: "Satin", c: "linear-gradient(160deg,#7a5238,#3e2615)" },
  { n: "Ivory boucle", g: "Fabric", f: "Textured", c: "linear-gradient(160deg,#f4efe6,#d8cfc0)" }, { n: "Sage linen", g: "Fabric", f: "Woven", c: "linear-gradient(160deg,#a9b89c,#7d8d72)" },
  { n: "Cognac leather", g: "Leather", f: "Aniline", c: "linear-gradient(160deg,#c8743a,#7a3b15)" }, { n: "Brushed brass", g: "Metal", f: "Brushed", c: "linear-gradient(160deg,#f0d38c,#b48a3a)" },
  { n: "Matte black steel", g: "Metal", f: "Powder coat", c: "linear-gradient(160deg,#4a4a4a,#151515)" }, { n: "Carrara marble", g: "Stone", f: "Polished", c: "linear-gradient(160deg,#ffffff,#c9c4bc)" },
  { n: "Travertine", g: "Stone", f: "Honed", c: "linear-gradient(160deg,#eadcc2,#b9a27f)" }, { n: "Terracotta", g: "Stone", f: "Raw", c: "linear-gradient(160deg,#d8794f,#9b4426)" },
  { n: "Smoked glass", g: "Glass", f: "Tinted", c: "linear-gradient(160deg,#6c7177,#2c3035)" }, { n: "Rattan weave", g: "Wood", f: "Woven", c: "linear-gradient(160deg,#e3c286,#b38b55)" },
];
const groups = ["All", "Wood", "Fabric", "Metal", "Stone", "Leather", "Glass"];

export default function Materials() {
  const [g, setG] = useState("All");
  const [sel, setSel] = useState("Natural oak");
  return (
    <AppShell title="Library" subtitle="Finishes you can apply to any model" search="Search materials…" actions={<button className="btn btn-primary">New material <Icon icon={Add01Icon} size={16} /></button>}>
      <div className="row between wrap g12">
        <LibraryTabs active="Materials" />
        <div className="row g8"><button className="btn btn-secondary glass">Finish: Any <Icon icon={ArrowDown01Icon} size={16} /></button><button className="btn btn-secondary glass">Sort: Popular <Icon icon={SortingDownIcon} size={16} /></button></div>
      </div>
      <div className="row wrap g8">{groups.map((x) => <button key={x} className={`chip sm ${g === x ? "active" : ""}`} onClick={() => setG(x)}>{x}</button>)}</div>
      <div className="col g2"><span className="label-lg">Popular finishes</span><span className="para-xs t-secondary">Used most in client rooms</span></div>
      <div className="grid-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(170px,1fr))" }}>
        {mats.filter((m) => g === "All" || m.g === g).map((m) => (
          <button key={m.n} onClick={() => setSel(m.n)} className={`asset-card ${sel === m.n ? "selected" : ""}`}>
            <span style={{ display: "block", height: 110, borderRadius: 14, background: m.c }} />
            <span className="row between" style={{ padding: "0 4px" }}><span className="col"><span className="label-sm">{m.n}</span><span className="para-xs t-secondary">{m.g} · {m.f}</span></span>{sel === m.n ? <span className="t-accent"><Icon icon={CheckmarkCircle02Icon} size={16} /></span> : <span className="t-secondary"><Icon icon={MoreHorizontalIcon} size={16} /></span>}</span>
          </button>
        ))}
      </div>
      <section className="glass col g12" style={{ borderRadius: 22, padding: 20 }}>
        <div className="row between"><div className="col g2"><span className="label-lg">Recently applied</span><span className="para-xs t-secondary">Finishes you used this week</span></div><Link href="/projects" className="btn btn-ghost btn-sm">See all <Icon icon={ArrowRight01Icon} size={14} /></Link></div>
        <div className="grid-4">{[["oak-dining-chair", "Natural oak · Dining room", "#c9a47a"], ["boucle-sofa", "Ivory boucle · Living room", "#efe9df"], ["brass-floor-lamp", "Brushed brass · Living room", "#d4ac5c"], ["leather-office-chair", "Cognac leather · Study", "#b5622c"]].map(([p, m, c]) => (
          <Link key={p} href="/editor?panel=material" className="row g10" style={{ padding: 10, borderRadius: 14, background: "var(--surface-field)" }}>
            <span className="thumb" style={{ width: 40, height: 40 }}><img src={byId(p).img} alt="" /></span>
            <span className="col grow"><span className="label-sm truncate">{byId(p).name}</span><span className="para-xs t-secondary truncate">{m}</span></span>
            <span style={{ width: 14, height: 14, borderRadius: "50%", background: c, flexShrink: 0 }} />
          </Link>
        ))}</div>
      </section>
    </AppShell>
  );
}
