/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { BrandLockup } from "@/components/Brand";
import { Backdrop } from "@/components/Backdrop";

const options = [
  { label: "Seating", body: "Chairs, stools and benches", img: "/products/linen-lounge-chair.webp" },
  { label: "Dining tables", body: "Round, oval and extendable tops", img: "/products/oak-round-table.webp" },
  { label: "Lighting", body: "Floor, table and pendant lamps", img: "/products/ceramic-table-lamp.webp" },
  { label: "Sofas", body: "Two-seaters, sectionals and daybeds", img: "/products/boucle-sofa.webp" },
  { label: "Storage", body: "Sideboards, shelves and cabinets", img: "/products/ribbed-oak-sideboard.webp" },
  { label: "Living tables", body: "Coffee and side tables", img: "/products/walnut-coffee-table.webp" },
];

export default function UseCase() {
  const [sel, setSel] = useState(2);
  return (
    <div className="layer" style={{ minHeight: "100vh", padding: "22px 40px" }}>
      <Backdrop />
      <header className="row between layer">
        <BrandLockup />
        <div className="row g24"><span className="steps"><span className="done" /><span className="done" /><span className="current" /><span /><span /></span><Link href="/home" className="label-sm t-body">Skip for now</Link></div>
      </header>
      <main className="layer col center g32" style={{ padding: "40px 0" }}>
        <div className="col center g12" style={{ textAlign: "center" }}>
          <span className="label-xs t-accent">Step 3 of 5</span>
          <h1 className="h2" style={{ fontSize: 36, lineHeight: "44px" }}>What will you design first?</h1>
          <p className="para-md t-body">We set up the right templates, sizes and materials for you. You can change this any time.</p>
        </div>
        <div className="grid-3" style={{ width: "min(800px,100%)" }}>
          {options.map((o, i) => (
            <button key={o.label} onClick={() => setSel(i)} className="asset-card" style={{ position: "relative", borderColor: sel === i ? "var(--accent-400)" : undefined, boxShadow: sel === i ? "0 0 0 1px var(--accent-400), 0 10px 40px #f59a5522" : undefined }}>
              <div className="media" style={{ aspectRatio: "236/176" }}><img src={o.img} alt="" /></div>
              <div className="col g2" style={{ padding: "4px 6px 6px" }}>
                <span className={`label-md ${sel === i ? "t-accent" : ""}`}>{o.label}</span>
                <span className="para-xs t-secondary">{o.body}</span>
              </div>
              {sel === i && <span className="row center" style={{ position: "absolute", top: 18, right: 18, width: 22, height: 22, borderRadius: 7, background: "var(--accent-gradient)", color: "#0e1012" }}><Icon icon={Tick02Icon} size={14} strokeWidth={2.4} /></span>}
            </button>
          ))}
        </div>
        <div className="col center g16">
          <div className="row g8">
            <Link href="/sign-up" className="btn btn-secondary btn-lg">Back</Link>
            <Link href="/onboarding/tour" className="btn btn-primary btn-lg">Continue with {options[sel].label} <Icon icon={ArrowRight01Icon} size={18} /></Link>
          </div>
          <p className="para-xs t-secondary">You can pick more than one later in Settings</p>
        </div>
      </main>
    </div>
  );
}
