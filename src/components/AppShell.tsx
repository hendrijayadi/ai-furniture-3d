"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Home01Icon, Folder01Icon, SparklesIcon, Edit02Icon, FloorPlanIcon, DashboardSquare01Icon, Camera01Icon,
  Settings02Icon, DiamondIcon, Search01Icon, Add01Icon, Notification01Icon, Image01Icon, Comment01Icon,
  UserGroupIcon, Download04Icon, CreditCardIcon, CubeIcon, Upload04Icon, Moon02Icon, Sun03Icon, UserIcon,
  HelpCircleIcon, Logout01Icon,
} from "@hugeicons/core-free-icons";
import { Icon } from "./Icon";
import { Logo } from "./Brand";
import { Backdrop } from "./Backdrop";
import { useTheme } from "./Theme";
import { projects, user, byId } from "@/lib/data";

const nav = [
  { href: "/home", label: "Home", icon: Home01Icon, match: ["/home", "/templates"] },
  { href: "/projects", label: "Projects", icon: Folder01Icon, match: ["/projects"] },
  { href: "/generate", label: "AI Generate", icon: SparklesIcon, match: ["/generate"] },
  { href: "/editor", label: "3D Editor", icon: Edit02Icon, match: ["/editor"] },
  { href: "/room", label: "Room Builder", icon: FloorPlanIcon, match: ["/room"] },
  { href: "/library", label: "Asset Library", icon: DashboardSquare01Icon, match: ["/library"] },
  { href: "/render", label: "Preview & Render", icon: Camera01Icon, match: ["/render", "/export", "/share"] },
];

function Rail({ onSearch }: { onSearch: () => void }) {
  const path = usePathname();
  const { theme, setTheme } = useTheme();
  const is = (m: string[]) => m.some((p) => path === p || path.startsWith(p + "/"));
  return (
    <aside className="rail">
      <div className="col g12">
        <div className="rail-group glass">
          <Link href="/home" className="rail-item" aria-label="Forma Studio"><Logo /></Link>
          <button className="rail-item" onClick={onSearch} aria-label="Search"><Icon icon={Search01Icon} /><span className="tip">Search ⌘K</span></button>
          <Link href="/generate" className="rail-item" aria-label="New"><Icon icon={Add01Icon} /><span className="tip">New project</span></Link>
        </div>
        <nav className="rail-group glass">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={`rail-item ${is(n.match) ? "active" : ""}`} aria-label={n.label}>
              <Icon icon={n.icon} />
              <span className="tip">{n.label}</span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="rail-group glass">
        <button className="rail-item" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
          <Icon icon={theme === "dark" ? Sun03Icon : Moon02Icon} /><span className="tip">{theme === "dark" ? "Light mode" : "Dark mode"}</span>
        </button>
        <Link href="/settings" className={`rail-item ${is(["/settings", "/profile", "/help"]) ? "active" : ""}`} aria-label="Settings"><Icon icon={Settings02Icon} /><span className="tip">Settings</span></Link>
        <Link href="/billing" className={`rail-item ${is(["/billing"]) ? "active" : ""}`} aria-label="Upgrade"><Icon icon={DiamondIcon} /><span className="tip">Credits &amp; plans</span></Link>
      </div>
    </aside>
  );
}

const notifications = [
  { icon: Image01Icon, title: "Render finished", body: "Oslo lounge chair · 4K still is ready", time: "2m", unread: true, href: "/render/gallery" },
  { icon: Comment01Icon, title: "Arif commented on Walnut coffee table", body: "“Can we try a thinner top?”", time: "18m", unread: true, href: "/share/comments" },
  { icon: UserGroupIcon, title: "Dina shared Living room refresh", body: "You can edit this project", time: "1h", unread: false, href: "/projects/folder/living-room-refresh" },
  { icon: Download04Icon, title: "Export ready", body: "Ribbed oak sideboard.glb · 24 MB", time: "3h", unread: false, href: "/export/success" },
  { icon: CreditCardIcon, title: "Credits running low", body: "120 credits left this month", time: "Yesterday", unread: false, href: "/billing/usage" },
];

