"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Folder01Icon, FolderAddIcon, FilterHorizontalIcon, SortingDownIcon, GridViewIcon, Menu01Icon, MoreHorizontalIcon,
  Delete02Icon, Cancel01Icon, Calendar03Icon, PaintBoardIcon, Edit02Icon, Copy01Icon, Share08Icon, ArrowLeft01Icon,
} from "@hugeicons/core-free-icons";
import { Icon } from "./Icon";
import { AppShell } from "./AppShell";
import { AssetCard } from "./AssetCard";
import { byId, folders } from "@/lib/data";

type Row = { id: string; name: string; product: string; room: string; edited: string; dims: string; owner: string; status: string; material: string; category: string };
export const allRows: Row[] = [
  { id: "a", name: "Boucle sofa", product: "boucle-sofa", room: "Living room", edited: "Edited 2 h ago", dims: "210 × 92 × 78 cm", owner: "MS", status: "Ready", material: "Oak", category: "Sofas" },
  { id: "b", name: "Walnut coffee table", product: "walnut-coffee-table", room: "Living room", edited: "Edited 5 h ago", dims: "120 × 60 × 38 cm", owner: "AR", status: "Rendering", material: "Walnut", category: "Tables" },
  { id: "c", name: "Brass arc floor lamp", product: "brass-floor-lamp", room: "Lighting", edited: "Yesterday", dims: "168 × 40 × 40 cm", owner: "MS", status: "Ready", material: "Brass", category: "Lighting" },
  { id: "d", name: "Oak dining chair", product: "oak-dining-chair", room: "Dining", edited: "Yesterday", dims: "46 × 52 × 80 cm", owner: "DL", status: "Draft", material: "Oak", category: "Seating" },
  { id: "e", name: "Round dining table", product: "oak-round-table", room: "Dining", edited: "Dec 13", dims: "Ø 140 × 75 cm", owner: "MS", status: "Shared", material: "Walnut", category: "Tables" },
  { id: "f", name: "Leather desk chair", product: "leather-office-chair", room: "Office", edited: "Dec 12", dims: "64 × 64 × 112 cm", owner: "AR", status: "Ready", material: "Leather", category: "Seating" },
  { id: "g", name: "Open oak bookshelf", product: "oak-bookshelf", room: "Living room", edited: "Dec 11", dims: "90 × 34 × 190 cm", owner: "MS", status: "Draft", material: "Walnut", category: "Storage" },
  { id: "h", name: "Ribbed oak sideboard", product: "ribbed-oak-sideboard", room: "Dining", edited: "Dec 10", dims: "180 × 45 × 80 cm", owner: "DL", status: "Ready", material: "Walnut", category: "Storage" },
  { id: "i", name: "Ceramic table lamp", product: "ceramic-table-lamp", room: "Lighting", edited: "Dec 9", dims: "Ø 36 × 52 cm", owner: "MS", status: "Needs review", material: "Linen", category: "Lighting" },
  { id: "j", name: "Brass bar stool", product: "walnut-bar-stool", room: "Kitchen", edited: "Dec 8", dims: "Ø 38 × 75 cm", owner: "AR", status: "Ready", material: "Brass", category: "Seating" },
];

const statusClass: Record<string, string> = { Ready: "success", Rendering: "accent", Shared: "accent", "Needs review": "accent", Draft: "" };

function DeleteModal({ row, onClose, onConfirm }: { row: Row; onClose: () => void; onConfirm: () => void }) {
  return (
    <div className="scrim" onMouseDown={onClose}>
      <div className="modal popover col g16" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal>
        <span className="row center" style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--danger-soft)", color: "var(--danger)" }}><Icon icon={Delete02Icon} size={18} /></span>
        <h2 className="label-lg">Delete “{row.name}”?</h2>
        <p className="para-sm t-body">Shared links stop working right away. You can restore it from Trash for 30 days.</p>
        <div className="row g12" style={{ padding: 10, borderRadius: 14, background: "var(--surface-field)", border: "1px solid var(--border-subtle)" }}>
          <span className="thumb"><img src={byId(row.product).img} alt="" /></span>
          <span className="col"><span className="label-sm">{row.name}</span><span className="para-xs t-secondary">6 versions · 3 renders · 2 exports</span></span>
        </div>
        <label className="row g8 para-xs t-body"><input type="checkbox" className="checkbox" />Also delete exported GLB and USDZ files</label>
        <div className="row g8" style={{ justifyContent: "flex-end" }}>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>Delete project <Icon icon={Delete02Icon} size={16} /></button>
        </div>
      </div>
    </div>
  );
}

