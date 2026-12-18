"use client";
import Link from "next/link";
import { useState } from "react";
import { Chair01Icon, Table01Icon, Sofa01Icon, Lamp02Icon, Cabinet01Icon, Bookshelf01Icon, FilterHorizontalIcon, SortingDownIcon, ArrowRight01Icon, Upload04Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AppShell, SectionHeader } from "@/components/AppShell";
import { AssetCard } from "@/components/AssetCard";
import { LibraryTabs } from "@/components/library/LibraryTabs";
import { byId } from "@/lib/data";

export const libCats = [
  { id: "seating", n: "Seating", c: "214 pieces", icon: Chair01Icon }, { id: "tables", n: "Tables", c: "162 pieces", icon: Table01Icon },
  { id: "sofas", n: "Sofas", c: "88 pieces", icon: Sofa01Icon }, { id: "lighting", n: "Lighting", c: "231 pieces", icon: Lamp02Icon },
  { id: "storage", n: "Storage", c: "143 pieces", icon: Cabinet01Icon }, { id: "shelving", n: "Shelving", c: "96 pieces", icon: Bookshelf01Icon },
];
const popular = [["oak-dining-chair", "Seating · Japandi"], ["boucle-sofa", "Sofas · 3 seats"], ["brass-floor-lamp", "Lighting · 168 cm"], ["walnut-coffee-table", "Tables · 120 cm"], ["ribbed-oak-sideboard", "Storage · 160 cm"]];
const fresh = [["walnut-bar-stool", "Seating · 75 cm"], ["ceramic-table-lamp", "Lighting · Linen shade"], ["oak-bookshelf", "Shelving · 5 shelves"], ["oak-round-table", "Tables · Seats 6"], ["leather-office-chair", "Seating · Swivel"]];

export default function Catalog() {
  const [sort, setSort] = useState("Popular");
  return (
    <AppShell title="Library" subtitle="1,260 ready-made pieces you can edit" search="Search the library…" actions={<Link href="/library/upload" className="btn btn-primary">Upload model <Icon icon={Upload04Icon} size={16} /></Link>}>
      <div className="row between wrap g12">
        <LibraryTabs active="Catalog" />
        <div className="row g8"><button className="btn btn-secondary glass">Filter <Icon icon={FilterHorizontalIcon} size={16} /></button><button className="btn btn-secondary glass" onClick={() => setSort(sort === "Popular" ? "Newest" : "Popular")}>Sort: {sort} <Icon icon={SortingDownIcon} size={16} /></button></div>
      </div>
      <div className="grid-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(170px,1fr))" }}>
        {libCats.map((c, i) => (
          <Link key={c.id} href={`/library/category/${c.id}`} className="glass row g12" style={{ borderRadius: 18, padding: 14, borderColor: i === 0 ? "var(--accent-400)" : undefined, background: i === 0 ? "#f59a5514" : undefined }}>
            <span className="row center" style={{ width: 36, height: 36, borderRadius: 12, background: i === 0 ? "var(--accent-gradient)" : "var(--surface-strong)", color: i === 0 ? "#0e1012" : undefined }}><Icon icon={c.icon} size={18} /></span>
            <span className="col"><span className="label-sm">{c.n}</span><span className="para-xs t-secondary">{c.c}</span></span>
          </Link>
        ))}
      </div>
      <SectionHeader title="Popular this week" sub="Most added to projects" action={<Link href="/library/category/seating" className="btn btn-ghost btn-sm">See all <Icon icon={ArrowRight01Icon} size={14} /></Link>} />
      <div className="grid-5">{(sort === "Popular" ? popular : fresh).map(([id, m]) => <AssetCard key={id} img={byId(id).img} title={byId(id).name} meta={m} href={`/library/asset/${id}`} />)}</div>
      <SectionHeader title="New this month" sub="Fresh pieces from the studio" action={<Link href="/library/category/tables" className="btn btn-ghost btn-sm">See all <Icon icon={ArrowRight01Icon} size={14} /></Link>} />
      <div className="grid-5">{(sort === "Popular" ? fresh : popular).map(([id, m]) => <AssetCard key={id} img={byId(id).img} title={byId(id).name} meta={m} href={`/library/asset/${id}`} />)}</div>
    </AppShell>
  );
}
