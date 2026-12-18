/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { PlayIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SettingsShell } from "@/components/settings/SettingsShell";

export const metadata = { title: "Tutorials" };

const vids = [
  ["Your first model in 2 minutes", "2:14", "Getting started", "walnut-coffee-table"],
  ["Turn a photo into 3D", "3:40", "AI models", "linen-lounge-chair"],
  ["Swap materials with AI", "2:58", "Editor", "boucle-sofa"],
  ["Build a room to scale", "5:12", "Rooms", "oak-round-table"],
  ["Lighting for better renders", "4:05", "Render", "brass-floor-lamp"],
  ["Export cut lists for makers", "3:21", "Export", "ribbed-oak-sideboard"],
];

export default function Tutorials() {
  return (
    <SettingsShell title="Tutorials" subtitle="Short videos for every step">
      <div className="grid-3">
        {vids.map(([t, d, c, p], i) => (
          <Link key={t} href={i < 2 ? "/generate" : i === 2 ? "/editor?panel=material" : i === 3 ? "/room" : i === 4 ? "/render" : "/export/cutlist"} className="glass col" style={{ borderRadius: 18, overflow: "hidden" }}>
            <div className="media" style={{ position: "relative", aspectRatio: "16/10", background: "var(--surface-field)", display: "grid", placeItems: "center" }}>
              <img src={`/products/${p}.webp`} alt="" style={{ width: "62%", height: "auto" }} />
              <span className="icon-btn" style={{ position: "absolute", width: 44, height: 44, background: "var(--accent-gradient)", color: "#1a0d04" }}><Icon icon={PlayIcon} size={18} /></span>
              <span className="tag" style={{ position: "absolute", right: 10, bottom: 10, padding: "2px 8px" }}>{d}</span>
            </div>
            <div className="col g4" style={{ padding: 14 }}><span className="label-sm">{t}</span><span className="para-xs t-secondary">{c}</span></div>
          </Link>
        ))}
      </div>
    </SettingsShell>
  );
}
