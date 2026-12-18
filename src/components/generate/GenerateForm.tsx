"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import {
  MagicWand01Icon, RulerIcon, Chair01Icon, Table01Icon, Lamp02Icon, Sofa01Icon, Cabinet01Icon, Bookshelf01Icon,
  ArrowRight01Icon, SparklesIcon, Coins01Icon, CheckmarkCircle02Icon, Clock01Icon, ImageUpload01Icon, Delete02Icon,
  Edit02Icon, Upload04Icon, PencilEdit02Icon,
} from "@hugeicons/core-free-icons";
import { Icon } from "../Icon";
import { AppShell } from "../AppShell";
import { byId } from "@/lib/data";

const catList = [
  { label: "Seating", icon: Chair01Icon }, { label: "Tables", icon: Table01Icon }, { label: "Lighting", icon: Lamp02Icon },
  { label: "Sofas", icon: Sofa01Icon }, { label: "Storage", icon: Cabinet01Icon }, { label: "Shelving", icon: Bookshelf01Icon },
];
const ideas = [
  { cat: "Lighting", text: "A brass arc floor lamp with a linen drum shade", img: "brass-floor-lamp" },
  { cat: "Seating", text: "An oak dining chair with a woven paper cord seat", img: "oak-dining-chair" },
  { cat: "Storage", text: "A ribbed oak sideboard on slim black legs", img: "ribbed-oak-sideboard" },
  { cat: "Lighting", text: "A ceramic table lamp with a pleated shade", img: "ceramic-table-lamp" },
];
const recents = ["walnut-coffee-table", "boucle-sofa", "brass-floor-lamp", "oak-round-table", "walnut-bar-stool"];

function Seg<T extends string | number>({ label, options, value, onChange }: { label: string; options: T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="col g8">
      <span className="para-xs t-secondary">{label}</span>
      <div className="segmented" style={{ background: "var(--surface-field)" }}>
        {options.map((o) => <button key={String(o)} className={o === value ? "active" : ""} onClick={() => onChange(o)}>{o}</button>)}
      </div>
    </div>
  );
}

export function GenTabs({ active }: { active: "Text" | "Image" | "Sketch" }) {
  return (
    <div className="segmented" style={{ background: "var(--surface-field)", alignSelf: "flex-start" }}>
      <Link href="/generate" className={active === "Text" ? "active" : ""}>Text</Link>
      <Link href="/generate/image" className={active === "Image" ? "active" : ""}>Image</Link>
      <Link href="/generate/image?mode=sketch" className={active === "Sketch" ? "active" : ""}>Sketch</Link>
    </div>
  );
}

function Tips({ title, tips }: { title: string; tips: string[] }) {
  return (
    <section className="glass col g12" style={{ borderRadius: 22, padding: 20 }}>
      <span className="label-lg">{title}</span>
      {tips.map((t) => <span key={t} className="row g8 para-sm t-body"><span className="t-success"><Icon icon={CheckmarkCircle02Icon} size={16} /></span>{t}</span>)}
    </section>
  );
}

