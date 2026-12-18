"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft01Icon, SortingDownIcon, Upload04Icon } from "@hugeicons/core-free-icons";
import { Icon } from "../Icon";
import { AppShell } from "../AppShell";
import { AssetCard } from "../AssetCard";
import { products } from "@/lib/data";

const map: Record<string, string[]> = { seating: ["Seating"], tables: ["Tables"], sofas: ["Sofas", "Seating"], lighting: ["Lighting"], storage: ["Storage"], shelving: ["Storage"] };
const subs: Record<string, string[]> = { seating: ["All", "Dining chairs", "Lounge chairs", "Stools", "Office"], tables: ["All", "Coffee", "Dining", "Side"], sofas: ["All", "2-seat", "3-seat", "Sectional"], lighting: ["All", "Floor", "Table", "Pendant"], storage: ["All", "Sideboards", "Cabinets"], shelving: ["All", "Bookcases", "Wall shelves"] };

export function CategoryView({ cat }: { cat: string }) {
  const name = cat[0].toUpperCase() + cat.slice(1);
  const [sub, setSub] = useState("All");
  const [style, setStyle] = useState<string | null>(null);
  const [sort, setSort] = useState("Popular");
  const list = useMemo(() => {
    let l = products.filter((p) => map[cat]?.includes(p.category));
    if (sub === "Dining chairs") l = l.filter((p) => /dining/i.test(p.name));
    if (sub === "Lounge chairs") l = l.filter((p) => /lounge/i.test(p.name));
    if (sub === "Stools") l = l.filter((p) => /stool/i.test(p.name));
    if (sub === "Office") l = l.filter((p) => /desk/i.test(p.name));
    if (style) l = l.filter((p) => p.meta.toLowerCase().includes(style.toLowerCase()) || p.name.toLowerCase().includes(style.toLowerCase()));
    if (sort === "A–Z") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [cat, sub, style, sort]);
  return (
    <AppShell title={<div className="row g12"><Link href="/library" className="icon-btn glass" aria-label="Back"><Icon icon={ArrowLeft01Icon} size={18} /></Link><div className="col g2"><h1 className="h4">{name}</h1><p className="para-sm t-secondary">{list.length * 18 + 4} pieces · Library</p></div></div>}
      search={`Search ${cat}…`} actions={<Link href="/library/upload" className="btn btn-primary">Upload model <Icon icon={Upload04Icon} size={16} /></Link>}>
      <div className="row between wrap g12">
        <div className="segmented glass">{(subs[cat] ?? ["All"]).map((s) => <button key={s} className={sub === s ? "active" : ""} onClick={() => setSub(s)}>{s}</button>)}</div>
        <div className="row g8">
          {["Oak", "Walnut", "Linen"].map((s) => <button key={s} className={`chip ${style === s ? "active" : ""}`} onClick={() => setStyle(style === s ? null : s)}>{s}</button>)}
          <button className="btn btn-secondary glass" onClick={() => setSort(sort === "Popular" ? "A–Z" : "Popular")}>Sort: {sort} <Icon icon={SortingDownIcon} size={16} /></button>
        </div>
      </div>
      {list.length ? <div className="grid-5">{list.map((p) => <AssetCard key={p.id} img={p.img} title={p.name} meta={p.meta} href={`/library/asset/${p.id}`} />)}</div>
        : <div className="glass col center g8" style={{ borderRadius: 22, padding: 60 }}><span className="label-lg">No matches</span><button className="btn btn-secondary" onClick={() => { setSub("All"); setStyle(null); }}>Clear filters</button></div>}
    </AppShell>
  );
}