export function NotificationsPanel({ onClose }: { onClose: () => void }) {
  const [items, setItems] = useState(notifications);
  return (
    <div className="popover" style={{ position: "absolute", right: 0, top: 52, width: 420, padding: 12, zIndex: 60 }}>
      <div className="row between" style={{ padding: "8px 8px 12px" }}>
        <span className="label-md">Notifications</span>
        <button className="label-xs t-accent" onClick={() => setItems(items.map((i) => ({ ...i, unread: false })))}>Mark all as read</button>
      </div>
      <div className="col g2">
        {items.map((n) => (
          <Link key={n.title} href={n.href} onClick={onClose} className={`list-row ${n.unread ? "active" : ""}`} style={{ alignItems: "flex-start" }}>
            <span className="thumb row center" style={{ width: 32, height: 32, borderRadius: 10, background: "var(--surface-strong)", color: "var(--icon-accent)" }}><Icon icon={n.icon} size={16} /></span>
            <span className="col grow g2">
              <span className="label-sm">{n.title}</span>
              <span className="para-xs t-secondary">{n.body}</span>
            </span>
            <span className="col g6" style={{ alignItems: "flex-end" }}>
              <span className="para-xs t-secondary nowrap">{n.time}</span>
              {n.unread && <span className="dot" style={{ background: "var(--accent-400)", width: 6, height: 6 }} />}
            </span>
          </Link>
        ))}
      </div>
      <div className="divider" style={{ margin: "8px 0" }} />
      <Link href="/settings/notifications" onClick={onClose} className="row center para-xs t-secondary" style={{ padding: 6 }}>Notification settings</Link>
    </div>
  );
}

const commands = [
  { label: "New project", icon: Add01Icon, kbd: "⌘N", href: "/generate" },
  { label: "Generate with AI", icon: SparklesIcon, kbd: "⌘G", href: "/generate" },
  { label: "Open 3D editor", icon: CubeIcon, kbd: "⌘E", href: "/editor" },
  { label: "Import a model", icon: Upload04Icon, kbd: "⌘I", href: "/library/upload" },
  { label: "Room builder", icon: FloorPlanIcon, kbd: "", href: "/room" },
  { label: "Settings", icon: Settings02Icon, kbd: "⌘,", href: "/settings" },
  { label: "Help center", icon: HelpCircleIcon, kbd: "", href: "/help" },
];

export function CommandPalette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const ql = q.toLowerCase();
  const cmds = commands.filter((c) => c.label.toLowerCase().includes(ql));
  const recents = projects.filter((p) => p.name.toLowerCase().includes(ql)).slice(0, q ? 6 : 3);
  const all = [...cmds.map((c) => c.href), ...recents.map(() => "/editor")];
  const go = (href: string) => { onClose(); router.push(href); };
  return (
    <div className="scrim" onMouseDown={onClose} style={{ alignItems: "start", paddingTop: "12vh" }}>
      <div className="popover" style={{ width: "min(500px,100%)", overflow: "hidden", animation: "pop .18s ease" }} onMouseDown={(e) => e.stopPropagation()}>
        <div className="row g10" style={{ padding: "14px 16px", borderBottom: "1px solid var(--border-subtle)" }}>
          <span className="t-secondary"><Icon icon={Search01Icon} size={18} /></span>
          <input
            ref={ref} value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, all.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
              if (e.key === "Enter" && all[sel]) go(all[sel]);
              if (e.key === "Escape") onClose();
            }}
            placeholder="Search projects, assets and commands…" className="grow para-sm"
            style={{ background: "none", border: 0, outline: "none" }}
          />
          <span className="kbd">esc</span>
        </div>
        <div style={{ padding: 8, maxHeight: 420, overflow: "auto" }}>
          {cmds.length > 0 && <div className="overline" style={{ padding: "8px 8px 6px" }}>Suggestions</div>}
          {cmds.map((c, i) => (
            <button key={c.label} onMouseEnter={() => setSel(i)} onClick={() => go(c.href)} className={`list-row w-full ${sel === i ? "active" : ""}`}>
              <span className={sel === i ? "t-accent" : "t-secondary"}><Icon icon={c.icon} size={16} /></span>
              <span className="label-sm grow" style={{ textAlign: "left" }}>{c.label}</span>
              {c.kbd && <span className="kbd">{c.kbd}</span>}
            </button>
          ))}
          {recents.length > 0 && <div className="overline" style={{ padding: "12px 8px 6px" }}>Recent projects</div>}
          {recents.map((p, j) => {
            const i = cmds.length + j;
            return (
              <button key={p.id} onMouseEnter={() => setSel(i)} onClick={() => go("/editor")} className={`list-row w-full ${sel === i ? "active" : ""}`}>
                <span className="t-secondary"><Icon icon={Folder01Icon} size={16} /></span>
                <span className="label-sm grow" style={{ textAlign: "left" }}>{p.name}</span>
                <span className="para-xs t-secondary">Project</span>
              </button>
            );
          })}
          {all.length === 0 && <div className="para-sm t-secondary" style={{ padding: 24, textAlign: "center" }}>No results for “{q}”</div>}
        </div>
        <div className="row g16 para-xs t-secondary" style={{ padding: "10px 16px", borderTop: "1px solid var(--border-subtle)" }}>
          <span className="row g6"><span className="kbd">↑↓</span>Navigate</span>
          <span className="row g6"><span className="kbd">↵</span>Open</span>
          <span className="row g6"><span className="kbd">esc</span>Close</span>
        </div>
      </div>
    </div>
  );
}