export function TextGenerate() {
  const router = useRouter();
  const sp = useSearchParams();
  const [prompt, setPrompt] = useState(sp.get("prompt") ?? "A low walnut coffee table with soft rounded corners, tapered legs and a slim lower shelf for magazines.");
  const [cat, setCat] = useState("Tables");
  const [quality, setQuality] = useState<"Draft" | "Standard" | "High">("Standard");
  const [vars, setVars] = useState<1 | 2 | 4>(4);
  const [out, setOut] = useState<"Mesh" | "Mesh + textures">("Mesh + textures");
  const cost = { Draft: 2, Standard: 5, High: 10 }[quality] * vars;
  const go = () => router.push(`/generate/run?prompt=${encodeURIComponent(prompt)}&cat=${cat}&q=${quality}&v=${vars}`);
  return (
    <AppShell title="Generate" subtitle="Turn a sentence into a 3D model" actions={<Link href="/projects" className="btn btn-ghost">History <Icon icon={Clock01Icon} size={16} /></Link>}>
      <div className="row g20 gen-grid" style={{ alignItems: "stretch" }}>
        <section className="glass col g20 grow" style={{ borderRadius: 22, padding: 24 }}>
          <GenTabs active="Text" />
          <div className="col g12">
            <span className="label-md">Describe your piece</span>
            <div className="col g12" style={{ borderRadius: 18, border: "1px solid var(--accent-400)", background: "var(--surface-field)", padding: 16 }}>
              <textarea value={prompt} onChange={(e) => setPrompt(e.target.value.slice(0, 400))} rows={4} className="para-md" style={{ background: "none", border: 0, outline: "none", resize: "none", color: "var(--text-primary)" }} aria-label="Prompt" />
              <div className="row g8">
                <button className="chip sm" onClick={() => setPrompt(prompt.replace(/\.$/, "") + ", in solid walnut with an oiled matte finish.")}><Icon icon={MagicWand01Icon} size={14} />Enhance prompt</button>
                <button className="chip sm" onClick={() => setPrompt(prompt.replace(/\.$/, "") + ", about 120 × 60 × 38 cm.")}><Icon icon={RulerIcon} size={14} />Add size</button>
                <span className="grow" /><span className="para-xs t-secondary">{prompt.length} / 400</span>
              </div>
            </div>
          </div>
          <div className="col g12">
            <span className="label-md">Category</span>
            <div className="row wrap g8">{catList.map((c) => <button key={c.label} className={`chip ${cat === c.label ? "active" : ""}`} onClick={() => setCat(c.label)}><Icon icon={c.icon} size={16} />{c.label}</button>)}</div>
          </div>
          <div className="row wrap g20">
            <Seg label="Quality" options={["Draft", "Standard", "High"] as const as unknown as ("Draft" | "Standard" | "High")[]} value={quality} onChange={setQuality} />
            <Seg label="Variations" options={[1, 2, 4] as (1 | 2 | 4)[]} value={vars} onChange={setVars} />
            <Seg label="Output" options={["Mesh", "Mesh + textures"] as ("Mesh" | "Mesh + textures")[]} value={out} onChange={setOut} />
          </div>
          <div className="col g12">
            <div className="row between"><div className="col g2"><span className="label-md">Recent generations</span><span className="para-xs t-secondary">Pick one to reuse its prompt</span></div><Link href="/projects" className="btn btn-ghost btn-sm">See all <Icon icon={ArrowRight01Icon} size={14} /></Link></div>
            <div className="grid-5">{recents.map((r) => (
              <button key={r} className="media" style={{ aspectRatio: "1.1", border: "1px solid var(--border-tile)" }} onClick={() => setPrompt(`A ${byId(r).name.toLowerCase()} in the same proportions, with a refined finish.`)}><img src={byId(r).img} alt={byId(r).name} /></button>
            ))}</div>
          </div>
          <span className="grow" />
          <div className="row between">
            <span className="row g8 para-xs t-secondary"><span className="t-accent"><Icon icon={Coins01Icon} size={16} /></span>Uses {cost} credits · 1,240 left</span>
            <button className="btn btn-primary btn-lg" onClick={go} disabled={prompt.trim().length < 8}>Generate <Icon icon={SparklesIcon} size={18} /></button>
          </div>
        </section>
        <aside className="col g20" style={{ width: 400, flexShrink: 0 }}>
          <section className="glass col g12" style={{ borderRadius: 22, padding: 20 }}>
            <div className="col g2"><span className="label-lg">Prompt ideas</span><span className="para-xs t-secondary">Tap one to use it</span></div>
            {ideas.map((i) => (
              <button key={i.text} className="list-row" style={{ textAlign: "left", alignItems: "flex-start", padding: 8 }} onClick={() => { setPrompt(i.text); setCat(i.cat); }}>
                <span className="thumb"><img src={byId(i.img).img} alt="" /></span>
                <span className="col g2"><span className="label-xs t-accent">{i.cat}</span><span className="para-sm t-body">{i.text}</span></span>
              </button>
            ))}
          </section>
          <Tips title="Better prompts" tips={["Name the wood, fabric or metal", "Give rough sizes in centimetres", "Describe one piece per prompt"]} />
          <Link href="/generate/styles" className="glass row g12" style={{ borderRadius: 22, padding: 16 }}>
            <span className="t-accent"><Icon icon={SparklesIcon} /></span><span className="col grow"><span className="label-sm">Style &amp; materials</span><span className="para-xs t-secondary">Japandi · Light oak · Cream boucle</span></span><Icon icon={ArrowRight01Icon} size={16} />
          </Link>
        </aside>
      </div>
    </AppShell>
  );
}

