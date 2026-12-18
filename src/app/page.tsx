/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight01Icon, PlayCircleIcon, SparklesIcon, Chair01Icon, Table01Icon, Lamp02Icon, Sofa01Icon, Cabinet01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { BrandLockup } from "@/components/Brand";
import { Backdrop } from "@/components/Backdrop";
import { Stage } from "@/components/Stage";
import { ThemeToggle } from "@/components/Theme";

const cats = [
  { label: "Seating", icon: Chair01Icon, img: "/products/linen-lounge-chair.webp", name: "Oslo lounge chair", spec: ["78 cm tall", "Oak · Boucle", "PBR 4K"], prompt: "A low lounge chair in oak with a boucle seat" },
  { label: "Tables", icon: Table01Icon, img: "/products/walnut-coffee-table.webp", name: "Walnut coffee table", spec: ["120 × 60 cm", "Walnut", "PBR 4K"], prompt: "A low walnut coffee table with rounded corners" },
  { label: "Lighting", icon: Lamp02Icon, img: "/products/brass-floor-lamp.webp", name: "Arc floor lamp", spec: ["168 cm tall", "Brass · Linen", "PBR 4K"], prompt: "A brass arc floor lamp with a linen shade" },
  { label: "Sofas", icon: Sofa01Icon, img: "/products/boucle-sofa.webp", name: "Boucle sofa", spec: ["180 cm wide", "Boucle · Oak", "PBR 4K"], prompt: "Compact boucle sofa with oak legs" },
  { label: "Storage", icon: Cabinet01Icon, img: "/products/ribbed-oak-sideboard.webp", name: "Ribbed sideboard", spec: ["160 cm wide", "White oak", "PBR 4K"], prompt: "A ribbed oak sideboard on slim legs" },
];
const variations = ["/products/brass-floor-lamp.webp", "/products/ceramic-table-lamp.webp", "/products/walnut-coffee-table.webp", "/products/boucle-sofa.webp"];

export default function Welcome() {
  const router = useRouter();
  const [cat, setCat] = useState(2);
  const [prompt, setPrompt] = useState(cats[2].prompt);
  const [variant, setVariant] = useState(0);
  const c = cats[cat];
  const stageImg = variant === 0 ? c.img : variations[variant];
  return (
    <div className="layer" style={{ minHeight: "100vh", padding: "22px 40px 28px", overflow: "hidden" }}>
      <Backdrop focus="right" />
      <header className="row between layer">
        <BrandLockup />
        <div className="row g8">
          <ThemeToggle />
          <div className="glass row g6" style={{ padding: 6, borderRadius: 28 }}>
            <Link href="/sign-in" className="btn btn-ghost">Sign in</Link>
            <Link href="/sign-up" className="btn btn-inverse">Create account</Link>
          </div>
        </div>
      </header>

      <div className="layer welcome-grid">
        <section className="col g32" style={{ maxWidth: 560 }}>
          <span className="glass row g8 label-xs t-body" style={{ alignSelf: "flex-start", padding: "6px 12px", borderRadius: 999 }}>
            <span className="t-accent"><Icon icon={SparklesIcon} size={16} /></span>New · Form Pro 2 model
          </span>
          <div className="col g16">
            <h1 className="display-2">Design furniture in 3D, just by describing it</h1>
            <p className="para-lg t-body">Write one sentence and get a detailed 3D model of a lamp, table, sofa or chair. Change materials, lighting and size, then export it for production.</p>
          </div>
          <div className="row g12 wrap">
            <Link href="/sign-up" className="btn btn-primary btn-lg">Start designing <Icon icon={ArrowRight01Icon} size={18} /></Link>
            <Link href="/help/tutorials" className="btn btn-secondary btn-lg">Watch the demo <Icon icon={PlayCircleIcon} size={18} /></Link>
          </div>
          <div className="col g12">
            <span className="label-xs t-secondary">What you can make</span>
            <div className="row g8 wrap">
              {cats.map((x, i) => (
                <button key={x.label} className={`chip ${i === cat ? "active" : ""}`} onClick={() => { setCat(i); setPrompt(x.prompt); setVariant(0); }}>
                  <Icon icon={x.icon} size={16} />{x.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="welcome-stage hide-sm">
          <Stage img={stageImg} alt={c.name} fit={1.5} style={{ width: "calc(100% - 180px)", maxWidth: 560 }} />
          <div className="glass col g12 welcome-spec" style={{ padding: 16, borderRadius: 28, width: 248 }}>
            <div className="col g2">
              <span className="label-md">{c.name}</span>
              <span className="para-xs t-secondary">Generated in 12 s · 4 variations</span>
            </div>
            <div className="row wrap g8">
              {[c.img, ...variations.slice(1)].map((v, i) => (
                <button key={i} onClick={() => setVariant(i)} style={{ width: 100, height: 100, borderRadius: 18, overflow: "hidden", background: "var(--surface-thumb)", border: i === variant ? "2px solid var(--border-selected)" : "1px solid var(--border-tile)" }}>
                  <img src={v} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </button>
              ))}
            </div>
            <div className="row wrap g6">{c.spec.map((s) => <span key={s} className="tag">{s}</span>)}</div>
          </div>
        </section>
      </div>

      <div className="layer row between welcome-foot">
        <p className="para-xs t-secondary">Used by 2,400 furniture studios and makers</p>
        <form className="glass row g10" style={{ height: 60, padding: "8px 8px 8px 16px", borderRadius: 28, width: "min(560px,100%)" }} onSubmit={(e) => { e.preventDefault(); router.push(`/generate?prompt=${encodeURIComponent(prompt)}`); }}>
          <span className="t-accent"><Icon icon={SparklesIcon} /></span>
          <input value={prompt} onChange={(e) => setPrompt(e.target.value)} className="grow para-sm" style={{ background: "none", border: 0, outline: "none", color: "var(--text-body)" }} aria-label="Describe a piece of furniture" />
          <button className="btn btn-primary" type="submit">Generate <Icon icon={SparklesIcon} size={18} /></button>
        </form>
      </div>
    </div>
  );
}
