"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  UserIcon, CoinsDollarIcon, Invoice01Icon, LockIcon, Settings01Icon, PaintBoardIcon, RulerIcon,
  Notification01Icon, PlugSocketIcon, HelpCircleIcon, Video01Icon, Bug01Icon, ArrowLeft01Icon,
} from "@hugeicons/core-free-icons";
import { Icon } from "../Icon";
import { AppShell } from "../AppShell";

const groups = [
  { label: "Account", items: [
    { href: "/profile", label: "Profile", icon: UserIcon },
    { href: "/billing/usage", label: "Plan & credits", icon: CoinsDollarIcon },
    { href: "/billing/history", label: "Billing", icon: Invoice01Icon },
    { href: "/profile/password", label: "Security", icon: LockIcon },
  ] },
  { label: "Preferences", items: [
    { href: "/settings", label: "General", icon: Settings01Icon },
    { href: "/settings/appearance", label: "Appearance", icon: PaintBoardIcon },
    { href: "/settings/units", label: "Units", icon: RulerIcon },
    { href: "/settings/notifications", label: "Notifications", icon: Notification01Icon },
    { href: "/settings/integrations", label: "Integrations", icon: PlugSocketIcon },
  ] },
  { label: "Support", items: [
    { href: "/help", label: "Help center", icon: HelpCircleIcon },
    { href: "/help/tutorials", label: "Tutorials", icon: Video01Icon },
    { href: "/help/bug", label: "Report a bug", icon: Bug01Icon },
  ] },
];

export function SettingsNav() {
  const path = usePathname();
  return (
    <nav className="glass settings-nav">
      {groups.map((g) => (
        <div key={g.label} className="col g2">
          <span className="para-xs t-secondary" style={{ padding: "8px 12px 4px" }}>{g.label}</span>
          {g.items.map((i) => (
            <Link key={i.href} href={i.href} className={`list-row para-sm ${path === i.href ? "active t-accent" : "t-body"}`}>
              <Icon icon={i.icon} size={18} />{i.label}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

export function BackTitle({ title, sub, back }: { title: string; sub?: string; back: string }) {
  return (
    <div className="row g12">
      <Link href={back} className="icon-btn glass" aria-label="Back"><Icon icon={ArrowLeft01Icon} size={18} /></Link>
      <div className="col g2"><h1 className="h4">{title}</h1>{sub && <p className="para-sm t-secondary">{sub}</p>}</div>
    </div>
  );
}

export function CreditsPill() {
  return <Link href="/billing/usage" className="tag accent">248 credits left</Link>;
}

export function SettingsShell({ title, subtitle, children, actions }: { title: string; subtitle?: string; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <AppShell title={title} subtitle={subtitle} search={false} actions={actions ?? <></>}>
      <div className="settings-grid">
        <SettingsNav />
        <div className="col g16" style={{ minWidth: 0 }}>{children}</div>
      </div>
    </AppShell>
  );
}

export function Card({ title, sub, action, children, style }: { title?: string; sub?: string; action?: React.ReactNode; children?: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <section className="glass panel col g16" style={style}>
      {(title || action) && (
        <div className="row g12">
          <div className="col g4 grow">{title && <h2 className="label-lg">{title}</h2>}{sub && <p className="para-xs t-secondary">{sub}</p>}</div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function SettingRow({ title, sub, children, last }: { title: string; sub?: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className="row g16 setting-row" style={last ? { borderBottom: 0 } : undefined}>
      <div className="col g2 grow"><span className="label-sm">{title}</span>{sub && <span className="para-xs t-secondary">{sub}</span>}</div>
      {children}
    </div>
  );
}

export function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="col g6 grow">
      <span className="label-xs t-secondary">{label}</span>
      {children}
      {hint && <span className="para-xs t-secondary">{hint}</span>}
    </label>
  );
}