export function ImageGenerate() {
  const router = useRouter();
  const sp = useSearchParams();
  const sketch = sp.get("mode") === "sketch";
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [file, setFile] = useState<{ name: string; size: string; url: string } | null>({ name: "armchair-living-room.jpg", size: "2.4 MB · 3024 × 4032", url: "/products/linen-lounge-chair.webp" });
  const [detail, setDetail] = useState("");
  const pick = (f?: File) => { if (f) setFile({ name: f.name, size: `${(f.size / 1e6).toFixed(1)} MB`, url: URL.createObjectURL(f) }); };
  return (
    <AppShell title="Generate" subtitle={sketch ? "Turn a sketch into a 3D model" : "Turn a photo into a 3D model"} actions={<Link href="/projects" className="btn btn-ghost">History <Icon icon={Clock01Icon} size={16} /></Link>}>
      <div className="row g20 gen-grid" style={{ alignItems: "stretch" }}>
        <section className="glass col g20 grow" style={{ borderRadius: 22, padding: 24, minHeight: 760 }}>
          <GenTabs active={sketch ? "Sketch" : "Image"} />
          <div className={`dropzone col center g12 ${over ? "over" : ""}`} style={{ padding: "48px 24px", textAlign: "center" }}
            onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files[0]); }}>
            <span className="empty-icon" style={{ width: 48, height: 48, background: "var(--surface-strong)" }}><Icon icon={sketch ? PencilEdit02Icon : ImageUpload01Icon} /></span>
            <span className="label-lg">{sketch ? "Drop a sketch of your piece" : "Drop a photo of your piece"}</span>
            <span className="para-sm t-secondary" style={{ maxWidth: 320 }}>PNG or JPG up to 20 MB. One item on a plain background works best.</span>
            <button className="btn btn-secondary" onClick={() => input.current?.click()}>Browse files <Icon icon={Upload04Icon} size={16} /></button>
            <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => pick(e.target.files?.[0])} />
          </div>
          {file && (
            <div className="row g12" style={{ padding: 10, borderRadius: 16, background: "var(--surface-field)", border: "1px solid var(--border-subtle)" }}>
              <span className="thumb"><img src={file.url} alt="" /></span>
              <span className="col grow"><span className="label-sm">{file.name}</span><span className="para-xs t-secondary">{file.size}</span></span>
              <span className="tag success">Background removed</span>
              <button className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} onClick={() => setFile(null)} aria-label="Remove file"><Icon icon={Delete02Icon} size={16} /></button>
            </div>
          )}
          <label className="col g8"><span className="para-sm t-body">Add detail (optional)</span>
            <span className="input"><Icon icon={Edit02Icon} size={16} /><input value={detail} onChange={(e) => setDetail(e.target.value)} placeholder="Make it in light oak with cream boucle" /></span>
          </label>
          <span className="grow" />
          <div className="row between">
            <span className="row g8 para-xs t-secondary"><span className="t-accent"><Icon icon={Coins01Icon} size={16} /></span>Uses 25 credits · 1,240 left</span>
            <button className="btn btn-primary btn-lg" disabled={!file} onClick={() => router.push(`/generate/run?prompt=${encodeURIComponent(detail || "A lounge armchair from my photo")}&cat=Seating&from=photo`)}>Generate from {sketch ? "sketch" : "photo"} <Icon icon={SparklesIcon} size={18} /></button>
          </div>
        </section>
        <aside className="col g20" style={{ width: 400, flexShrink: 0 }}>
          <section className="glass col g12" style={{ borderRadius: 22, padding: 20 }}>
            <div className="row between"><span className="label-lg">What we see</span>{file && <span className="tag accent">Armchair</span>}</div>
            <div className="media" style={{ aspectRatio: "1.15" }}>{file ? <img src={file.url} alt="" /> : <div className="row center para-sm t-secondary" style={{ height: "100%" }}>Upload a photo to preview</div>}</div>
            <div className="col g10" style={{ marginTop: 6 }}>
              {[["Detected", file ? "Lounge armchair" : "—"], ["Estimated size", file ? "78 × 82 × 90 cm" : "—"], ["Materials", file ? "Fabric, wood" : "—"]].map(([k, v]) => (
                <div key={k} className="row between para-sm" style={{ paddingTop: 10, borderTop: "1px solid var(--border-subtle)" }}><span className="t-secondary">{k}</span><span className="label-sm">{v}</span></div>
              ))}
            </div>
          </section>
          <Tips title="Photo tips" tips={["Show the whole piece in frame", "Use soft, even light", "Shoot at eye level, slightly from the side"]} />
        </aside>
      </div>
    </AppShell>
  );
}
