"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft01Icon, Folder01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "./Icon";
import { AppShell, CommandPalette } from "./AppShell";
import { user } from "@/lib/data";

/** Full-bleed 3D viewport screen: rail on the left, floating panels on top of the stage. */
export function StudioShell({ title, sub, back, right, children, backdrop = "center" }: { title: string; sub?: string; back?: string; right?: React.ReactNode; children: React.ReactNode; backdrop?: "center" | "right" }) {
  const router = useRouter();
  const [palette, setPalette] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette((p) => !p); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <AppShell hideTopbar backdrop={backdrop}>
      <div className="studio">
        <div className="studio-top">
          <div className="glass row g10" style={{ padding: "6px 16px 6px 6px", borderRadius: 999 }}>
            {back ? <Link href={back} className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} aria-label="Back"><Icon icon={ArrowLeft01Icon} size={16} /></Link>
              : <button className="icon-btn sm" style={{ border: "1px solid var(--border-subtle)" }} onClick={() => router.back()} aria-label="Back"><Icon icon={ArrowLeft01Icon} size={16} /></button>}
            <span className="col"><span className="label-sm">{title}</span>{sub && <span className="para-xs t-secondary">{sub}</span>}</span>
          </div>
          <div className="row g8">
            {right}
            <Link href="/projects" className="icon-btn glass" aria-label="Projects"><Icon icon={Folder01Icon} size={18} /></Link>
            <Link href="/profile" className="avatar md">{user.initials}</Link>
          </div>
        </div>
        {children}
      </div>
      {palette && <CommandPalette onClose={() => setPalette(false)} />}
    </AppShell>
  );
}

export function Float({ children, style, className = "" }: { children: React.ReactNode; style?: React.CSSProperties; className?: string }) {
  return <div className={`glass float ${className}`} style={style}>{children}</div>;
}

export function KV({ k, v, accent }: { k: string; v: React.ReactNode; accent?: boolean }) {
  return <div className="row between para-sm"><span className="t-secondary">{k}</span><span className={accent ? "t-accent label-sm" : "label-sm"}>{v}</span></div>;
}
