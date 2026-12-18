"use client";
import { useMemo, useState } from "react";
import { SortingDownIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AppShell } from "@/components/AppShell";
import { AssetCard } from "@/components/AssetCard";
import { products } from "@/lib/data";

const tabs = ["All", "Living room", "Dining", "Bedroom", "Office", "Lighting"];

export default function Templates() {
  const [tab, setTab] = useState("All");
  const [sort, setSort] = useState<"Popular" | "Newest" | "A–Z">("Popular");
  const list = useMemo(() => {
    let l = products.slice(0, 10).filter((p) => tab === "All" || p.meta.startsWith(tab));
    if (sort === "A–Z") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "Newest") l = [...l].reverse();
    return l;
  }, [tab, sort]);
  return (
    <AppShell title="Templates" subtitle="Start from a finished piece and change it with a prompt." search="Search templates…" actions={<></>}>
      <div className="row between g12 wrap">
        <div className="segmented glass">{tabs.map((t) => <button key={t} className={t === tab ? "active" : ""} onClick={() => setTab(t)}>{t}</button>)}</div>
        <button className="btn btn-secondary glass" onClick={() => setSort(sort === "Popular" ? "Newest" : sort === "Newest" ? "A–Z" : "Popular")}>Sort: {sort} <Icon icon={SortingDownIcon} size={16} /></button>
      </div>
      <div className="grid-5">
        {list.map((p) => <AssetCard key={p.id} img={p.img} title={p.name} meta={p.meta} href="/editor" />)}
      </div>
      {list.length === 0 && <p className="para-sm t-secondary" style={{ textAlign: "center", padding: 40 }}>No templates in {tab} yet.</p>}
    </AppShell>
  );
}
