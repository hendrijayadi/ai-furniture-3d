"use client";
import { useState } from "react";
import { SettingsShell, Card } from "@/components/settings/SettingsShell";

const rows = [
  ["Renders finished", "When a still, spin or video is ready"],
  ["Exports ready", "When a GLB, USDZ or cut list is ready"],
  ["Comments and mentions", "When someone comments on a shared model"],
  ["Project shared with you", "When a teammate invites you"],
  ["Credits running low", "When you have under 50 credits left"],
  ["Product news", "New AI models and features, monthly"],
];

export default function Notifications() {
  const [state, setState] = useState<Record<string, boolean[]>>(Object.fromEntries(rows.map(([n], i) => [n, [true, i < 5, i < 3]])));
  const [quiet, setQuiet] = useState(true);
  const toggle = (n: string, i: number) => setState((s) => ({ ...s, [n]: s[n].map((v, j) => (j === i ? !v : v)) }));
  return (
    <SettingsShell title="Settings" subtitle="Choose what reaches you">
      <Card title="Notifications" sub="Pick a channel for each kind of update">
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead><tr><th>Activity</th><th style={{ width: 90 }}>In app</th><th style={{ width: 90 }}>Email</th><th style={{ width: 90 }}>Push</th></tr></thead>
            <tbody>
              {rows.map(([n, d]) => (
                <tr key={n}>
                  <td><div className="col g2"><span className="label-sm t-primary">{n}</span><span className="para-xs t-secondary">{d}</span></div></td>
                  {[0, 1, 2].map((i) => <td key={i}><input type="checkbox" className="checkbox" checked={state[n][i]} onChange={() => toggle(n, i)} aria-label={`${n} ${["in app", "email", "push"][i]}`} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card title="Quiet hours" sub="Pause push notifications at night" action={<input type="checkbox" className="toggle" checked={quiet} onChange={(e) => setQuiet(e.target.checked)} />}>
        {quiet && (
          <div className="row g12">
            <span className="input" style={{ height: 40, width: 140 }}><input type="time" defaultValue="22:00" /></span>
            <span className="para-sm t-secondary">to</span>
            <span className="input" style={{ height: 40, width: 140 }}><input type="time" defaultValue="07:00" /></span>
          </div>
        )}
      </Card>
    </SettingsShell>
  );
}
