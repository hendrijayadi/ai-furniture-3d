"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Camera01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SettingsShell, Card, Field } from "@/components/settings/SettingsShell";
import { user } from "@/lib/data";

export default function EditProfile() {
  const router = useRouter();
  const [tags, setTags] = useState(["Japandi", "Mid-century", "Custom joinery", "Hospitality"]);
  const [tag, setTag] = useState("");
  const [bio, setBio] = useState("I design calm, natural interiors for villas and boutique hotels around Bali.");
  const [saving, setSaving] = useState(false);
  const save = () => { setSaving(true); setTimeout(() => router.push("/profile"), 700); };
  return (
    <SettingsShell title="Edit profile" subtitle="Shown on shared projects and the public viewer"
      actions={<div className="row g8"><button className="btn btn-ghost" onClick={() => router.push("/profile")}>Cancel</button><button className="btn btn-primary" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save changes"}</button></div>}>
      <Card title="Photo">
        <div className="row g16">
          <span className="avatar" style={{ width: 72, height: 72, fontSize: 24 }}>{user.initials}</span>
          <button className="btn btn-secondary btn-sm"><Icon icon={Camera01Icon} size={14} /> Upload photo</button>
          <button className="btn btn-ghost btn-sm">Remove</button>
        </div>
      </Card>
      <Card title="Details">
        <div className="row g12 wrap"><Field label="Full name"><span className="input"><input defaultValue={user.name} /></span></Field><Field label="Role"><span className="input"><input defaultValue="Interior designer" /></span></Field></div>
        <div className="row g12 wrap"><Field label="Location"><span className="input"><input defaultValue="Bali, Indonesia" /></span></Field><Field label="Website"><span className="input"><input defaultValue="mirasantoso.studio" /></span></Field></div>
        <Field label="Bio" hint={`${bio.length}/160`}><span className="input area"><textarea maxLength={160} value={bio} onChange={(e) => setBio(e.target.value)} /></span></Field>
      </Card>
      <Card title="Specialties" sub="Up to 6 tags">
        <div className="row g8 wrap">
          {tags.map((t) => <span key={t} className="tag">{t}<button aria-label={`Remove ${t}`} onClick={() => setTags(tags.filter((x) => x !== t))}><Icon icon={Cancel01Icon} size={12} /></button></span>)}
          {tags.length < 6 && (
            <form onSubmit={(e) => { e.preventDefault(); if (tag.trim()) { setTags([...tags, tag.trim()]); setTag(""); } }}>
              <span className="input pill" style={{ height: 32, width: 160 }}><input placeholder="Add a tag" value={tag} onChange={(e) => setTag(e.target.value)} /></span>
            </form>
          )}
        </div>
      </Card>
    </SettingsShell>
  );
}
