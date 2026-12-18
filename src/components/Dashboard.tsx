"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight01Icon, SparklesIcon, Chair01Icon, Table01Icon, Lamp02Icon, Sofa01Icon, Cabinet01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AppShell, SectionHeader } from "@/components/AppShell";
import { AssetCard } from "@/components/AssetCard";
import { projects, byId, user } from "@/lib/data";

export const cats = [
  { label: "Seating", icon: Chair01Icon, prompt: "A low oak lounge chair with a boucle seat" },
  { label: "Tables", icon: Table01Icon, prompt: "A low walnut coffee table with rounded corners" },
  { label: "Lighting", icon: Lamp02Icon, prompt: "A brass arc floor lamp with a linen shade" },
  { label: "Sofas", icon: Sofa01Icon, prompt: "Compact boucle sofa with oak legs" },
  { label: "Storage", icon: Cabinet01Icon, prompt: "A ribbed oak sideboard on slim legs" },
];

export function CreatePanel({ title = "What are we making today?" }: { title?: string }) {
  const router = useRouter();
  const [cat, setCat] = useState(1);
  const [prompt, setPrompt] = useState(cats[1].prompt);
  return (
    <section className="glass col g16 grow" style={{ borderRadius: 18, padding: 24 }}>
      <span className="label-xs t-accent">Create</span>
      <h2 className="h2">{title}</h2>
      <form className="row g12" style={{ background: "var(--surface-field)", border: "1px solid var(--border-subtle)", borderRadius: 999, padding: "8px 8px 8px 16px" }}
        onSubmit={(e) => { e.preventDefault(); router.push(`/generate?prompt=${encodeURIComponent(prompt)}`); }}>
        <span className="t-accent"><Icon icon={SparklesIcon} /></span>
        <input value={prompt} onChange={(e) => setPrompt(e.target.value)} className="grow para-md" style={{ background: "none", border: 0, outline: "none", color: "var(--text-body)" }} aria-label="Describe a piece" />
        <button className="btn btn-primary" type="submit">Generate <Icon icon={SparklesIcon} size={18} /></button>
      </form>
      <div className="row g8 wrap">
        {cats.map((c, i) => (
          <button key={c.label} className={`chip ${i === cat ? "active" : ""}`} onClick={() => { setCat(i); setPrompt(c.prompt); }}><Icon icon={c.icon} size={16} />{c.label}</button>
        ))}
      </div>
    </section>
  );
}

export function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="glass col g8" style={{ borderRadius: 18, padding: 20 }}>
      <span className="para-sm t-secondary">{label}</span>
      <span className="h2">{value}</span>
      <span className="para-xs t-accent">{note}</span>
    </div>
  );
}

export function DashboardBody() {
  const recent = projects.slice(0, 5);
  return (
    <>
      <div className="row g24 dash-top" style={{ alignItems: "stretch" }}>
        <CreatePanel />
        <div className="col g16" style={{ width: 448, flexShrink: 0 }}>
          <Link href="/billing/usage"><Stat label="Credits left" value="1,240" note="Renews on Jan 1" /></Link>
          <Link href="/projects"><Stat label="Models this month" value="38" note="12 more than November" /></Link>
        </div>
      </div>
      <SectionHeader title="Recent projects" sub="5 of 24 projects" action={<Link href="/projects" className="btn btn-ghost btn-sm">View all <Icon icon={ArrowRight01Icon} size={16} /></Link>} />
      <div className="grid-5">
        {recent.map((p, i) => <AssetCard key={p.id} img={byId(p.product).img} title={p.name} meta={p.edited} href={`/editor?product=${p.product}`} selected={i === 0} />)}
      </div>
      <div className="grid-2">
        <section className="glass col g12" style={{ borderRadius: 18, padding: 20 }}>
          <h2 className="label-lg">Activity</h2>
          {[
            ["AR", "Arif commented on Walnut coffee table", "10 min ago", "/share/comments"],
            ["DL", "Dina shared Boucle sofa with you", "1 h ago", "/share"],
            [user.initials, "You exported Brass arc floor lamp as GLB", "Yesterday", "/export/success"],
          ].map(([a, t, m, h]) => (
            <Link key={t} href={h} className="row g12">
              <span className="avatar">{a}</span>
              <span className="col g2"><span className="para-sm t-body">{t}</span><span className="para-xs t-secondary">{m}</span></span>
            </Link>
          ))}
        </section>
        <section className="glass col g12" style={{ borderRadius: 18, padding: 20 }}>
          <div className="col g4"><h2 className="label-lg">Render queue</h2><p className="para-sm t-secondary">2 renders running</p></div>
          {[["Dining set · 4K still", 72], ["Sofa turntable · 1080p video", 35]].map(([n, v]) => (
            <Link key={n} href="/render/progress" className="col g8">
              <span className="row g12"><span className="para-sm t-secondary grow">{n}</span><span className="label-sm">{v}%</span></span>
              <span className="progress"><span style={{ width: `${v}%` }} /></span>
            </Link>
          ))}
        </section>
      </div>
    </>
  );
}

