"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Camera01Icon, Sun03Icon, Moon02Icon, PlayIcon, PauseIcon, Image01Icon, Video01Icon, SmartPhone01Icon, Hourglass,
  Download04Icon, MoreHorizontalIcon, ArrowDown01Icon, SortingDownIcon, Globe02Icon, Add01Icon,
} from "@hugeicons/core-free-icons";
import { Icon } from "../Icon";
import { StudioShell, Float, KV } from "../StudioShell";
import { AppShell } from "../AppShell";
import { Stage } from "../Stage";
import { PipelineTabs } from "./PipelineTabs";
import { byId } from "@/lib/data";

export type RenderStep = "preview" | "settings" | "progress" | "gallery";

const scenes = [
  { n: "Studio", c: "linear-gradient(160deg,#3a2c22,#15100c)", icon: Sun03Icon }, { n: "Daylight", c: "linear-gradient(160deg,#efe3cf,#c7b79c)", icon: Sun03Icon },
  { n: "Golden hour", c: "linear-gradient(160deg,#e48b4a,#8a3f17)", icon: Sun03Icon }, { n: "Evening", c: "linear-gradient(160deg,#2c3552,#121726)", icon: Moon02Icon },
];

function Slider({ label, value, set, display }: { label: string; value: number; set: (n: number) => void; display: string }) {
  return (
    <div className="col g6"><div className="row between para-sm"><span className="t-body">{label}</span><span className="label-sm">{display}</span></div><input type="range" className="range" value={value} onChange={(e) => set(+e.target.value)} /></div>
  );
}

function Gallery() {
  const [tab, setTab] = useState("All");
  const items = [
    { n: "Living room · Sofa set", d: "Today 14:12", p: "boucle-sofa", t: "4K", k: "Stills" }, { n: "Dining room · Table set", d: "Today 09:40", p: "oak-round-table", t: "4K", k: "Stills" },
    { n: "Hallway · Sideboard", d: "Yesterday", p: "ribbed-oak-sideboard", t: "360°", k: "360 spins" }, { n: "Reading corner", d: "Dec 14", p: "brass-floor-lamp", t: "2K", k: "Stills" },
    { n: "Study · Bookshelf wall", d: "Dec 13", p: "oak-bookshelf", t: "360°", k: "360 spins" }, { n: "Study · Desk set", d: "Dec 12", p: "leather-office-chair", t: "2K", k: "Videos" },
  ];
  const [sel, setSel] = useState(0);
  return (
    <AppShell title="Renders" subtitle="24 stills and spins from your rooms" search="Search renders…" actions={<Link href="/render/settings" className="btn btn-primary">New render <Icon icon={Camera01Icon} size={16} /></Link>}>
      <div className="row between wrap g12">
        <div className="segmented glass">{["All", "Stills", "360 spins", "Videos"].map((t) => <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>)}</div>
        <div className="row g8"><button className="btn btn-secondary glass">Room: All <Icon icon={ArrowDown01Icon} size={16} /></button><button className="btn btn-secondary glass">Sort: Newest <Icon icon={SortingDownIcon} size={16} /></button></div>
      </div>
      <div className="grid-3">{items.filter((i) => tab === "All" || i.k === tab).map((it, i) => (
        <div key={it.n} className={`asset-card ${sel === i ? "selected" : ""}`} onClick={() => setSel(i)} style={{ cursor: "pointer" }}>
          <div className="media" style={{ aspectRatio: "1.6" }}><img src={byId(it.p).img} alt={it.n} /><span className="tag" style={{ position: "absolute", left: 10, top: 10, background: "#0009", color: "#fff", padding: "3px 8px" }}>{it.t}</span>{it.t === "360°" && <span className="row center" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 40, height: 40, borderRadius: "50%", background: "#0007", color: "#fff" }}><Icon icon={Globe02Icon} size={18} /></span>}</div>
          <div className="row between" style={{ padding: "0 4px" }}><span className="col"><span className="label-sm">{it.n}</span><span className="para-xs t-secondary">{it.d}</span></span><span className="row g6"><Link href="/export/success" className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Download"><Icon icon={Download04Icon} size={14} /></Link><button className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="More"><Icon icon={MoreHorizontalIcon} size={14} /></button></span></div>
        </div>
      ))}</div>
    </AppShell>
  );
}

