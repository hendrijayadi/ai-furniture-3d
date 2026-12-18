"use client";
import { useState } from "react";
import { Upload04Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SettingsShell, Card, Field } from "@/components/settings/SettingsShell";

export default function Bug() {
  const [area, setArea] = useState("3D editor");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [sent, setSent] = useState(false);
  const [file, setFile] = useState<string | null>(null);
  return (
    <SettingsShell title="Report a bug" subtitle="Tell us what went wrong and we'll look into it">
      {sent ? (
        <Card title="Thanks, we got it">
          <p className="para-sm t-secondary row g8"><span style={{ color: "var(--success)" }}><Icon icon={Tick02Icon} size={18} /></span>Report #4821 was sent. We’ll email you when there’s an update.</p>
          <div><button className="btn btn-secondary" onClick={() => { setSent(false); setTitle(""); setDesc(""); setFile(null); }}>Report another</button></div>
        </Card>
      ) : (
        <Card>
          <form className="col g12" onSubmit={(e) => { e.preventDefault(); if (title && desc) setSent(true); }}>
            <Field label="Where did it happen?">
              <div className="row g8 wrap">{["3D editor", "AI generate", "Room builder", "Render", "Export", "Other"].map((a) => <button type="button" key={a} className={`chip ${area === a ? "active" : ""}`} onClick={() => setArea(a)}>{a}</button>)}</div>
            </Field>
            <Field label="Short title"><span className="input"><input placeholder="e.g. Material panel closes when I pick walnut" value={title} onChange={(e) => setTitle(e.target.value)} /></span></Field>
            <Field label="What happened?" hint="Steps to reproduce help a lot"><span className="input area"><textarea placeholder={"1. Open a model\n2. …"} value={desc} onChange={(e) => setDesc(e.target.value)} /></span></Field>
            <label className="dropzone col g8 center" style={{ padding: 24, cursor: "pointer" }}>
              <Icon icon={Upload04Icon} size={20} />
              <span className="para-sm t-body">{file ?? "Add a screenshot or screen recording"}</span>
              <span className="para-xs t-secondary">PNG, JPG or MP4 up to 50 MB</span>
              <input type="file" hidden accept="image/*,video/mp4" onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)} />
            </label>
            <label className="row g8 para-xs t-body"><input type="checkbox" className="checkbox" defaultChecked /> Include browser and device details</label>
            <div><button className="btn btn-primary" disabled={!title || !desc}>Send report</button></div>
          </form>
        </Card>
      )}
    </SettingsShell>
  );
}
