"use client";
import Link from "next/link";
import { useState } from "react";
import {
  Cancel01Icon, Mail01Icon, ArrowDown01Icon, Globe02Icon, Link01Icon, FilterHorizontalIcon, Comment01Icon, CheckmarkCircle02Icon,
  Copy01Icon, Clock01Icon, ArrowDataTransferHorizontalIcon, CheckmarkBadge01Icon,
} from "@hugeicons/core-free-icons";
import { Icon } from "../Icon";
import { StudioShell, Float } from "../StudioShell";
import { Stage } from "../Stage";
import { byId, user } from "@/lib/data";

export type ShareStep = "invite" | "comments" | "versions";

const people0 = [
  { n: "Mira Santoso (you)", e: user.email, i: "MS", r: "Owner" }, { n: "Rafi Akbar", e: "rafi@studio.design", i: "RA", r: "Can edit" },
  { n: "Dewi Lestari", e: "dewi@client.co", i: "DL", r: "Can comment" }, { n: "Jonas Hart", e: "jonas@client.co", i: "JH", r: "Can view" },
];
const comments0 = [
  { id: 1, a: "Dewi Lestari", i: "DL", t: "2 min ago", tag: "Boucle sofa", body: "Could the sofa be 20 cm shorter so the walkway stays clear?", replies: 1, x: 36, y: 36, open: true },
  { id: 2, a: "Rafi Akbar", i: "RA", t: "1 h ago", tag: "Floor lamp", body: "Swapped the lamp to brass. Does it match the side table?", replies: 0, x: 63, y: 46, open: true },
  { id: 3, a: "Jonas Hart", i: "JH", t: "3 h ago", tag: "Wool rug", body: "Love the rug. Can we see it in sage too?", replies: 2, x: 47, y: 80, open: true },
];
const versions = [
  { n: "Current", d: "Today, 10:12 · Mira S.", c: "Sofa moved, loose lamp", live: true }, { n: "Version 6", d: "Dec 14, 16:20 · Rafi A.", c: "New rug and side table" },
  { n: "Version 5", d: "Dec 13, 09:05 · Mira S.", c: "Room size 5.6 × 4.2 m" }, { n: "Version 4", d: "Dec 12, 14:40 · Dewi L.", c: "Client comments added" },
  { n: "Version 3", d: "Dec 9, 11:30 · Mira S.", c: "First furniture layout" },
];

