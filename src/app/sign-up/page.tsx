"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight01Icon, GoogleIcon, AppleIcon, Mail01Icon, LockIcon, ViewIcon, ViewOffIcon, UserIcon, SparklesIcon, CubeIcon, RulerIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AuthLayout, AuthCard } from "@/components/AuthLayout";

const perks = [
  { icon: SparklesIcon, title: "4 variations per prompt", body: "Pick the best and keep editing" },
  { icon: CubeIcon, title: "Export GLB, OBJ and USDZ", body: "Ready for AR and production" },
  { icon: RulerIcon, title: "Real-world sizes", body: "Seat, table and shelf heights that work" },
];

function strength(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/\d/.test(pw)) s++;
  if (/[^a-zA-Z0-9]/.test(pw)) s++;
  if (pw.length >= 12) s++;
  return s;
}

export default function SignUp() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState("");
  const [agree, setAgree] = useState(false);
  const s = strength(pw);
  return (
    <AuthLayout img="/products/boucle-sofa.webp" caption={<><span className="t-accent"><Icon icon={SparklesIcon} size={14} /></span>“Compact boucle sofa with oak legs” · made in 9 s</>} side={
      <div className="glass col g12" style={{ padding: 14, borderRadius: 22 }}>
        <span className="label-sm">Included in the free plan</span>
        {perks.map((p) => (
          <div key={p.title} className="row g12">
            <span className="row center" style={{ width: 32, height: 32, borderRadius: 10, background: "var(--surface-strong)", color: "var(--icon-accent)" }}><Icon icon={p.icon} size={16} /></span>
            <span className="col"><span className="label-sm">{p.title}</span><span className="para-xs t-secondary">{p.body}</span></span>
          </div>
        ))}
      </div>
    }>
      <AuthCard>
        <div className="row between"><span className="label-xs t-accent">Step 2 of 5</span><span className="steps"><span className="done" /><span className="current" /><span /><span /></span></div>
        <div className="col g8">
          <h1 style={{ fontSize: 24, lineHeight: "32px", fontWeight: 500 }}>Create your account</h1>
          <p className="para-sm t-body">Free for your first 20 models. No card needed.</p>
        </div>
        <div className="row g10">
          <button className="social row center g8 label-sm grow" onClick={() => router.push("/onboarding/use-case")}><Icon icon={GoogleIcon} size={18} />Google</button>
          <button className="social row center g8 label-sm grow" onClick={() => router.push("/onboarding/use-case")}><Icon icon={AppleIcon} size={18} />Apple</button>
        </div>
        <div className="or">or use your email</div>
        <form className="col g16" onSubmit={(e) => { e.preventDefault(); if (agree && s >= 2) router.push("/onboarding/use-case"); }}>
          <label className="col g8"><span className="label">Full name</span>
            <span className="input"><Icon icon={UserIcon} size={18} /><input defaultValue="Mira Santoso" required /></span>
          </label>
          <label className="col g8"><span className="label">Work email</span>
            <span className="input"><Icon icon={Mail01Icon} size={18} /><input type="email" defaultValue="mira@formastudio.co" required /></span>
          </label>
          <label className="col g8"><span className="label">Password</span>
            <span className="input"><Icon icon={LockIcon} size={18} /><input type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="At least 8 characters" />
              <button type="button" onClick={() => setShow(!show)} aria-label="Show password"><Icon icon={show ? ViewOffIcon : ViewIcon} size={18} /></button>
            </span>
            <span className="row g8">
              {[0, 1, 2, 3].map((i) => <span key={i} className="grow" style={{ height: 3, borderRadius: 2, background: i < s ? "var(--accent-400)" : "var(--surface-strong)" }} />)}
              <span className="para-xs t-secondary nowrap">{s >= 3 ? "Strong password" : "Use a number and a symbol"}</span>
            </span>
          </label>
          <label className="row g8 para-xs t-body"><input type="checkbox" className="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />I agree to the <a className="t-accent">Terms of Service</a> and <a className="t-accent">Privacy Policy</a></label>
          <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={!agree || s < 2}>Create account <Icon icon={ArrowRight01Icon} size={18} /></button>
        </form>
        <p className="para-xs t-secondary" style={{ textAlign: "center" }}>Already have an account? <Link href="/sign-in" className="t-accent">Sign in</Link></p>
      </AuthCard>
    </AuthLayout>
  );
}
