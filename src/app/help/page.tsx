"use client";
import Link from "next/link";
import { useState } from "react";
import { Search01Icon, PlayIcon, SparklesIcon, FloorPlanIcon, Camera01Icon, Invoice01Icon, LockIcon, ArrowRight01Icon, ArrowUpRight01Icon, BubbleChatIcon, Mail01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SettingsShell } from "@/components/settings/SettingsShell";

const cats = [
  [PlayIcon, "Getting started", 8], [SparklesIcon, "AI models", 14], [FloorPlanIcon, "Rooms and layout", 11],
  [Camera01Icon, "Render and export", 9], [Invoice01Icon, "Plans and billing", 7], [LockIcon, "Account and security", 6],
] as const;
const articles = [
  "Make a model from a photo", "Set the exact size of a room", "Why a render used more credits", "Open a model in AR on iPhone",
  "Export to AR: GLB vs USDZ", "Pick a render quality", "Change your room size after placing furniture", "How credits are counted",
];

export default function Help() {
  const [q, setQ] = useState("");
  const [chat, setChat] = useState(false);
  const found = q ? articles.filter((a) => a.toLowerCase().includes(q.toLowerCase())) : articles.slice(0, 4);
  return (
    <SettingsShell title="Help" subtitle="Guides, answers and support">
      <section className="glass panel-lg col g16 center" style={{ padding: "32px 24px" }}>
        <h2 className="h3">How can we help?</h2>
        <span className="input pill" style={{ maxWidth: 520 }}><Icon icon={Search01Icon} size={18} /><input placeholder='Search for answers, like "export to AR"' value={q} onChange={(e) => setQ(e.target.value)} /><span className="kbd">⌘K</span></span>
        <div className="row g8 wrap center">{["Room size", "Credits", "GLB vs USDZ", "Render quality"].map((c) => <button key={c} className="chip sm glass" onClick={() => setQ(({ "Room size": "room", Credits: "credits", "GLB vs USDZ": "GLB", "Render quality": "render" } as Record<string, string>)[c])}>{c}</button>)}</div>
      </section>
      {!q && (
        <div className="grid-3">
          {cats.map(([ic, n, c]) => (
            <Link key={n} href="/help/tutorials" className="glass row g12" style={{ borderRadius: 16, padding: 14 }}>
              <span className="row center" style={{ width: 36, height: 36, borderRadius: 10, background: "var(--surface-strong)", color: "var(--icon-accent)" }}><Icon icon={ic} size={18} /></span>
              <span className="col grow"><span className="label-sm">{n}</span><span className="para-xs t-secondary">{c} articles</span></span>
              <Icon icon={ArrowRight01Icon} size={16} />
            </Link>
          ))}
        </div>
      )}
      <div className="row g16 wrap" style={{ alignItems: "stretch" }}>
        <section className="glass panel col g8" style={{ flex: "2 1 380px" }}>
          <h2 className="label-lg" style={{ marginBottom: 6 }}>{q ? `Results for “${q}”` : "Popular articles"}</h2>
          {found.length ? found.map((a) => <Link key={a} href="/help/tutorials" className="row between para-sm t-body" style={{ padding: "6px 0" }}>{a}<Icon icon={ArrowUpRight01Icon} size={16} /></Link>)
            : <p className="para-sm t-secondary">No articles match. Try different words or ask us in chat.</p>}
        </section>
        <section className="glass panel col g12" style={{ flex: "1 1 260px" }}>
          <div className="col g4"><h2 className="label-lg">Still need help?</h2><p className="para-xs t-secondary">We reply within one working day</p></div>
          <button className="btn btn-primary btn-block" onClick={() => setChat(true)}>Chat with support <Icon icon={BubbleChatIcon} size={16} /></button>
          <a href="mailto:support@formastudio.co" className="btn btn-secondary btn-block">Email us <Icon icon={Mail01Icon} size={16} /></a>
          {chat && <p className="para-xs t-accent">Chat opened. Dina from support will be with you in about 3 minutes.</p>}
        </section>
      </div>
    </SettingsShell>
  );
}
