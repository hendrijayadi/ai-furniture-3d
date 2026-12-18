/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight01Icon, Cursor01Icon, PaintBoardIcon, Layers01Icon, SparklesIcon, Table01Icon, TableRoundIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { BrandLockup } from "@/components/Brand";
import { Backdrop } from "@/components/Backdrop";
import { defaults } from "@/components/three";
import { Stage } from "@/components/Stage";

const tips = [
  { title: "Pick a starting piece", body: "Open anything from your library. Every model keeps its real-world size.", anchor: "library" },
  { title: "Describe a change", body: "Type what you want, like a new shape or wood. Forma rebuilds the model in seconds and keeps your earlier versions.", anchor: "prompt" },
  { title: "Swap materials", body: "Try walnut, oak or stone in one click. Your changes show in the viewport straight away.", anchor: "props" },
  { title: "Export when ready", body: "Download GLB, OBJ, FBX, USDZ or STL with a dimension sheet for your workshop.", anchor: "export" },
];
const lib = ["/products/oak-round-table.webp", "/products/linen-lounge-chair.webp", "/products/ceramic-table-lamp.webp", "/products/ribbed-oak-sideboard.webp"];
const swatches = ["#7b5a3c", "#4a2e1d", "#a9a39b", "#26201c"];

export default function Tour() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [mat, setMat] = useState(0);
  const [shape, setShape] = useState(0);
  const t = tips[step];
  const dim = (a: string) => ({ opacity: t.anchor === a ? 1 : 0.45, transition: "opacity .2s" });
  const next = () => (step < tips.length - 1 ? setStep(step + 1) : router.push("/home"));
  const tipPos: Record<string, React.CSSProperties> = {
    library: { left: 240, top: 120 },
    prompt: { left: "50%", bottom: 140, transform: "translateX(-50%)" },
    props: { right: 290, top: 120 },
    export: { right: 40, top: 90 },
  };
  return (
    <div className="layer" style={{ minHeight: "100vh", padding: "22px 40px", position: "relative", overflow: "hidden" }}>
      <Backdrop />
      <header className="row between layer">
        <div style={{ opacity: 0.6 }}><BrandLockup /></div>
        <div className="glass row g4" style={{ padding: 6, borderRadius: 999, ...dim("x") }}>
          {[Cursor01Icon, PaintBoardIcon, Layers01Icon, SparklesIcon].map((ic, i) => <span key={i} className="icon-btn sm"><Icon icon={ic} size={18} /></span>)}
        </div>
        <Link href="/export" className="btn btn-secondary" style={dim("export")}>Export</Link>
      </header>
      <div className="layer" style={{ position: "relative", height: "calc(100vh - 110px)" }}>
        <div className="glass col g10" style={{ position: "absolute", left: 0, top: 30, width: 230, padding: 12, borderRadius: 22, ...dim("library") }}>
          <span className="para-sm t-body">Library</span>
          <div className="grid-2" style={{ gap: 8 }}>{lib.map((l, i) => <span key={l} className="thumb" style={{ width: "100%", height: 90, borderRadius: 16, border: i === 0 ? "2px solid var(--border-selected)" : "1px solid var(--border-tile)" }}><img src={l} alt="" /></span>)}</div>
        </div>
        <div className="glass col g10" style={{ position: "absolute", right: 0, top: 30, width: 250, padding: 16, borderRadius: 22, ...dim("props") }}>
          <span className="para-sm t-body">Oak dining table</span>
          <span className="para-xs t-secondary">Round · 140 cm · Seats 6</span>
          <span className="para-xs t-secondary">Material</span>
          <div className="row g8">{swatches.map((s, i) => <button key={s} onClick={() => setMat(i)} className={`swatch ${mat === i ? "active" : ""}`} style={{ background: s, width: 26, height: 26 }} />)}</div>
          <span className="para-xs t-secondary">Shape</span>
          <div className="row g8">
            <button className={`chip ${shape === 0 ? "active" : ""}`} onClick={() => setShape(0)}><Icon icon={TableRoundIcon} size={14} />Round</button>
            <button className={`chip ${shape === 1 ? "active" : ""}`} onClick={() => setShape(1)}><Icon icon={Table01Icon} size={14} />Oval</button>
          </div>
        </div>
        <div className="row center" style={{ position: "absolute", inset: 0, ...dim("model") }}>
          <Stage img="/products/oak-round-table.webp" params={defaults("roundtable", { frame: ["oak", "walnut", "ash", "black-ash"][mat], accent: ["oak", "walnut", "marble", "black-ash"][mat] })} style={{ width: "min(560px,60vw)" }} />
        </div>
        <div className="glass row g10" style={{ position: "absolute", left: "50%", bottom: 40, transform: "translateX(-50%)", width: "min(560px,90%)", height: 60, padding: "8px 8px 8px 16px", borderRadius: 28, ...dim("prompt") }}>
          <span className="t-secondary"><Icon icon={SparklesIcon} /></span>
          <span className="grow para-sm t-body">Make it oval and add a walnut finish</span>
          <Link href="/generate" className="btn btn-primary">Generate <Icon icon={SparklesIcon} size={18} /></Link>
        </div>
        <div className="popover col g12" style={{ position: "absolute", width: 320, padding: 16, zIndex: 5, ...tipPos[t.anchor], animation: "pop .2s ease" }} key={step}>
          <div className="row between">
            <span className="label-xs t-accent">Tip {step + 1} of {tips.length}</span>
            <span className="steps">{tips.map((_, i) => <span key={i} className={i < step ? "done" : i === step ? "current" : ""} />)}</span>
          </div>
          <span className="label-lg">{t.title}</span>
          <p className="para-sm t-body">{t.body}</p>
          <div className="row g8" style={{ justifyContent: "flex-end" }}>
            <Link href="/home" className="btn btn-ghost btn-sm">Skip tour</Link>
            <button className="btn btn-primary btn-sm" onClick={next}>{step === tips.length - 1 ? "Finish" : "Next"} <Icon icon={ArrowRight01Icon} size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
