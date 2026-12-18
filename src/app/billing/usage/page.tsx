"use client";
import Link from "next/link";
import { useState } from "react";
import { SparklesIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SettingsShell, Card } from "@/components/settings/SettingsShell";

const d30 = [8, 14, 6, 22, 18, 4, 2, 12, 26, 16, 10, 30, 20, 6, 3, 14, 18, 24, 12, 8, 4, 16, 22, 28, 10, 6, 12, 18, 9, 4];
const features = [
  ["Text to 3D", "8 credits", "18 runs", "144"],
  ["Photo to 3D", "12 credits", "9 runs", "108"],
  ["4K renders", "4 credits", "14 renders", "56"],
  ["360° spins", "6 credits", "4 spins", "24"],
  ["AI material edits", "2 credits", "10 edits", "20"],
];

export default function Usage() {
  const [range, setRange] = useState<7 | 30>(30);
  const data = range === 7 ? d30.slice(-7) : d30;
  const max = Math.max(...data);
  return (
    <SettingsShell title="Plan & credits" subtitle="What you've used this month" actions={<Link href="/billing" className="btn btn-primary">Upgrade <Icon icon={SparklesIcon} size={16} /></Link>}>
      <div className="grid-3">
        {[["Credits left", "248", "of 600 this month"], ["Used", "352", "+18% vs last month"], ["Renews", "Jan 1", "Free plan · 50 credits"]].map(([l, v, n]) => (
          <div key={l} className="glass panel col g8"><span className="para-sm t-secondary">{l}</span><span className="h2">{v}</span><span className="para-xs t-accent">{n}</span></div>
        ))}
      </div>
      <Card title="Daily use" sub="Credits spent per day" action={<div className="segmented glass">{([7, 30] as const).map((r) => <button key={r} className={range === r ? "active" : ""} onClick={() => setRange(r)}>{r} days</button>)}</div>}>
        <div className="bars" role="img" aria-label={`Daily credit use over the last ${range} days, peak ${max} credits`}>
          {data.map((v, i) => <span key={i} data-v={`${v} credits`} className={v === max ? "hi" : ""} style={{ height: `${(v / max) * 100}%` }} />)}
        </div>
        <div className="row between para-xs t-secondary"><span>{range === 7 ? "Dec 12" : "Nov 19"}</span><span>Today</span></div>
      </Card>
      <Card title="By feature">
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead><tr><th>Feature</th><th>Cost</th><th>Used</th><th style={{ textAlign: "right" }}>Credits</th></tr></thead>
            <tbody>{features.map(([f, c, u, t]) => <tr key={f}><td className="t-primary">{f}</td><td>{c}</td><td>{u}</td><td style={{ textAlign: "right" }} className="t-primary">{t}</td></tr>)}</tbody>
          </table>
        </div>
      </Card>
    </SettingsShell>
  );
}
