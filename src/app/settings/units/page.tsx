"use client";
import { useState } from "react";
import { SettingsShell, Card, SettingRow } from "@/components/settings/SettingsShell";

function Seg({ opts, value, set }: { opts: string[]; value: string; set: (v: string) => void }) {
  return <div className="segmented glass">{opts.map((o) => <button key={o} className={value === o ? "active" : ""} onClick={() => set(o)}>{o}</button>)}</div>;
}

export default function Units() {
  const [sys, setSys] = useState("Metric");
  const [len, setLen] = useState("cm");
  const [prec, setPrec] = useState("0.1");
  const [cur, setCur] = useState("USD");
  const [snap, setSnap] = useState(true);
  const metric = sys === "Metric";
  const w = metric ? (len === "mm" ? "1,200 mm" : len === "m" ? "1.2 m" : "120 cm") : len === "ft" ? "3.9 ft" : "47.2 in";
  return (
    <SettingsShell title="Settings" subtitle="Measurements and currency">
      <Card title="Measurement">
        <div className="col">
          <SettingRow title="Unit system" sub="Used in the editor, room builder and cut lists"><Seg opts={["Metric", "Imperial"]} value={sys} set={(v) => { setSys(v); setLen(v === "Metric" ? "cm" : "in"); }} /></SettingRow>
          <SettingRow title="Length unit"><Seg opts={metric ? ["mm", "cm", "m"] : ["in", "ft"]} value={len} set={setLen} /></SettingRow>
          <SettingRow title="Precision" sub="Decimal places on dimensions"><Seg opts={["1", "0.1", "0.01"]} value={prec} set={setPrec} /></SettingRow>
          <SettingRow title="Snap to grid" sub={metric ? "Snap every 5 cm when moving" : "Snap every 2 in when moving"} last><input type="checkbox" className="toggle" checked={snap} onChange={(e) => setSnap(e.target.checked)} /></SettingRow>
        </div>
      </Card>
      <Card title="Preview" sub="How a 120 cm walnut coffee table shows up">
        <div className="row g12 wrap">
          {[["Width", w], ["Depth", metric ? (len === "mm" ? "600 mm" : len === "m" ? "0.6 m" : "60 cm") : len === "ft" ? "2.0 ft" : "23.6 in"], ["Height", metric ? (len === "mm" ? "420 mm" : len === "m" ? "0.42 m" : "42 cm") : len === "ft" ? "1.4 ft" : "16.5 in"]].map(([k, v]) => (
            <div key={k} className="col g4 grow" style={{ padding: 16, borderRadius: 14, background: "var(--surface-field)" }}><span className="para-xs t-secondary">{k}</span><span className="label-lg">{v}</span></div>
          ))}
        </div>
      </Card>
      <Card title="Currency" sub="For material cost estimates">
        <SettingRow title="Show prices in" last><Seg opts={["USD", "IDR", "EUR"]} value={cur} set={setCur} /></SettingRow>
      </Card>
    </SettingsShell>
  );
}
