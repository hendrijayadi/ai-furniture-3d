"use client";
import { useEffect, useState } from "react";
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SettingsShell, Card, SettingRow } from "@/components/settings/SettingsShell";
import { useTheme, accents, setAccent } from "@/components/Theme";

function Preview({ mode }: { mode: "dark" | "light" | "system" }) {
  const dark = { bg: "#1a1715", sq: "#2e2926" };
  const light = { bg: "#f2f0ec", sq: "#ffffff" };
  const c = mode === "light" ? light : dark;
  return (
    <div className="theme-prev" style={{ background: mode === "system" ? `linear-gradient(90deg, ${dark.bg} 50%, ${light.bg} 50%)` : c.bg }}>
      <span className="sq" style={{ background: c.sq }} />
      <span className="ci" />
      <span className="bar" />
    </div>
  );
}

export default function Appearance() {
  const { theme, setTheme } = useTheme();
  const [system, setSystem] = useState(false);
  const [accent, setA] = useState("amber");
  const [density, setDensity] = useState("Comfortable");
  const [motion, setMotion] = useState(false);
  const [grid, setGrid] = useState(true);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- read the saved accent after hydration
  useEffect(() => { setA(document.documentElement.dataset.accent || "amber"); }, []);
  const pick = (m: "dark" | "light" | "system") => {
    if (m === "system") {
      setSystem(true);
      setTheme(window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    } else { setSystem(false); setTheme(m); }
  };
  const cur = system ? "system" : theme;
  return (
    <SettingsShell title="Settings" subtitle="How Forma Studio looks">
      <Card title="Theme">
        <div className="grid-3">
          {([["dark", "Dark"], ["light", "Light"], ["system", "Match system"]] as const).map(([m, l]) => (
            <button key={m} className={`theme-card ${cur === m ? "active" : ""}`} onClick={() => pick(m)}>
              <Preview mode={m} />
              <span className="row between label-sm" style={{ padding: "0 6px" }}>{l}{cur === m && <span className="t-accent"><Icon icon={CheckmarkCircle02Icon} size={16} /></span>}</span>
            </button>
          ))}
        </div>
      </Card>
      <Card title="Accent color" sub="Used for buttons and selection">
        <div className="row g20 wrap">
          {accents.map((a) => (
            <button key={a.id} className="col g6 center" onClick={() => { setA(a.id); setAccent(a.id); }}>
              <span className={`accent-dot ${accent === a.id ? "active" : ""}`} style={{ background: a.color }} />
              <span className={`para-xs ${accent === a.id ? "t-primary" : "t-secondary"}`}>{a.label}</span>
            </button>
          ))}
        </div>
      </Card>
      <Card title="Interface">
        <div className="col">
          <SettingRow title="Density" sub="Space between items in panels">
            <div className="segmented glass">{["Comfortable", "Compact"].map((d) => <button key={d} className={density === d ? "active" : ""} onClick={() => setDensity(d)}>{d}</button>)}</div>
          </SettingRow>
          <SettingRow title="Reduce motion" sub="Fewer animations in the viewport"><input type="checkbox" className="toggle" checked={motion} onChange={(e) => setMotion(e.target.checked)} /></SettingRow>
          <SettingRow title="Show floor grid" sub="Grid under models in 3D view" last><input type="checkbox" className="toggle" checked={grid} onChange={(e) => setGrid(e.target.checked)} /></SettingRow>
        </div>
      </Card>
    </SettingsShell>
  );
}