function CardMenu({ row, onDelete }: { row: Row; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <button className="icon-btn sm" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOpen(!open); }} aria-label={`More actions for ${row.name}`}><Icon icon={MoreHorizontalIcon} size={18} /></button>
      {open && (
        <div className="popover col" style={{ position: "absolute", right: 0, top: 34, width: 180, padding: 6, zIndex: 20 }} onMouseLeave={() => setOpen(false)}>
          {[[Edit02Icon, "Open in editor", "/editor"], [Copy01Icon, "Duplicate", ""], [Share08Icon, "Share", "/share"]].map(([ic, l, h]) => (
            <Link key={l as string} href={(h as string) || "#"} className="list-row para-sm" style={{ padding: "8px 10px" }}><Icon icon={ic as never} size={16} />{l as string}</Link>
          ))}
          <button className="list-row para-sm t-danger" style={{ padding: "8px 10px" }} onClick={(e) => { e.preventDefault(); setOpen(false); onDelete(); }}><Icon icon={Delete02Icon} size={16} />Delete</button>
        </div>
      )}
    </div>
  );
}

function Filters({ cats, setCats, mats, setMats, stats, setStats, rows, onClear }: {
  cats: string[]; setCats: (v: string[]) => void; mats: string[]; setMats: (v: string[]) => void; stats: string[]; setStats: (v: string[]) => void; rows: Row[]; onClear: () => void;
}) {
  const toggle = (arr: string[], v: string, set: (x: string[]) => void) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const count = (k: keyof Row, v: string) => rows.filter((r) => r[k] === v).length;
  return (
    <aside className="glass col g16" style={{ width: 280, flexShrink: 0, borderRadius: 22, padding: 20, alignSelf: "flex-start" }}>
      <div className="row between"><span className="label-lg">Filters</span><button className="para-xs t-body" onClick={onClear}>Clear all</button></div>
      <div className="col g10">
        <span className="para-xs t-secondary">Category</span>
        {["Tables", "Seating", "Storage", "Lighting"].map((c) => (
          <label key={c} className="row g8 para-sm t-body"><input type="checkbox" className="checkbox" checked={cats.includes(c)} onChange={() => toggle(cats, c, setCats)} /><span className="grow">{c}</span><span className="para-xs t-secondary">{count("category", c)}</span></label>
        ))}
      </div>
      <div className="col g10">
        <span className="para-xs t-secondary">Material</span>
        <div className="row wrap g6">{["Walnut", "Oak", "Marble", "Brass", "Linen"].map((m) => (
          <button key={m} className={`chip sm ${mats.includes(m) ? "active" : ""}`} onClick={() => toggle(mats, m, setMats)}><Icon icon={PaintBoardIcon} size={14} />{m}</button>
        ))}</div>
      </div>
      <div className="col g10">
        <span className="para-xs t-secondary">Status</span>
        {["Ready", "Draft", "Shared"].map((s) => (
          <label key={s} className="row g8 para-sm t-body"><input type="checkbox" className="checkbox" checked={stats.includes(s)} onChange={() => toggle(stats, s, setStats)} /><span className="grow">{s}</span><span className="para-xs t-secondary">{count("status", s)}</span></label>
        ))}
      </div>
      <div className="col g10">
        <span className="para-xs t-secondary">Last edited</span>
        <span className="para-sm t-body">From – to</span>
        <span className="input"><Icon icon={Calendar03Icon} size={18} /><select defaultValue="30"><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="all">Any time</option></select></span>
      </div>
    </aside>
  );
}

