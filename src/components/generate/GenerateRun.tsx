"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Edit02Icon, SparklesIcon, CheckmarkCircle02Icon, Loading03Icon, Layers01Icon, Cancel01Icon, MagicWand01Icon, RefreshIcon,
  ArrowUpRight01Icon, Globe02Icon, Tag01Icon, FavouriteIcon, FolderAddIcon, Download04Icon, Alert02Icon, CustomerSupportIcon,
  Undo02Icon, Delete02Icon, Coins01Icon,
} from "@hugeicons/core-free-icons";
import { paramsForImg, type Params } from "../three";
import { applyPrompt } from "../three/ai";
import { Icon } from "../Icon";
import { StudioShell, Float, KV } from "../StudioShell";
import { Stage } from "../Stage";
import { byId } from "@/lib/data";

const steps = [
  { t: "Reading your prompt", d: "Tables · walnut · 120 cm" },
  { t: "Blocking out the shape", d: "4 silhouettes" },
  { t: "Sculpting details", d: "Legs, edges, lower shelf" },
  { t: "Applying materials", d: "Oiled walnut, PBR" },
  { t: "Baking textures", d: "4K maps" },
];
const variationsByCat: Record<string, string[]> = {
  Seating: ["linen-lounge-chair", "boucle-sofa", "oak-dining-chair", "leather-office-chair"],
  Tables: ["walnut-coffee-table", "oak-round-table", "ribbed-oak-sideboard", "walnut-bar-stool"],
  Lighting: ["brass-floor-lamp", "ceramic-table-lamp", "walnut-coffee-table", "boucle-sofa"],
  Sofas: ["boucle-sofa", "linen-lounge-chair", "green-lounge-chair", "oak-dining-chair"],
  Storage: ["ribbed-oak-sideboard", "oak-bookshelf", "walnut-coffee-table", "oak-round-table"],
  Shelving: ["oak-bookshelf", "ribbed-oak-sideboard", "walnut-coffee-table", "oak-round-table"],
};
const quick = ["Thinner legs", "Darker wood", "Lower back", "Add armrests", "Wider seat"];

type Phase = "generating" | "results" | "refine" | "failed" | "credits";

function PromptPanel({ prompt, cat, style = "Japandi", quality, vars, credits, warn, children }: { prompt: string; cat: string; style?: string; quality?: string; vars?: string; credits: React.ReactNode; warn?: string; children?: React.ReactNode }) {
  return (
    <Float style={{ left: 0, top: 64, width: 300 }} className="col g12">
      <div className="row between"><span className="label-lg">Prompt</span><Link href={`/generate?prompt=${encodeURIComponent(prompt)}`} className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Edit prompt"><Icon icon={Edit02Icon} size={16} /></Link></div>
      <div className="quote para-sm t-body">{prompt}</div>
      <KV k="Category" v={cat} />
      <KV k="Style" v={style} />
      {quality && <KV k="Quality" v={quality} />}
      {vars && <KV k="Variations" v={vars} />}
      <KV k="Credits" v={credits} accent={typeof credits === "string" && credits.includes("reserved")} />
      {warn && <div className="row g8 label-xs" style={{ padding: "10px 12px", borderRadius: 12, background: "#f5b04a1f", color: "#f5b04a" }}><Icon icon={Alert02Icon} size={16} />{warn}</div>}
      {children}
    </Float>
  );
}

