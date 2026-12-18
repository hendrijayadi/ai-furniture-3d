"use client";
import { useState } from "react";
import { SettingsShell, Card, SettingRow } from "@/components/settings/SettingsShell";

function Select({ value, options, onChange }: { value: string; options: string[]; onChange: (v: string) => void }) {
  return <span className="input" style={{ width: 220, height: 40 }}><select value={value} onChange={(e) => onChange(e.target.value)}>{options.map((o) => <option key={o}>{o}</option>)}</select></span>;
}

export default function General() {
  const [lang, setLang] = useState("English");
  const [start, setStart] = useState("Home");
  const [model, setModel] = useState("Forma 3D · Balanced");
  const [autosave, setAutosave] = useState(true);
  const [hints, setHints] = useState(true);
  const [credits, setCredits] = useState(true);
  return (
    <SettingsShell title="Settings" subtitle="Language, startup and defaults">
      <Card title="General">
        <div className="col">
          <SettingRow title="Language" sub="Used across the app and emails"><Select value={lang} options={["English", "Bahasa Indonesia", "Español", "Deutsch"]} onChange={setLang} /></SettingRow>
          <SettingRow title="Open on startup" sub="The first screen after you sign in"><Select value={start} options={["Home", "Projects", "Last opened project"]} onChange={setStart} /></SettingRow>
          <SettingRow title="Time zone" sub="For render queues and activity" last><Select value="(GMT+8) Bali" options={["(GMT+7) Jakarta", "(GMT+8) Bali", "(GMT+0) London"]} onChange={() => {}} /></SettingRow>
        </div>
      </Card>
      <Card title="AI defaults" sub="Applied to new generations">
        <div className="col">
          <SettingRow title="Default model" sub="Quality and speed balance"><Select value={model} options={["Forma 3D · Fast", "Forma 3D · Balanced", "Forma 3D · Detailed"]} onChange={setModel} /></SettingRow>
          <SettingRow title="Variations per prompt" sub="More variations use more credits"><div className="segmented glass">{["2", "4", "6"].map((n) => <button key={n} className={n === "4" ? "active" : ""}>{n}</button>)}</div></SettingRow>
          <SettingRow title="Confirm before spending credits" sub="Ask when a run costs over 20 credits" last><input type="checkbox" className="toggle" checked={credits} onChange={(e) => setCredits(e.target.checked)} /></SettingRow>
        </div>
      </Card>
      <Card title="Editor">
        <div className="col">
          <SettingRow title="Autosave" sub="Save a version every 2 minutes"><input type="checkbox" className="toggle" checked={autosave} onChange={(e) => setAutosave(e.target.checked)} /></SettingRow>
          <SettingRow title="Show tool hints" sub="Tips the first time you use a tool" last><input type="checkbox" className="toggle" checked={hints} onChange={(e) => setHints(e.target.checked)} /></SettingRow>
        </div>
      </Card>
    </SettingsShell>
  );
}
