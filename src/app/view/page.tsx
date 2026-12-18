"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { Globe02Icon, RulerIcon, Sun03Icon, SmartPhone01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Brand";
import { Backdrop } from "@/components/Backdrop";
import { Stage } from "@/components/Stage";
import { QR } from "@/components/QR";
import { ThemeToggle } from "@/components/Theme";
import { byId } from "@/lib/data";

const items = ["boucle-sofa", "walnut-coffee-table", "brass-floor-lamp", "ribbed-oak-sideboard"];

export default function PublicViewer() {
  const [sel, setSel] = useState(0);
  const [view, setView] = useState("3D view");
  const p = byId(items[sel]);
  return (
    <div className="layer" style={{ minHeight: "100vh", padding: 16, position: "relative" }}>
      <Backdrop />
      <div className="studio" style={{ minHeight: "calc(100vh - 32px)" }}>
        <div className="studio-top">
          <div className="glass row g10" style={{ padding: "6px 16px 6px 6px", borderRadius: 999 }}><Logo size={32} /><span className="col"><span className="label-sm">Living room by Mira Santoso</span><span className="para-xs t-secondary">Shared with Forma Studio · View only</span></span></div>
          <div className="segmented glass">{["3D view", "2D plan"].map((v) => <button key={v} className={view === v ? "active" : ""} onClick={() => setView(v)}>{v}</button>)}</div>
          <div className="row g8"><ThemeToggle /><Link href="/sign-in" className="btn btn-ghost glass">Sign in</Link><Link href="/sign-up" className="btn btn-primary">Make your own <Icon icon={ArrowRight01Icon} size={16} /></Link></div>
        </div>
        <div className="glass float col g8" style={{ right: 0, top: 64, width: 300 }}>
          <div className="col g2" style={{ marginBottom: 4 }}><span className="label-lg">In this room</span><span className="para-xs t-secondary">8 pieces</span></div>
          {items.map((id, i) => <button key={id} onClick={() => setSel(i)} className={`list-row ${sel === i ? "active" : ""}`} style={{ textAlign: "left" }}><span className="thumb" style={{ width: 36, height: 36 }}><img src={byId(id).img} alt="" /></span><span className="col"><span className="label-sm">{byId(id).name}</span><span className="para-xs t-secondary">{byId(id).dims}</span></span></button>)}
          <div className="row g12" style={{ padding: 10, borderRadius: 14, background: "var(--surface-field)", marginTop: 6 }}>
            <div style={{ transform: "scale(.42)", transformOrigin: "top left", width: 80, height: 80 }}><QR /></div>
            <span className="col"><span className="label-sm">See it in your room</span><span className="para-xs t-secondary">Scan with your phone camera to open it in AR</span></span>
          </div>
        </div>
        <div className="studio-center">
          {view === "3D view" ? <Stage img={p.img} alt={p.name} style={{ width: "min(560px,60vw)" }} /> : <div className="glass row center para-sm t-secondary" style={{ width: "min(560px,60vw)", aspectRatio: "5.6/4.05", borderRadius: 8 }}>2D plan · 5.60 × 4.05 m</div>}
        </div>
        <div className="studio-bottom glass">
          <button className="icon-btn" aria-label="Rotate"><Icon icon={Globe02Icon} size={18} /></button>
          <button className="icon-btn" aria-label="Measure"><Icon icon={RulerIcon} size={18} /></button>
          <button className="icon-btn" aria-label="Light"><Icon icon={Sun03Icon} size={18} /></button>
          <Link href="/room/ar" className="btn btn-inverse btn-sm">View in AR <Icon icon={SmartPhone01Icon} size={14} /></Link>
        </div>
        <span className="glass row g6 para-xs t-body" style={{ position: "absolute", left: 0, bottom: 0, padding: "6px 12px", borderRadius: 999 }}><Logo size={18} />Made with Forma Studio</span>
      </div>
    </div>
  );
}
