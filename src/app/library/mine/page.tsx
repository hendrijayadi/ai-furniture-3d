"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { Upload04Icon, ArrowDown01Icon, SortingDownIcon, ArrowRight01Icon, MoreHorizontalIcon, CubeIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AppShell } from "@/components/AppShell";
import { LibraryTabs } from "@/components/library/LibraryTabs";
import { byId } from "@/lib/data";

const rows = [
  { n: "Reading corner seat", p: "linen-lounge-chair", src: "Generated", fmt: "GLB", size: "18.2 MB", added: "Today" },
  { n: "Walnut coffee table", p: "walnut-coffee-table", src: "Generated", fmt: "GLB, USDZ", size: "12.6 MB", added: "Today" },
  { n: "sofa-final.glb", p: "boucle-sofa", src: "Uploaded", fmt: "GLB", size: "22.4 MB", added: "Yesterday" },
  { n: "Brass arc floor lamp", p: "brass-floor-lamp", src: "Generated", fmt: "OBJ", size: "9.8 MB", added: "Dec 13" },
  { n: "Ribbed oak sideboard", p: "ribbed-oak-sideboard", src: "Generated", fmt: "FBX", size: "15.1 MB", added: "Dec 10" },
  { n: "bookshelf-v2.fbx", p: "oak-bookshelf", src: "Uploaded", fmt: "FBX", size: "26.3 MB", added: "Dec 9" },
];

export default function MyAssets() {
  const [type, setType] = useState("All");
  const shown = rows.filter((r) => type === "All" || r.src === type);
  return (
    <AppShell title="Library" subtitle="Your generated and uploaded models" search="Search my assets…" actions={<Link href="/library/upload" className="btn btn-primary">Upload model <Icon icon={Upload04Icon} size={16} /></Link>}>
      <div className="row between wrap g12">
        <LibraryTabs active="My assets" />
        <div className="row g8"><button className="btn btn-secondary glass" onClick={() => setType(type === "All" ? "Generated" : type === "Generated" ? "Uploaded" : "All")}>Type: {type} <Icon icon={ArrowDown01Icon} size={16} /></button><button className="btn btn-secondary glass">Sort: Newest <Icon icon={SortingDownIcon} size={16} /></button></div>
      </div>
      <div className="grid-3">
        {[["Models", "38", "24 generated, 14 uploaded"], ["Shared with team", "12", "3 people can edit"], ["Used in rooms", "21", "Across 4 rooms"]].map(([l, v, n]) => (
          <div key={l} className="glass col g8" style={{ borderRadius: 18, padding: 20 }}><span className="para-sm t-secondary">{l}</span><span className="h2">{v}</span><span className="para-xs t-accent">{n}</span></div>
        ))}
      </div>
      <div className="glass row g20" style={{ borderRadius: 18, padding: 20 }}>
        <div className="col g8 grow"><span className="para-sm t-secondary">Storage</span><span className="progress"><span style={{ width: "24%" }} /></span></div>
        <span className="label-sm">2.4 GB of 10 GB</span>
        <Link href="/billing" className="btn btn-ghost btn-sm">Manage <Icon icon={ArrowRight01Icon} size={14} /></Link>
      </div>
      <div className="glass" style={{ borderRadius: 18, padding: "4px 8px", overflowX: "auto" }}>
        <table className="table">
          <thead><tr><th>Name</th><th>Source</th><th>Format</th><th>Size</th><th>Added</th><th /></tr></thead>
          <tbody>{shown.map((r) => (
            <tr key={r.n}>
              <td><Link href={`/library/asset/${r.p}`} className="row g12"><span className="thumb" style={{ width: 36, height: 36, borderRadius: 10 }}>{r.src === "Uploaded" ? <span className="row center t-secondary" style={{ height: "100%", background: "var(--surface-strong)" }}><Icon icon={CubeIcon} size={16} /></span> : <img src={byId(r.p).img} alt="" />}</span><span className="label-sm t-primary">{r.n}</span></Link></td>
              <td><span className={`tag ${r.src === "Generated" ? "accent" : ""}`}>{r.src}</span></td>
              <td className="para-sm">{r.fmt}</td><td className="para-sm">{r.size}</td><td className="para-sm">{r.added}</td>
              <td style={{ width: 40 }}><button className="icon-btn sm" aria-label="More"><Icon icon={MoreHorizontalIcon} size={16} /></button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </AppShell>
  );
}
