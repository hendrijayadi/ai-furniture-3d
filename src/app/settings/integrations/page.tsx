"use client";
import { useState } from "react";
import { Copy01Icon, Key01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SettingsShell, Card } from "@/components/settings/SettingsShell";

const apps = [
  { n: "Figma", d: "Send renders to frames", c: "#a259ff", l: "F", on: true },
  { n: "Blender", d: "Open models with materials", c: "#e87d0d", l: "B", on: true },
  { n: "SketchUp", d: "Import rooms and walls", c: "#005f9e", l: "S", on: false },
  { n: "Shopify", d: "Publish 3D product views", c: "#5e8e3e", l: "S", on: false },
  { n: "Slack", d: "Get render and comment alerts", c: "#4a154b", l: "#", on: false },
  { n: "Google Drive", d: "Back up exports automatically", c: "#1a73e8", l: "G", on: false },
];

export default function Integrations() {
  const [on, setOn] = useState(apps.map((a) => a.on));
  const [copied, setCopied] = useState(false);
  return (
    <SettingsShell title="Settings" subtitle="Connect the tools you already use">
      <Card title="Apps" sub="Two connected">
        <div className="grid-2" style={{ gap: 12 }}>
          {apps.map((a, i) => (
            <div key={a.n} className="row g12" style={{ padding: 14, borderRadius: 16, background: "var(--surface-field)" }}>
              <span className="int-logo" style={{ background: a.c }}>{a.l}</span>
              <div className="col g2 grow"><span className="label-sm row g8">{a.n}{on[i] && <span className="tag success" style={{ padding: "2px 8px" }}>Connected</span>}</span><span className="para-xs t-secondary">{a.d}</span></div>
              <button className={`btn btn-sm ${on[i] ? "btn-ghost" : "btn-secondary"}`} onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))}>{on[i] ? "Disconnect" : "Connect"}</button>
            </div>
          ))}
        </div>
      </Card>
      <Card title="API access" sub="Generate models from your own tools. Pro and Studio plans." action={<button className="btn btn-secondary btn-sm"><Icon icon={Key01Icon} size={14} /> New key</button>}>
        <div className="row g12">
          <span className="input grow" style={{ height: 44 }}><input readOnly value="fs_live_••••••••••••••••••••3f9a" className="mono" /></span>
          <button className="btn btn-secondary" onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }}><Icon icon={copied ? Tick02Icon : Copy01Icon} size={16} />{copied ? "Copied" : "Copy"}</button>
        </div>
        <p className="para-xs t-secondary">Created Dec 2 · Last used 3 hours ago · 1,204 requests this month</p>
      </Card>
    </SettingsShell>
  );
}
