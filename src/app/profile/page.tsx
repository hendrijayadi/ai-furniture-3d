/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Edit02Icon, Location01Icon, LockIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SettingsShell, Card } from "@/components/settings/SettingsShell";
import { AssetCard } from "@/components/AssetCard";
import { projects, byId, user } from "@/lib/data";

export const metadata = { title: "Profile" };

export default function Profile() {
  return (
    <SettingsShell title="Profile" subtitle="How others see you in shared projects">
      <section className="glass panel-lg row g20 wrap">
        <span className="avatar" style={{ width: 88, height: 88, fontSize: 28 }}>{user.initials}</span>
        <div className="col g8 grow">
          <h2 className="h3">{user.name}</h2>
          <span className="para-sm t-secondary row g6"><Icon icon={Location01Icon} size={14} /> Interior designer · Bali, Indonesia</span>
          <div className="row g8 wrap">{["Japandi", "Mid-century", "Custom joinery", "Hospitality"].map((t) => <span key={t} className="tag">{t}</span>)}</div>
        </div>
        <div className="row g8">
          <Link href="/profile/password" className="btn btn-secondary"><Icon icon={LockIcon} size={16} /> Password</Link>
          <Link href="/profile/edit" className="btn btn-primary"><Icon icon={Edit02Icon} size={16} /> Edit profile</Link>
        </div>
      </section>
      <div className="grid-3">
        {[["Rooms", "12"], ["Models", "38"], ["Renders", "56"]].map(([l, v]) => (
          <div key={l} className="glass panel col g4"><span className="para-sm t-secondary">{l}</span><span className="h2">{v}</span></div>
        ))}
      </div>
      <Card title="Recent work" action={<Link href="/projects" className="label-xs t-accent">See all</Link>}>
        <div className="grid-4">
          {projects.slice(0, 4).map((p) => <AssetCard key={p.id} img={byId(p.product).img} title={p.name} meta={p.edited} href="/editor" />)}
        </div>
      </Card>
    </SettingsShell>
  );
}
