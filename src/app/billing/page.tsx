"use client";
import Link from "next/link";
import { useState } from "react";
import { Tick02Icon, SparklesIcon, BubbleChatIcon, ArrowRight01Icon, Coins01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AppShell } from "@/components/AppShell";
import { BackTitle, CreditsPill } from "@/components/settings/SettingsShell";

const plans = [
  { n: "Free", tag: "Your plan", d: "Try the editor and a few AI models", m: 0, y: 0, unit: "forever", f: ["50 credits a month", "3 rooms", "1080p renders", "GLB export"] },
  { n: "Pro", tag: "Most popular", d: "For designers who model every week", m: 20, y: 16, unit: "per month", f: ["600 credits a month", "Unlimited rooms", "4K renders and 360° spins", "All export formats and cut lists", "Share with comments"] },
  { n: "Studio", d: "For teams working with clients", m: 49, y: 39, unit: "per seat a month", f: ["2,000 shared credits", "Team library and roles", "Brand watermark on viewer", "Priority rendering", "Invoice billing"] },
];
const packs = [["200 credits", "$8 one time", ""], ["500 credits", "$18 one time", "Best value"], ["1,500 credits", "$48 one time", ""]];

export default function Plans() {
  const [yearly, setYearly] = useState(true);
  return (
    <AppShell title={<BackTitle title="Plans" sub="Pick the plan that fits how often you design" back="/home" />} search={false} actions={<CreditsPill />}>
      <div className="row between wrap g12">
        <div className="row g12">
          <div className="segmented glass"><button className={!yearly ? "active" : ""} onClick={() => setYearly(false)}>Monthly</button><button className={yearly ? "active" : ""} onClick={() => setYearly(true)}>Yearly</button></div>
          <span className="tag success">Save 20% yearly</span>
        </div>
        <Link href="/billing/usage" className="label-xs t-body row g4">Compare all features <Icon icon={ArrowRight01Icon} size={14} /></Link>
      </div>
      <div className="grid-3" style={{ alignItems: "start" }}>
        {plans.map((p) => {
          const featured = p.n === "Pro";
          const price = yearly ? p.y : p.m;
          return (
            <div key={p.n} className={`glass plan ${featured ? "featured" : ""}`}>
              <div className="row g8"><span className="h4">{p.n}</span>{p.tag && <span className={`tag ${featured ? "accent" : ""}`} style={{ padding: "3px 8px" }}>{p.tag}</span>}</div>
              <p className="para-sm t-secondary">{p.d}</p>
              <div className="row g8" style={{ alignItems: "baseline" }}><span className="price">${price}</span><span className="para-xs t-secondary">{p.unit}{price && yearly ? ", billed yearly" : ""}</span></div>
              {p.n === "Free" && <button className="btn btn-secondary btn-lg btn-block" disabled>Current plan</button>}
              {featured && <Link href={`/billing/checkout?cycle=${yearly ? "yearly" : "monthly"}`} className="btn btn-primary btn-lg btn-block">Upgrade to Pro <Icon icon={SparklesIcon} size={16} /></Link>}
              {p.n === "Studio" && <Link href="/help" className="btn btn-secondary btn-lg btn-block">Talk to us <Icon icon={BubbleChatIcon} size={16} /></Link>}
              <ul>{p.f.map((f) => <li key={f}><Icon icon={Tick02Icon} size={16} />{f}</li>)}</ul>
            </div>
          );
        })}
      </div>
      <section className="glass panel col g16">
        <div className="col g4"><h2 className="label-lg">Need more credits?</h2><p className="para-xs t-secondary">Top up any time. Credits never expire.</p></div>
        <div className="grid-3">
          {packs.map(([n, p, b]) => (
            <div key={n} className="row g12" style={{ padding: 12, borderRadius: 14, background: "var(--surface-field)" }}>
              <span className="row center" style={{ width: 36, height: 36, borderRadius: 50, background: "var(--surface-strong)", color: "var(--icon-accent)" }}><Icon icon={Coins01Icon} size={18} /></span>
              <div className="col grow"><span className="label-sm">{n}</span><span className="para-xs t-secondary">{p}</span></div>
              {b && <span className="tag success" style={{ padding: "3px 8px" }}>{b}</span>}
              <Link href={`/billing/checkout?pack=${n.split(" ")[0].replace(",", "")}`} className="btn btn-secondary btn-sm">Buy</Link>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