export function ProjectsView({ folderId, startFiltered = false }: { folderId?: string; startFiltered?: boolean }) {
  const folder = folders.find((f) => f.id === folderId);
  const [rows, setRows] = useState(allRows);
  const [tab, setTab] = useState("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("Last edited");
  const [showFilters, setShowFilters] = useState(startFiltered);
  const [q, setQ] = useState(startFiltered ? "walnut" : "");
  const [cats, setCats] = useState<string[]>(startFiltered ? ["Tables", "Storage"] : []);
  const [mats, setMats] = useState<string[]>(startFiltered ? ["Walnut"] : []);
  const [stats, setStats] = useState<string[]>(startFiltered ? ["Ready"] : []);
  const [del, setDel] = useState<Row | null>(null);
  const [selected, setSelected] = useState("a");

  const list = useMemo(() => {
    let l = rows;
    if (folder) l = l.filter((r) => r.room === (folder.name === "Living room refresh" ? "Living room" : folder.name) || (folder.id === "lighting" && r.category === "Lighting"));
    if (tab === "Recent") l = l.slice(0, 5);
    if (tab === "Shared with me") l = l.filter((r) => r.owner !== "MS");
    if (tab === "Archived") l = [];
    if (q) l = l.filter((r) => (r.name + r.material + r.category).toLowerCase().includes(q.toLowerCase()));
    if (cats.length) l = l.filter((r) => cats.includes(r.category));
    if (mats.length) l = l.filter((r) => mats.includes(r.material));
    if (stats.length) l = l.filter((r) => stats.includes(r.status));
    if (sort === "Name") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [rows, folder, tab, q, cats, mats, stats, sort]);

  const active = [...cats, ...mats, ...stats];
  const clear = () => { setCats([]); setMats([]); setStats([]); setQ(""); };

  const title = folder ? (
    <div className="row g12">
      <Link href="/projects" className="icon-btn glass" aria-label="Back to projects"><Icon icon={ArrowLeft01Icon} size={18} /></Link>
      <div className="col g2"><h1 className="h4">{folder.name}</h1><p className="para-sm t-secondary">{list.length} projects · Shared with 3 people</p></div>
    </div>
  ) : showFilters ? "Search" : "Projects";

  return (
    <AppShell
      title={title}
      subtitle={folder ? undefined : showFilters ? "Find any project, asset or render" : `${rows.length + 14} projects in ${folders.length} folders`}
      search={false}
      actions={
        <>
          <span className="input pill glass hide-sm" style={{ width: 300 }}><Icon icon={Folder01Icon} size={18} /><input value={q} onChange={(e) => { setQ(e.target.value); if (e.target.value && !showFilters) setShowFilters(true); }} placeholder="Search projects, assets…" /><span className="kbd">⌘K</span></span>
          {!showFilters && (folder ? <Link href="/share" className="btn btn-secondary">Share <Icon icon={Share08Icon} size={16} /></Link> : <button className="btn btn-secondary">New folder <Icon icon={FolderAddIcon} size={16} /></button>)}
          {!showFilters && <Link href="/generate" className="btn btn-primary">New project +</Link>}
        </>
      }
    >
      {folder && (
        <div className="glass row g12 wrap" style={{ borderRadius: 18, padding: "14px 20px" }}>
          <span className="row" style={{ marginRight: 4 }}>{["MS", "AR", "DL"].map((a, i) => <span key={a} className="avatar" style={{ marginLeft: i ? -8 : 0, border: "2px solid var(--bg-canvas)" }}>{a}</span>)}</span>
          <span className="para-sm t-body grow">Mira, Arif and Dina can edit</span>
          {[["Projects", list.length], ["Renders", 23], ["Storage", "1.4 GB"]].map(([l, v]) => <span key={l} className="col" style={{ alignItems: "flex-end", marginLeft: 24 }}><span className="para-xs t-secondary">{l}</span><span className="label-md">{v}</span></span>)}
        </div>
      )}
      <div className="row g24" style={{ alignItems: "flex-start" }}>
        {showFilters && <Filters cats={cats} setCats={setCats} mats={mats} setMats={setMats} stats={stats} setStats={setStats} rows={allRows} onClear={clear} />}
        <div className="col g20 grow">
          {showFilters ? (
            <div className="col g12">
              <div className="row between">
                <div className="col g2"><span className="label-lg">{list.length} result{list.length === 1 ? "" : "s"}{q && ` for “${q}”`}</span><span className="para-xs t-secondary">{active.length ? active.join(", ") : "All categories"} · last 30 days</span></div>
                <div className="row g8">
                  <button className="btn btn-secondary glass" onClick={() => setSort(sort === "Name" ? "Best match" : "Name")}>Sort: {sort === "Name" ? "Name" : "Best match"} <Icon icon={SortingDownIcon} size={16} /></button>
                  <button className="btn btn-ghost" onClick={() => { setShowFilters(false); clear(); }}>Close search</button>
                </div>
              </div>
              {active.length > 0 && <div className="row g8 wrap">{active.map((a) => (
                <button key={a} className="chip sm active" onClick={() => { setCats(cats.filter((x) => x !== a)); setMats(mats.filter((x) => x !== a)); setStats(stats.filter((x) => x !== a)); }}><Icon icon={Cancel01Icon} size={12} />{a}</button>
              ))}</div>}
            </div>
          ) : (
            <div className="row between g12 wrap">
              <div className="segmented glass">{["All", "Recent", "Shared with me", "Archived"].map((t) => <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>)}</div>
              <div className="row g8">
                <button className="btn btn-secondary glass" onClick={() => setShowFilters(true)}>Filter <Icon icon={FilterHorizontalIcon} size={16} /></button>
                <button className="btn btn-secondary glass" onClick={() => setSort(sort === "Name" ? "Last edited" : "Name")}>Sort: {sort} <Icon icon={SortingDownIcon} size={16} /></button>
                <div className="segmented glass" style={{ padding: 3 }}>
                  <button className={view === "grid" ? "active" : ""} onClick={() => setView("grid")} aria-label="Grid view" style={{ padding: "0 10px" }}><Icon icon={GridViewIcon} size={18} /></button>
                  <button className={view === "list" ? "active" : ""} onClick={() => setView("list")} aria-label="List view" style={{ padding: "0 10px" }}><Icon icon={Menu01Icon} size={18} /></button>
                </div>
              </div>
            </div>
          )}

          {!folder && !showFilters && view === "grid" && (
            <div className="grid-3">
              {folders.slice(0, 3).map((f) => (
                <Link key={f.id} href={`/projects/folder/${f.id}`} className="glass row g12" style={{ borderRadius: 18, padding: 16 }}>
                  <span className="row center" style={{ width: 36, height: 36, borderRadius: 12, background: "#f59a5524", color: "var(--icon-accent)" }}><Icon icon={Folder01Icon} size={18} /></span>
                  <span className="col grow"><span className="label-md">{f.name}</span><span className="para-xs t-secondary">{f.count} projects</span></span>
                  <span className="t-secondary"><Icon icon={MoreHorizontalIcon} size={18} /></span>
                </Link>
              ))}
            </div>
          )}
          {!folder && !showFilters && view === "grid" && <div className="col g2"><span className="label-lg">All projects</span><span className="para-xs t-secondary">Sorted by {sort.toLowerCase()}</span></div>}

          {list.length === 0 ? (
            <div className="glass col center g8" style={{ borderRadius: 22, padding: 60, textAlign: "center" }}>
              <span className="label-lg">Nothing here yet</span>
              <span className="para-sm t-secondary">{tab === "Archived" ? "Archived projects show up here." : "Try a different search or clear the filters."}</span>
              <button className="btn btn-secondary" onClick={() => { clear(); setTab("All"); }}>Reset</button>
            </div>
          ) : view === "grid" || showFilters ? (
            <div className={showFilters ? "grid-4" : "grid-5"}>
              {list.map((r) => (
                <div key={r.id} style={{ position: "relative" }} onMouseDown={() => setSelected(r.id)}>
                  <AssetCard img={byId(r.product).img} title={r.name} meta={`${showFilters ? r.category : r.room} · ${showFilters ? r.material : r.edited.replace("Edited ", "Edited ")}`} href={`/editor?product=${r.product}`} selected={!showFilters && selected === r.id} />
                  <div style={{ position: "absolute", top: 14, right: 14 }}><CardMenu row={r} onDelete={() => setDel(r)} /></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass" style={{ borderRadius: 18, padding: "4px 8px", overflowX: "auto" }}>
              <table className="table">
                <thead><tr><th>Name</th><th>Size</th><th>Last edited</th><th>Owner</th><th>Status</th><th /></tr></thead>
                <tbody>
                  {list.map((r) => (
                    <tr key={r.id}>
                      <td><Link href={`/editor?product=${r.product}`} className="row g12"><span className="thumb" style={{ width: 36, height: 36, borderRadius: 10 }}><img src={byId(r.product).img} alt="" /></span><span className="col"><span className="label-sm t-primary">{r.name}</span><span className="para-xs t-secondary">{r.room}</span></span></Link></td>
                      <td className="para-sm">{r.dims}</td>
                      <td className="para-sm">{r.edited.replace("Edited ", "")}</td>
                      <td><span className="avatar">{r.owner}</span></td>
                      <td><span className={`tag ${statusClass[r.status]}`}>{r.status}</span></td>
                      <td style={{ width: 40 }}><CardMenu row={r} onDelete={() => setDel(r)} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      {del && <DeleteModal row={del} onClose={() => setDel(null)} onConfirm={() => { setRows(rows.filter((r) => r.id !== del.id)); setDel(null); }} />}
    </AppShell>
  );
}
