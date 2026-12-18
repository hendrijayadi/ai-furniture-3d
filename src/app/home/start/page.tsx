"use client";
import Link from "next/link";
import { ArrowRight01Icon, SparklesIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { CubeGlyph } from "@/components/Brand";
import { AppShell, SectionHeader } from "@/components/AppShell";
import { AssetCard } from "@/components/AssetCard";
import { byId, user } from "@/lib/data";

const ideas = ["Rattan lounge chair", "Marble side table", "Paper pendant lamp", "Velvet sofa"];
const templates = ["oak-dining-chair", "oak-round-table", "ceramic-table-lamp", "boucle-sofa", "walnut-bar-stool"];

export default function EmptyHome() {
  return (
    <AppShell title={`Welcome, ${user.first}`} subtitle="Your studio is ready.">
      <section className="glass col center g16" style={{ borderRadius: 28, padding: "72px 24px", textAlign: "center", minHeight: 420 }}>
        <span className="empty-icon glass"><CubeGlyph size={26} /></span>
        <h2 className="h2">Your first piece starts with one sentence</h2>
        <p className="para-md t-body" style={{ maxWidth: 440 }}>Describe a chair, lamp, table or sofa and Forma builds a 3D model you can edit, render and export.</p>
        <div className="row g12">
          <Link href="/generate" className="btn btn-primary btn-lg">Describe a piece <Icon icon={SparklesIcon} size={18} /></Link>
          <Link href="/generate/image" className="btn btn-secondary btn-lg">Upload a photo</Link>
        </div>
        <div className="row g8 wrap center">
          {ideas.map((i) => <Link key={i} href={`/generate?prompt=${encodeURIComponent(i)}`} className="chip sm"><Icon icon={SparklesIcon} size={14} />{i}</Link>)}
        </div>
      </section>
      <SectionHeader title="Or start from a template" sub="Ready-made pieces you can change" action={<Link href="/templates" className="btn btn-ghost btn-sm">All templates <Icon icon={ArrowRight01Icon} size={16} /></Link>} />
      <div className="grid-5">
        {templates.map((t) => <AssetCard key={t} img={byId(t).img} title={byId(t).name} meta="Template" href="/editor" />)}
      </div>
    </AppShell>
  );
}