export function RenderView({ step }: { step: RenderStep }) {
  const router = useRouter();
  const [scene, setScene] = useState(0);
  const [softness, setSoftness] = useState(70);
  const [reflection, setReflection] = useState(true);
  const [dims, setDims] = useState(false);
  const [cam, setCam] = useState("Orbit");
  const [lens, setLens] = useState(45);
  const [height, setHeight] = useState(55);
  const [speed, setSpeed] = useState(35);
  const [auto, setAuto] = useState(true);
  const [angle, setAngle] = useState(216);
  const [playing, setPlaying] = useState(true);
  const [output, setOutput] = useState("Still");
  const [res, setRes] = useState("4K");
  const [ratio, setRatio] = useState("16:9");
  const [quality, setQuality] = useState("High");
  const [samples, setSamples] = useState(70);
  const [pct, setPct] = useState(12);

  useEffect(() => {
    if (step !== "preview" || !playing || !auto) return;
    const id = setInterval(() => setAngle((a) => (a + 2) % 360), 60);
    return () => clearInterval(id);
  }, [step, playing, auto]);
  useEffect(() => {
    if (step !== "progress") return;
    const id = setInterval(() => setPct((p) => { if (p >= 100) { clearInterval(id); router.push("/render/gallery"); return 100; } return p + 1.5; }), 160);
    return () => clearInterval(id);
  }, [step, router]);

  if (step === "gallery") return <Gallery />;

  const resPx: Record<string, string> = { "1080p": "1920 × 1080", "2K": "2560 × 1440", "4K": "3840 × 2160" };
  const cost = { Draft: 4, Standard: 8, High: 12 }[quality] ?? 12;
  const sceneFilter = ["", "brightness(1.12) saturate(.9)", "sepia(.35) saturate(1.3) brightness(1.02)", "brightness(.6) hue-rotate(-12deg)"][scene];

  if (step === "preview") {
    return (
      <StudioShell title="Living room · Sofa set" sub="Preview" back="/editor" right={<Link href="/render/settings" className="btn btn-primary">Render <Icon icon={Camera01Icon} size={16} /></Link>}>
        <PipelineTabs active="Preview" />
        <Float style={{ left: 0, top: 64, width: 280 }} className="col g12">
          <div className="col g2"><span className="label-lg">Scene</span><span className="para-xs t-secondary">Light and backdrop</span></div>
          <div className="grid-2" style={{ gap: 8 }}>{scenes.map((s, i) => (
            <button key={s.n} onClick={() => setScene(i)} className="col g4" style={{ textAlign: "left" }}>
              <span className="row" style={{ height: 64, borderRadius: 12, background: s.c, padding: 8, alignItems: "flex-end", border: scene === i ? "2px solid var(--accent-400)" : "1px solid var(--border-tile)", color: i === 1 ? "#1c140e" : "#fff" }}><Icon icon={s.icon} size={14} /></span>
              <span className="para-xs t-body">{s.n}</span>
            </button>
          ))}</div>
          <Slider label="Shadow softness" value={softness} set={setSoftness} display={softness > 60 ? "Soft" : softness > 30 ? "Medium" : "Hard"} />
          <label className="row between para-sm t-body">Floor reflection<input type="checkbox" className="toggle" checked={reflection} onChange={(e) => setReflection(e.target.checked)} /></label>
          <label className="row between para-sm t-body">Show dimensions<input type="checkbox" className="toggle" checked={dims} onChange={(e) => setDims(e.target.checked)} /></label>
        </Float>
        <Float style={{ right: 0, top: 64, width: 280 }} className="col g12">
          <div className="col g2"><span className="label-lg">Camera</span><span className="para-xs t-secondary">How the item is framed</span></div>
          <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{["Orbit", "Front", "Side", "Top"].map((c) => <button key={c} className={`grow ${cam === c ? "active" : ""}`} style={{ height: 30, padding: 0, justifyContent: "center" }} onClick={() => setCam(c)}>{c}</button>)}</div>
          <Slider label="Lens" value={lens} set={setLens} display={`${Math.round(24 + lens * 0.6)} mm`} />
          <Slider label="Camera height" value={height} set={setHeight} display={`${(0.4 + height / 70).toFixed(1)} m`} />
          <Slider label="Spin speed" value={speed} set={setSpeed} display={`${Math.round(16 - speed / 10)} s per turn`} />
          <label className="row between"><span className="col"><span className="label-sm">Auto-rotate</span><span className="para-xs t-secondary">Spins until you drag</span></span><input type="checkbox" className="toggle" checked={auto} onChange={(e) => setAuto(e.target.checked)} /></label>
        </Float>
        <div className="studio-center">
          <div className="col center g8">
            <Stage img={byId("boucle-sofa").img} spin={false} style={{ width: "min(540px,58vw)", filter: sceneFilter || undefined, transform: `scale(${0.85 + lens / 400}) ${cam === "Top" ? "perspective(800px) rotateX(25deg)" : ""}`, transition: "filter .3s, transform .3s" }} />
            <span className="glass para-xs t-body" style={{ padding: "4px 12px", borderRadius: 999 }}>Boucle sofa · {dims ? "224 × 80 × 78 cm · Seat 42 cm" : "224 × 80 × 78 cm"}</span>
          </div>
        </div>
        <div className="studio-bottom glass" style={{ width: "min(560px, 60%)" }}>
          <button className="logo" style={{ width: 36, height: 36 }} onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}><Icon icon={playing ? PauseIcon : PlayIcon} size={16} /></button>
          <span className="para-sm t-body">Turntable</span>
          <input type="range" className="range grow" min={0} max={359} value={angle} onChange={(e) => { setAngle(+e.target.value); setPlaying(false); }} aria-label="Turntable angle" />
          <span className="label-sm" style={{ width: 36 }}>{angle}°</span>
          <button className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Screenshot"><Icon icon={Image01Icon} size={16} /></button>
          <Link href="/room/ar" className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="AR"><Icon icon={SmartPhone01Icon} size={16} /></Link>
          <Link href="/render/settings" className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Render"><Icon icon={Camera01Icon} size={16} /></Link>
        </div>
      </StudioShell>
    );
  }

  if (step === "settings") {
    return (
      <StudioShell title="Dining room · Table set" sub="Render settings" back="/render">
        <PipelineTabs active="Render" />
        <Float style={{ left: 0, top: 64, width: 280 }} className="col g12">
          <div className="col g2"><span className="label-lg">Output</span><span className="para-xs t-secondary">What you get</span></div>
          <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{["Still", "360 spin", "Video"].map((c) => <button key={c} className={`grow ${output === c ? "active" : ""}`} style={{ height: 32, padding: 0, justifyContent: "center" }} onClick={() => setOutput(c)}>{c}</button>)}</div>
          <span className="para-xs t-secondary">Resolution</span>
          <div className="row g6">{["1080p", "2K", "4K"].map((r) => <button key={r} className={`chip sm ${res === r ? "active" : ""}`} onClick={() => setRes(r)}><Icon icon={Image01Icon} size={12} />{r}</button>)}</div>
          <span className="para-xs t-secondary">Aspect ratio</span>
          <div className="row wrap g6">{["16:9", "4:3", "1:1", "9:16"].map((r) => <button key={r} className={`chip sm ${ratio === r ? "active" : ""}`} onClick={() => setRatio(r)}>{r}</button>)}</div>
          <KV k="Size" v={ratio === "16:9" ? resPx[res] : ratio === "1:1" ? resPx[res].split(" × ")[1] + " × " + resPx[res].split(" × ")[1] : ratio === "9:16" ? resPx[res].split(" × ").reverse().join(" × ") : `${Math.round(+resPx[res].split(" × ")[1] * 4 / 3)} × ${resPx[res].split(" × ")[1]}`} />
          <KV k="Format" v={output === "Video" ? "MP4, H.264" : output === "360 spin" ? "72 frames, WebP" : "PNG, 16-bit"} />
        </Float>
        <Float style={{ right: 0, top: 64, width: 280 }} className="col g12">
          <div className="col g2"><span className="label-lg">Quality</span><span className="para-xs t-secondary">Sharper takes longer</span></div>
          <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{["Draft", "Standard", "High"].map((c) => <button key={c} className={`grow ${quality === c ? "active" : ""}`} style={{ height: 32, padding: 0, justifyContent: "center" }} onClick={() => setQuality(c)}>{c}</button>)}</div>
          <Slider label="Light samples" value={samples} set={setSamples} display={String(Math.round(64 + samples * 6.4))} />
          <label className="row between"><span className="col"><span className="label-sm">Denoise</span><span className="para-xs t-secondary">Cleaner shadows</span></span><input type="checkbox" className="toggle" defaultChecked /></label>
          <label className="row between"><span className="col"><span className="label-sm">Transparent background</span><span className="para-xs t-secondary">For cut-out product shots</span></span><input type="checkbox" className="toggle" /></label>
          <div className="divider" />
          <KV k="Estimated time" v={quality === "High" ? "About 2 min" : quality === "Standard" ? "About 50 s" : "About 15 s"} />
          <KV k="Cost" v={`${cost} credits`} accent />
          <KV k="Your balance" v="248 credits" />
          <Link href="/render/progress" className="btn btn-primary btn-lg btn-block">Start render <Icon icon={Camera01Icon} size={16} /></Link>
        </Float>
        <div className="studio-center"><Stage img={byId("oak-round-table").img} style={{ width: "min(520px,56vw)" }} /></div>
      </StudioShell>
    );
  }

  const pass = pct < 33 ? 1 : pct < 66 ? 2 : 3;
  return (
    <StudioShell title="Dining room · Table set" sub="Rendering" back="/render/settings">
      <PipelineTabs active="Render" />
      <Float style={{ left: 0, top: 64, width: 280 }} className="col g10">
        <div className="col g2"><span className="label-lg">Render queue</span><span className="para-xs t-secondary">3 jobs</span></div>
        {[["oak-round-table", "Table set", "4K still", `${Math.round(pct)}%`, "accent"], ["boucle-sofa", "Sofa set", "360 spin · 2K", "Queued", ""], ["brass-floor-lamp", "Reading nook", "2K still", "Done", "success"]].map(([p, n, d, s, c]) => (
          <div key={n} className="row g10" style={{ padding: 8, borderRadius: 12, background: "var(--surface-field)" }}><span className="thumb" style={{ width: 36, height: 36 }}><img src={byId(p).img} alt="" /></span><span className="col grow"><span className="label-sm">{n}</span><span className="para-xs t-secondary">{d}</span></span><span className={`tag ${c}`} style={{ padding: "3px 8px" }}>{s}</span></div>
        ))}
      </Float>
      <Float style={{ right: 0, top: 64, width: 280 }} className="col g10">
        <span className="label-lg">Details</span>
        <KV k="Resolution" v="3840 × 2160" /><KV k="Quality" v="High" /><KV k="Light samples" v="512" /><KV k="Denoise" v="On" /><KV k="Started" v="10:42" /><KV k="Cost" v="12 credits" />
      </Float>
      <div className="studio-center">
        <div style={{ position: "relative", width: "min(520px, 56vw)" }}>
          <Stage img={byId("oak-round-table").img} spin={false} style={{ width: "100%", opacity: 0.2 + pct / 150, filter: `blur(${Math.max(0, 6 - pct / 16)}px)` }} />
          <div className="popover col center g12" style={{ position: "absolute", left: "50%", top: "38%", transform: "translate(-50%,-50%)", width: 400, padding: 24, textAlign: "center" }}>
            <span className="row center pulse" style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--surface-strong)", color: "var(--icon-accent)" }}><Icon icon={Hourglass} size={20} /></span>
            <span className="label-lg">Rendering your 4K still</span>
            <p className="para-sm t-secondary">You can keep editing. We will let you know when it is ready.</p>
            <div className="col g6 w-full">
              <div className="row between para-xs"><span className="t-body">Pass {pass} of 3 · {["Geometry", "Lighting", "Denoise"][pass - 1]}</span><span className="label-xs">{Math.round(pct)}%</span></div>
              <span className="progress"><span style={{ width: `${pct}%` }} /></span>
              <span className="para-xs t-secondary" style={{ textAlign: "left" }}>About {Math.max(1, Math.round((100 - pct) / 40))} min left</span>
            </div>
            <div className="row g8"><Link href="/render/settings" className="btn btn-secondary">Cancel render</Link><Link href="/home" className="btn btn-ghost">Run in background</Link></div>
          </div>
        </div>
      </div>
    </StudioShell>
  );
}