export function GenerateRun() {
  const sp = useSearchParams();
  const router = useRouter();
  const prompt = sp.get("prompt") ?? "A low walnut coffee table with soft rounded corners, tapered legs and a slim lower shelf for magazines.";
  const cat = sp.get("cat") ?? "Tables";
  const quality = sp.get("q") ?? "Standard";
  const vars = sp.get("v") ?? "4";
  const multi = /\b(and|with)\b.*\b(six|chairs|sideboard|set)\b/i.test(prompt) && /\b(table|chairs)\b/i.test(prompt) && /chairs/i.test(prompt);
  const noCredits = sp.get("credits") === "0";
  const [phase, setPhase] = useState<Phase>(noCredits ? "credits" : "generating");
  const [pct, setPct] = useState(4);
  const [variant, setVariant] = useState(0);
  const [bg, setBg] = useState(false);
  const [refine, setRefine] = useState("Make the legs thinner and use a darker walnut for the frame.");
  const [strength, setStrength] = useState(40);
  const [versions, setVersions] = useState([{ n: 1, d: "First result · 9 min ago" }]);
  const [activeVersion, setActiveVersion] = useState(1);
  const [regen, setRegen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [vparams, setVparams] = useState<Record<string, Params>>({});
  const vlist = variationsByCat[cat] ?? variationsByCat.Tables;
  const hero = byId(vlist[variant]);
  const title = prompt.length > 34 ? hero.name : prompt;

  useEffect(() => {
    if (phase !== "generating") return;
    const id = setInterval(() => setPct((p) => {
      if (multi && p >= 38) { clearInterval(id); setPhase("failed"); return p; }
      if (p >= 100) { clearInterval(id); setPhase("results"); return 100; }
      return Math.min(100, p + 3 + Math.random() * 4);
    }), 220);
    return () => clearInterval(id);
  }, [phase, multi]);

  useEffect(() => {
    if (!regen) return;
    const t = setTimeout(() => {
      setRegen(false);
      setVersions((v) => [{ n: v.length + 1, d: `${refine.split(" ").slice(0, 3).join(" ")} · now` }, ...v.map((x, i) => (i === 0 ? { ...x, d: x.d.replace("now", "4 min ago") } : x))]);
      const n = versions.length + 1;
      const base = vparams[`${hero.id}:${activeVersion}`] ?? paramsForImg(hero.img);
      if (base) setVparams((m) => ({ ...m, [`${hero.id}:${n}`]: applyPrompt(base, refine, strength).next }));
      setActiveVersion(n);
    }, 1800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [regen, refine, versions.length]);

  const stepIdx = Math.min(4, Math.floor(pct / 20));

  if (phase === "failed" || phase === "credits") {
    const credits = phase === "credits";
    return (
      <StudioShell title="Dining set" sub={credits ? "Not enough credits" : "Generation stopped"} back="/generate">
        <PromptPanel prompt={prompt} cat={cat} style="Mid-century" credits="0" warn={credits ? "Needs 4 credits · 1 left" : "Asks for 3 pieces at once"} />
        <div className="studio-center">
          <div style={{ position: "relative", width: "min(560px, 80vw)" }}>
            <Stage img={byId("oak-round-table").img} spin={false} style={{ width: "100%", opacity: 0.18, filter: "blur(2px)" }} />
            <div className="popover col center g12" style={{ position: "absolute", left: "50%", top: "40%", transform: "translate(-50%,-50%)", width: 420, padding: 24, textAlign: "center" }}>
              <span className="row center" style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--danger-soft)", color: "var(--danger)" }}><Icon icon={Alert02Icon} size={20} /></span>
              <span className="label-lg">{credits ? "You’re out of credits" : "We could not build this piece"}</span>
              <p className="para-sm t-secondary">{credits ? "This set needs 4 credits and you have 1 left. Top up or upgrade to keep designing. Your prompt is saved." : "The prompt describes a table, six chairs and a sideboard. Try one piece per prompt, like “a round walnut dining table for six”."}</p>
              <span className="tag success">{credits ? "Prompt saved" : "No credits were used"}</span>
              <div className="row g8">
                {credits ? <>
                  <Link href="/billing/checkout?pack=50" className="btn btn-secondary">Buy 50 credits <Icon icon={Coins01Icon} size={16} /></Link>
                  <Link href="/billing" className="btn btn-primary">Upgrade to Pro <Icon icon={RefreshIcon} size={16} /></Link>
                </> : <>
                  <Link href={`/generate?prompt=${encodeURIComponent(prompt)}`} className="btn btn-secondary">Edit prompt <Icon icon={Edit02Icon} size={16} /></Link>
                  <button className="btn btn-primary" onClick={() => router.push(`/generate/run?prompt=${encodeURIComponent("A round walnut dining table for six")}&cat=Tables`)}>Try with the table only <Icon icon={RefreshIcon} size={16} /></button>
                </>}
              </div>
            </div>
          </div>
        </div>
        <div className="studio-bottom glass">
          <Link href={credits ? "/billing" : "/help"} className="btn btn-ghost">{credits ? "Compare plans" : "Contact support"} <Icon icon={CustomerSupportIcon} size={16} /></Link>
        </div>
      </StudioShell>
    );
  }

  if (phase === "generating") {
    return (
      <StudioShell title={title} sub={`Generating · ${vars} variations`} back="/generate">
        <PromptPanel prompt={prompt} cat={cat} quality={quality} vars={vars} credits={`${Number(vars) * 5} reserved`} />
        <Float style={{ right: 0, top: 64, width: 280 }} className="col g12">
          <div className="col g2"><span className="label-lg">Progress</span><span className="para-xs t-secondary">Step {stepIdx + 1} of 5</span></div>
          {steps.map((s, i) => (
            <div key={s.t} className="row g10" style={{ alignItems: "flex-start", opacity: i > stepIdx ? 0.45 : 1 }}>
              <span className={i < stepIdx ? "t-success" : i === stepIdx ? "t-accent" : "t-secondary"} style={{ marginTop: 2 }}>
                {i < stepIdx ? <Icon icon={CheckmarkCircle02Icon} size={18} /> : i === stepIdx ? <span className="spinner" style={{ width: 16, height: 16, display: "block" }} /> : <span style={{ display: "block", width: 6, height: 6, margin: 6, borderRadius: 3, background: "var(--text-secondary)" }} />}
              </span>
              <span className="col"><span className="label-sm">{s.t}</span>{i <= stepIdx && <span className="para-xs t-secondary">{s.d}</span>}</span>
            </div>
          ))}
        </Float>
        <div className="studio-center">
          <div style={{ position: "relative", width: "min(560px, 80vw)" }}>
            <Stage img={hero.img} spin={false} style={{ width: "100%", opacity: 0.12 + pct / 300, filter: `blur(${Math.max(0, 8 - pct / 12)}px)` }} />
            <div className="popover col center g12" style={{ position: "absolute", left: "50%", top: "38%", transform: "translate(-50%,-50%)", width: 380, padding: 24, textAlign: "center" }}>
              <span className="row center pulse" style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--surface-strong)", color: "var(--icon-accent)" }}><Icon icon={SparklesIcon} size={20} /></span>
              <span className="label-lg">Shaping your {hero.name.split(" ").slice(-2).join(" ").toLowerCase()}</span>
              <p className="para-sm t-secondary">This usually takes under a minute. You can leave this page, we will let you know.</p>
              <div className="col g8 w-full">
                <div className="row between para-xs"><span className="t-body">{steps[stepIdx].t}</span><span className="label-xs">{Math.round(pct)}%</span></div>
                <span className="progress"><span style={{ width: `${pct}%` }} /></span>
              </div>
            </div>
          </div>
        </div>
        <div className="studio-bottom glass">
          <button className="btn btn-ghost" onClick={() => { setBg(true); router.push("/home"); }}>{bg ? "Running…" : "Run in background"} <Icon icon={Layers01Icon} size={16} /></button>
          <Link href="/generate" className="btn btn-secondary">Cancel <Icon icon={Cancel01Icon} size={16} /></Link>
        </div>
      </StudioShell>
    );
  }

  const refining = phase === "refine";
  return (
    <StudioShell title={title} sub={refining ? `Refining variation ${variant + 1}` : `${vars} variations · Just now`} back="/generate"
      right={!refining && <Link href={`/editor?product=${hero.id}`} className="btn btn-primary">Open in editor <Icon icon={ArrowUpRight01Icon} size={16} /></Link>}>
      {refining ? (
        <Float style={{ left: 0, top: 64, width: 300 }} className="col g12">
          <div className="col g2"><span className="label-lg">Refine</span><span className="para-xs t-secondary">Say what to change</span></div>
          <textarea value={refine} onChange={(e) => setRefine(e.target.value)} rows={3} className="quote para-sm" style={{ borderColor: "var(--accent-400)", outline: "none", resize: "none", color: "var(--text-primary)" }} />
          <span className="para-xs t-secondary">Quick edits</span>
          <div className="row wrap g6">{quick.map((q, i) => <button key={q} className={`chip sm ${refine.toLowerCase().includes(q.split(" ")[0].toLowerCase()) || i < 2 ? "active" : ""}`} onClick={() => setRefine(`${refine.replace(/\.$/, "")}. ${q}.`)}><Icon icon={MagicWand01Icon} size={14} />{q}</button>)}</div>
          <div className="row between para-sm"><span className="t-secondary">Change strength</span><span className="label-sm">{strength}%</span></div>
          <input type="range" className="range" min={0} max={100} value={strength} onChange={(e) => setStrength(+e.target.value)} />
          <label className="row between para-sm t-body">Keep the overall shape<input type="checkbox" className="toggle" defaultChecked /></label>
          <label className="row between para-sm t-body">Keep current materials<input type="checkbox" className="toggle" /></label>
          <button className="btn btn-primary btn-lg btn-block" onClick={() => setRegen(true)} disabled={regen}>{regen ? "Regenerating…" : "Regenerate"} {regen ? <span className="spinner" style={{ width: 16, height: 16 }} /> : <Icon icon={RefreshIcon} size={16} />}</button>
          <span className="para-xs t-secondary" style={{ textAlign: "center" }}>Uses 5 credits</span>
        </Float>
      ) : (
        <PromptPanel prompt={prompt} cat={cat} quality={quality} credits={String(Number(vars) * 5)}>
          <div className="row g8">
            <button className="btn btn-secondary grow" onClick={() => setPhase("refine")}>Refine <Icon icon={MagicWand01Icon} size={16} /></button>
            <button className="btn btn-secondary grow" onClick={() => { setPct(4); setPhase("generating"); }}>Regenerate <Icon icon={RefreshIcon} size={16} /></button>
          </div>
        </PromptPanel>
      )}
      {refining ? (
        <Float style={{ right: 0, top: 64, width: 280 }} className="col g8">
          <div className="col g2" style={{ marginBottom: 4 }}><span className="label-lg">Versions</span><span className="para-xs t-secondary">{versions.length} saved</span></div>
          {versions.map((v) => (
            <button key={v.n} className={`list-row ${activeVersion === v.n ? "active" : ""}`} onClick={() => setActiveVersion(v.n)} style={{ textAlign: "left", border: activeVersion === v.n ? "1px solid var(--border-subtle)" : "1px solid transparent" }}>
              <span className="thumb" style={{ width: 36, height: 36 }}><img src={hero.img} alt="" /></span>
              <span className="col"><span className="label-sm">Version {v.n}</span><span className="para-xs t-secondary">{v.d}</span></span>
            </button>
          ))}
          <Link href="/editor?panel=compare" className="btn btn-ghost btn-sm">Compare versions <Icon icon={Layers01Icon} size={14} /></Link>
        </Float>
      ) : (
        <Float style={{ right: 0, top: 64, width: 300 }} className="col g12">
          <div className="col g2"><span className="label-lg">Variations</span><span className="para-xs t-secondary">Pick the one you like</span></div>
          <div className="grid-2" style={{ gap: 8 }}>{vlist.map((v, i) => (
            <button key={v + i} onClick={() => setVariant(i)} className="thumb" style={{ width: "100%", height: 116, borderRadius: 16, border: i === variant ? "2px solid var(--border-selected)" : "1px solid var(--border-tile)" }}><img src={byId(v).img} alt={`Variation ${i + 1}`} /></button>
          ))}</div>
          <KV k="Size" v={hero.dims} />
          <KV k="Polygons" v="48,200" />
          <KV k="Textures" v="4K, PBR" />
        </Float>
      )}
      <div className="studio-center">
        <div className="col center g8" style={{ width: "min(560px, 80vw)" }}>
          <span className="glass row g8 para-xs" style={{ padding: "5px 6px 5px 6px", borderRadius: 999 }}>
            {refining ? <span className="row g6" style={{ padding: "0 8px" }}><span className="t-accent"><Icon icon={MagicWand01Icon} size={14} /></span>Showing your edits on version {activeVersion}</span>
              : <><span className="tag accent" style={{ padding: "3px 8px" }}>Variation {variant + 1}</span><span style={{ paddingRight: 8 }}>{hero.name}</span></>}
          </span>
          <Stage img={hero.img} alt={hero.name} fit={1.4} params={vparams[`${hero.id}:${activeVersion}`]} style={{ width: "100%", filter: regen ? "blur(4px) brightness(.7)" : refining && activeVersion > 1 ? "brightness(.85) saturate(1.15)" : undefined, transition: "filter .4s" }} />
        </div>
      </div>
      <div className="studio-bottom glass">
        {refining ? <>
          <button className="btn btn-ghost" onClick={() => setPhase("results")}>Undo <Icon icon={Undo02Icon} size={16} /></button>
          <button className="btn btn-secondary" onClick={() => router.push("/editor")}>Keep this version <Icon icon={CheckmarkCircle02Icon} size={16} /></button>
        </> : <>
          <Link href="/render" className="icon-btn" aria-label="360 preview"><Icon icon={Globe02Icon} size={18} /></Link>
          <button className="icon-btn" aria-label="Tag"><Icon icon={Tag01Icon} size={18} /></button>
          <button className="icon-btn" aria-label="Favourite"><Icon icon={FavouriteIcon} size={18} /></button>
          <button className="btn btn-secondary" onClick={() => setSaved(true)}>{saved ? "Saved" : "Save to library"} <Icon icon={FolderAddIcon} size={16} /></button>
          <Link href="/export" className="btn btn-secondary">Download <Icon icon={Download04Icon} size={16} /></Link>
        </>}
      </div>
    </StudioShell>
  );
}
