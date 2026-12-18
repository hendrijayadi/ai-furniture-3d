/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";
import { Icon } from "./Icon";
import { Backdrop } from "./Backdrop";
import { BrandLockup } from "./Brand";

export function SystemState({ big, icon, title, body, actions, links, tone = "accent" }: {
  big?: string; icon: IconSvgElement; title: string; body: React.ReactNode; actions: React.ReactNode;
  links?: { label: string; img: string; href: string }[]; tone?: "accent" | "danger";
}) {
  return (
    <>
      <Backdrop />
      <div style={{ position: "fixed", top: 20, left: 20, zIndex: 2 }}><BrandLockup href="/home" /></div>
      <div className="center-page">
        <div className="col g16 center" style={{ textAlign: "center", maxWidth: 480 }}>
          {big && <span className="big-404" aria-hidden>{big}</span>}
          <span className="icon-btn glass" style={{ width: 52, height: 52, color: tone === "danger" ? "var(--danger)" : "var(--icon-accent)" }}><Icon icon={icon} size={22} /></span>
          <h1 className="h3">{title}</h1>
          <p className="para-sm t-secondary" style={{ maxWidth: 340 }}>{body}</p>
          <div className="row g12 wrap center" style={{ marginTop: 4 }}>{actions}</div>
          {links && (
            <div className="row g8 wrap center" style={{ marginTop: 24 }}>
              {links.map((l) => (
                <Link key={l.label} href={l.href} className="glass row g8" style={{ borderRadius: 14, padding: "6px 10px 6px 6px" }}>
                  <span className="thumb" style={{ width: 32, height: 32 }}><img src={l.img} alt="" /></span>
                  <span className="label-xs">{l.label}</span><Icon icon={ArrowRight01Icon} size={14} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