function AvatarMenu({ onClose }: { onClose: () => void }) {
  const items = [
    { label: "Profile", icon: UserIcon, href: "/profile" },
    { label: "Settings", icon: Settings02Icon, href: "/settings" },
    { label: "Credits & plans", icon: DiamondIcon, href: "/billing" },
    { label: "Help & feedback", icon: HelpCircleIcon, href: "/help" },
    { label: "Sign out", icon: Logout01Icon, href: "/sign-in" },
  ];
  return (
    <div className="popover" style={{ position: "absolute", right: 0, top: 52, width: 240, padding: 8, zIndex: 60 }}>
      <div className="row g10" style={{ padding: 8 }}>
        <span className="avatar md">{user.initials}</span>
        <span className="col"><span className="label-sm">{user.name}</span><span className="para-xs t-secondary">{user.email}</span></span>
      </div>
      <div className="divider" style={{ margin: "6px 0" }} />
      {items.map((i) => (
        <Link key={i.label} href={i.href} onClick={onClose} className="list-row para-sm t-body" style={{ padding: "8px 10px" }}>
          <Icon icon={i.icon} size={16} />{i.label}
        </Link>
      ))}
    </div>
  );
}

type ShellProps = {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  search?: string | false;
  children: React.ReactNode;
  initialOverlay?: "notifications" | "palette" | null;
  backdrop?: "center" | "right";
  hideTopbar?: boolean;
};

export function AppShell({ title, subtitle, actions, search = "Search projects, assets…", children, initialOverlay = null, backdrop = "center", hideTopbar }: ShellProps) {
  const [overlay, setOverlay] = useState<null | "notifications" | "palette" | "avatar">(initialOverlay);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOverlay((o) => (o === "palette" ? null : "palette")); }
      if (e.key === "Escape") setOverlay(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <Backdrop focus={backdrop} />
      <div className="shell">
        <Rail onSearch={() => setOverlay("palette")} />
        <main className="main">
          {!hideTopbar && (
            <header className="topbar">
              <div className="col g2 grow">
                {typeof title === "string" ? <h1 className="h4">{title}</h1> : title}
                {subtitle && <p className="para-sm t-secondary">{subtitle}</p>}
              </div>
              {search !== false && (
                <button className="input pill glass hide-sm" style={{ width: 300 }} onClick={() => setOverlay("palette")}>
                  <Icon icon={Search01Icon} size={18} />
                  <span className="grow para-sm t-secondary" style={{ textAlign: "left" }}>{search}</span>
                  <span className="kbd">⌘K</span>
                </button>
              )}
              {actions ?? (
                <Link href="/generate" className="btn btn-primary">New project <Icon icon={Add01Icon} size={18} /></Link>
              )}
              <div style={{ position: "relative" }} className="row g12">
                <button className="icon-btn glass" aria-label="Notifications" onClick={() => setOverlay(overlay === "notifications" ? null : "notifications")} style={{ position: "relative" }}>
                  <Icon icon={Notification01Icon} />
                  <span className="dot" style={{ position: "absolute", top: 9, right: 10, width: 6, height: 6, background: "var(--accent-400)" }} />
                </button>
                <button className="avatar md" onClick={() => setOverlay(overlay === "avatar" ? null : "avatar")} aria-label="Account menu">{user.initials}</button>
                {overlay === "notifications" && <NotificationsPanel onClose={() => setOverlay(null)} />}
                {overlay === "avatar" && <AvatarMenu onClose={() => setOverlay(null)} />}
              </div>
            </header>
          )}
          {children}
        </main>
      </div>
      {overlay === "palette" && <CommandPalette onClose={() => setOverlay(null)} />}
    </>
  );
}

export function ProductThumb({ id, size = 44 }: { id: string; size?: number }) {
  const p = byId(id);
  return <span className="thumb" style={{ width: size, height: size }}><img src={p.img} alt={p.name} /></span>;
}

export function SectionHeader({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="row g16 w-full">
      <div className="col g4 grow">
        <h2 className="label-lg">{title}</h2>
        {sub && <p className="para-sm t-secondary">{sub}</p>}
      </div>
      {action}
    </div>
  );
}