export function ShareView({ step }: { step: ShareStep }) {
  const [people, setPeople] = useState(people0);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Can edit");
  const [anyone, setAnyone] = useState(true);
  const [copied, setCopied] = useState("");
  const [comments, setComments] = useState(comments0);
  const [ctab, setCtab] = useState<"Open" | "Resolved">("Open");
  const [active, setActive] = useState(1);
  const [reply, setReply] = useState("");
  const [ver, setVer] = useState(1);
  const [toast, setToast] = useState("");
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2000); };
  const copy = (txt: string, what: string) => { navigator.clipboard?.writeText(txt); setCopied(what); setTimeout(() => setCopied(""), 1600); };
  const sofa = byId("boucle-sofa");

  const viewTabs = (
    <div className="segmented glass" style={{ position: "absolute", left: "50%", top: 0, transform: "translateX(-50%)", zIndex: 11 }}>
      <Link href="/room/plan">2D plan</Link><span className="active" style={{ height: 36, padding: "0 16px", borderRadius: 999, display: "inline-flex", alignItems: "center", fontSize: 13, fontWeight: 500 }}>3D view</span><Link href="/room/ar">Walk</Link>
    </div>
  );

  const openList = comments.filter((c) => (ctab === "Open" ? c.open : !c.open));
  const sub = step === "invite" ? "Rafi · edited 5 min ago" : step === "comments" ? `Comments · ${comments.filter((c) => c.open).length} open` : "Version history";

  return (
    <StudioShell title="Living room" sub={sub} back="/projects"
      right={step === "comments" ? <button className="btn btn-secondary glass" onClick={() => { setComments(comments.map((c) => ({ ...c, open: false }))); flash("All comments resolved"); }}>Resolve all <Icon icon={CheckmarkCircle02Icon} size={16} /></button> : undefined}>
      {step === "versions" ? <span className="tag accent" style={{ position: "absolute", left: "50%", top: 6, transform: "translateX(-50%)", zIndex: 11 }}>Viewing {versions[ver].n.toLowerCase()} · {versions[ver].d.split(" · ")[0]}</span> : viewTabs}

      <div className="studio-center">
        <div style={{ position: "relative", width: "min(560px, 58vw)" }}>
          <Stage img={sofa.img} style={{ width: "100%", opacity: step === "invite" ? 0.25 : 1, filter: step === "versions" && ver > 1 ? `sepia(${ver * 0.08}) brightness(${1 - ver * 0.03})` : undefined }} />
          {step === "comments" && comments.filter((c) => c.open).map((c) => (
            <button key={c.id} onClick={() => setActive(c.id)} className="avatar" style={{ position: "absolute", left: `${c.x}%`, top: `${c.y}%`, border: active === c.id ? "2px solid #fff" : "2px solid transparent", zIndex: 2 }}>{c.i}</button>
          ))}
          {step === "comments" && (() => { const c = comments.find((x) => x.id === active && x.open); return c ? (
            <div className="popover col g4" style={{ position: "absolute", left: `${c.x + 3}%`, top: `${c.y - 20}%`, width: 230, padding: 12, zIndex: 3 }}><span className="para-xs t-secondary">{c.a.split(" ")[0]} · {c.t}</span><span className="para-sm">{c.body}</span></div>
          ) : null; })()}
        </div>
      </div>

      {step === "invite" && (
        <div className="scrim" style={{ position: "absolute", background: "transparent", backdropFilter: "none" }}>
          <div className="modal popover col g16" style={{ width: 460 }}>
            <div className="row between"><div className="col g2"><span className="label-lg">Share Living room</span><span className="para-xs t-secondary">Invite people or send a view link</span></div><Link href="/projects" className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Close"><Icon icon={Cancel01Icon} size={14} /></Link></div>
            <span className="para-sm t-body">Email</span>
            <form className="row g8" onSubmit={(e) => { e.preventDefault(); if (!email.includes("@")) return; const n = email.split("@")[0]; setPeople([...people, { n: n[0].toUpperCase() + n.slice(1), e: email, i: n.slice(0, 2).toUpperCase(), r: role }]); setEmail(""); flash(`Invite sent to ${email}`); }}>
              <span className="input grow" style={{ height: 40, borderRadius: 12 }}><Icon icon={Mail01Icon} size={16} /><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Add names or emails" type="email" /></span>
              <span className="input" style={{ width: 120, height: 40, borderRadius: 12 }}><select value={role} onChange={(e) => setRole(e.target.value)}><option>Can edit</option><option>Can comment</option><option>Can view</option></select><Icon icon={ArrowDown01Icon} size={14} /></span>
              <button className="btn btn-primary" style={{ height: 40 }}>Invite</button>
            </form>
            <span className="para-xs t-secondary">People with access</span>
            {people.map((p, i) => (
              <div key={p.e} className="row g10">
                <span className="avatar">{p.i}</span>
                <span className="col grow"><span className="label-sm">{p.n}</span><span className="para-xs t-secondary">{p.e}</span></span>
                {p.r === "Owner" ? <span className="para-xs t-secondary">Owner</span> : (
                  <select value={p.r} onChange={(e) => setPeople(people.map((x, j) => (j === i ? { ...x, r: e.target.value } : x)))} className="para-xs" style={{ background: "none", border: 0, color: "var(--text-body)", outline: "none", cursor: "pointer" }}>
                    <option>Can edit</option><option>Can comment</option><option>Can view</option><option value="remove">Remove</option>
                  </select>
                )}
              </div>
            )).filter((_, i) => people[i].r !== "remove")}
            <div className="divider" />
            <label className="row g10"><span className="row center" style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--surface-strong)" }}><Icon icon={Globe02Icon} size={16} /></span><span className="col grow"><span className="label-sm">Anyone with the link</span><span className="para-xs t-secondary">Can view the 3D room, no sign-in needed</span></span><input type="checkbox" className="toggle" checked={anyone} onChange={(e) => setAnyone(e.target.checked)} /></label>
            <div className="row between"><button className="para-xs t-body" onClick={() => copy('<iframe src="https://forma.studio/embed/living-room" />', "embed")}>{copied === "embed" ? "Embed code copied" : "Embed code"}</button><button className="btn btn-secondary btn-sm" disabled={!anyone} onClick={() => copy("https://forma.studio/view/living-room", "link")}>{copied === "link" ? "Copied" : "Copy link"} <Icon icon={Link01Icon} size={14} /></button></div>
            <Link href="/view" className="para-xs t-accent" style={{ textAlign: "center" }}>Preview what viewers see →</Link>
          </div>
        </div>
      )}

      {step === "comments" && (
        <Float style={{ right: 0, top: 64, width: 320 }} className="col g10">
          <div className="row between"><div className="col g2"><span className="label-lg">Comments</span><span className="para-xs t-secondary">{comments.filter((c) => c.open).length} open, {comments.filter((c) => !c.open).length + 5} resolved</span></div><button className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Filter"><Icon icon={FilterHorizontalIcon} size={14} /></button></div>
          <div className="segmented" style={{ background: "var(--surface-field)", width: "100%" }}>{(["Open", "Resolved"] as const).map((t) => <button key={t} className={`grow ${ctab === t ? "active" : ""}`} style={{ justifyContent: "center", height: 32 }} onClick={() => setCtab(t)}>{t}</button>)}</div>
          {openList.length === 0 && <p className="para-sm t-secondary" style={{ padding: 16, textAlign: "center" }}>{ctab === "Open" ? "All caught up." : "Resolved comments show up here."}</p>}
          {openList.map((c) => (
            <button key={c.id} onClick={() => setActive(c.id)} className="col g6" style={{ textAlign: "left", padding: 12, borderRadius: 14, background: active === c.id ? "#f59a5514" : "var(--surface-field)", border: active === c.id ? "1px solid var(--accent-400)" : "1px solid var(--border-tile)" }}>
              <span className="row g8"><span className="avatar" style={{ width: 22, height: 22, fontSize: 10 }}>{c.i}</span><span className="col grow"><span className="label-sm">{c.a}</span><span className="para-xs t-secondary">{c.t} · {c.tag}</span></span>
                {c.open && <span role="button" className="t-secondary" onClick={(e) => { e.stopPropagation(); setComments(comments.map((x) => (x.id === c.id ? { ...x, open: false } : x))); }} title="Resolve"><Icon icon={CheckmarkCircle02Icon} size={16} /></span>}</span>
              <span className="para-sm t-body">{c.body}</span>
              {c.replies > 0 && <span className="label-xs t-accent">{c.replies} {c.replies === 1 ? "reply" : "replies"}</span>}
            </button>
          ))}
          <span className="para-xs t-secondary">Reply</span>
          <form className="input" style={{ height: 40, borderRadius: 12 }} onSubmit={(e) => { e.preventDefault(); if (!reply) return; setComments(comments.map((c) => (c.id === active ? { ...c, replies: c.replies + 1 } : c))); setReply(""); flash("Reply sent"); }}>
            <Icon icon={Comment01Icon} size={16} /><input value={reply} onChange={(e) => setReply(e.target.value)} placeholder={`Reply to ${comments.find((c) => c.id === active)?.a.split(" ")[0] ?? ""}…`} />
          </form>
        </Float>
      )}

      {step === "versions" && <>
        <Float style={{ right: 0, top: 64, width: 300 }} className="col g6">
          <div className="col g2" style={{ marginBottom: 6 }}><span className="label-lg">Versions</span><span className="para-xs t-secondary">Saved every time you publish</span></div>
          {versions.map((v, i) => (
            <button key={v.n} onClick={() => setVer(i)} className="row g10" style={{ textAlign: "left", padding: 10, borderRadius: 14, alignItems: "flex-start", background: ver === i ? "#f59a5514" : undefined, border: ver === i ? "1px solid var(--accent-400)" : "1px solid transparent" }}>
              <span style={{ width: 6, height: 6, borderRadius: 3, marginTop: 7, background: v.live ? "var(--success)" : ver === i ? "var(--accent-400)" : "var(--text-secondary)" }} />
              <span className="col grow"><span className="label-sm">{v.n}</span><span className="para-xs t-secondary">{v.d}</span><span className="para-xs t-body">{v.c}</span></span>
              {v.live && <span className="tag success" style={{ padding: "2px 8px" }}>Live</span>}
            </button>
          ))}
        </Float>
        <div className="studio-bottom glass">
          <Link href="/editor?panel=compare" className="btn btn-ghost">Compare with current <Icon icon={ArrowDataTransferHorizontalIcon} size={16} /></Link>
          <button className="btn btn-secondary" onClick={() => flash(`Copy of ${versions[ver].n} created`)}>Make a copy <Icon icon={Copy01Icon} size={16} /></button>
          <button className="btn btn-primary" disabled={ver === 0} onClick={() => { flash(`${versions[ver].n} restored`); setVer(0); }}>Restore this version <Icon icon={Clock01Icon} size={16} /></button>
        </div>
      </>}
      {toast && <div className="toast popover row g8 para-sm"><span className="t-success"><Icon icon={CheckmarkBadge01Icon} size={16} /></span>{toast}</div>}
    </StudioShell>
  );
}
