import Link from "next/link";
import { HelpCircleIcon } from "@hugeicons/core-free-icons";
import { Icon } from "./Icon";
import { BrandLockup } from "./Brand";
import { Backdrop } from "./Backdrop";
import { Stage } from "./Stage";
import { ThemeToggle } from "./Theme";

export function AuthLayout({ children, img = "/products/walnut-coffee-table.webp", caption, side }: { children: React.ReactNode; img?: string; caption?: React.ReactNode; side?: React.ReactNode }) {
  return (
    <div className="layer" style={{ minHeight: "100vh", padding: "28px 40px" }}>
      <Backdrop focus="right" />
      <header className="row between layer">
        <BrandLockup />
        <div className="row g8">
          <ThemeToggle />
          <Link href="/help" className="btn btn-ghost glass" style={{ height: 40 }}><Icon icon={HelpCircleIcon} size={16} />Need help?</Link>
        </div>
      </header>
      <div className="layer auth-grid">
        <section style={{ width: "min(440px,100%)" }}>{children}</section>
        <section className="col center hide-sm" style={{ position: "relative", flex: 1 }}>
          {side && <div style={{ position: "absolute", right: 0, top: 0, width: 300, zIndex: 2 }}>{side}</div>}
          <Stage img={img} style={{ width: "min(560px, 100%)", marginTop: 40 }} />
          {caption && <div className="glass row g8 para-xs t-body" style={{ padding: "6px 12px", borderRadius: 999, marginTop: -20 }}>{caption}</div>}
        </section>
      </div>
    </div>
  );
}

export function AuthCard({ children }: { children: React.ReactNode }) {
  return <div className="glass col g20" style={{ borderRadius: 28, padding: 32 }}>{children}</div>;
}

export function SavedCaption() {
  return <><span className="dot" />Walnut coffee table · 120 × 60 × 38 cm · Saved</>;
}
