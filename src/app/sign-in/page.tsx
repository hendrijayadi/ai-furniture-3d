/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight01Icon, GoogleIcon, AppleIcon, Mail01Icon, LockIcon, ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AuthLayout, AuthCard, SavedCaption } from "@/components/AuthLayout";

const recent = [
  { name: "Walnut coffee table", meta: "Edited 2 h ago", img: "/products/walnut-coffee-table.webp" },
  { name: "Ribbed oak sideboard", meta: "Edited yesterday", img: "/products/ribbed-oak-sideboard.webp" },
  { name: "Ceramic table lamp", meta: "Edited 3 days ago", img: "/products/ceramic-table-lamp.webp" },
];

export default function SignIn() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("mira@formastudio.co");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return setErr("Enter a valid email address.");
    if (pw.length < 8) return setErr("Your password has at least 8 characters.");
    router.push("/home");
  };
  return (
    <AuthLayout caption={<SavedCaption />} side={
      <div className="glass col g8" style={{ padding: 12, borderRadius: 22 }}>
        <span className="label-sm" style={{ padding: "4px 4px 6px" }}>Pick up where you left off</span>
        {recent.map((r, i) => (
          <Link href="/editor" key={r.name} className={`list-row ${i === 0 ? "active" : ""}`}>
            <span className="thumb"><img src={r.img} alt="" /></span>
            <span className="col"><span className="label-sm">{r.name}</span><span className="para-xs t-secondary">{r.meta}</span></span>
          </Link>
        ))}
      </div>
    }>
      <AuthCard>
        <div className="col g8">
          <h1 className="h4" style={{ fontSize: 24, lineHeight: "32px" }}>Welcome back</h1>
          <p className="para-sm t-body">Sign in to keep working on your lamps, tables and sofas.</p>
        </div>
        <div className="col g10">
          <button className="social row center g8 label-sm" onClick={() => router.push("/home")}><Icon icon={GoogleIcon} size={18} />Continue with Google</button>
          <button className="social row center g8 label-sm" onClick={() => router.push("/home")}><Icon icon={AppleIcon} size={18} />Continue with Apple</button>
        </div>
        <div className="or">or sign in with email</div>
        <form className="col g16" onSubmit={submit}>
          <label className="col g8"><span className="label">Email</span>
            <span className="input"><Icon icon={Mail01Icon} size={18} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></span>
          </label>
          <label className="col g8"><span className="label">Password</span>
            <span className="input"><Icon icon={LockIcon} size={18} /><input type={show ? "text" : "password"} value={pw} onChange={(e) => { setPw(e.target.value); setErr(""); }} placeholder="Your password" autoFocus />
              <button type="button" onClick={() => setShow(!show)} aria-label="Show password"><Icon icon={show ? ViewOffIcon : ViewIcon} size={18} /></button>
            </span>
          </label>
          {err && <p className="para-xs t-danger">{err}</p>}
          <div className="row between">
            <label className="row g8 para-xs t-body"><input type="checkbox" className="checkbox" defaultChecked />Keep me signed in</label>
            <Link href="/forgot-password" className="para-xs t-accent">Forgot password?</Link>
          </div>
          <button className="btn btn-primary btn-lg btn-block" type="submit">Sign in <Icon icon={ArrowRight01Icon} size={18} /></button>
        </form>
        <p className="para-xs t-secondary" style={{ textAlign: "center" }}>New to Forma Studio? <Link href="/sign-up" className="t-accent">Create an account</Link></p>
      </AuthCard>
    </AuthLayout>
  );
}
