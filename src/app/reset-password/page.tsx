"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight01Icon, LockIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AuthLayout, AuthCard, SavedCaption } from "@/components/AuthLayout";

export default function ResetPassword() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const ok = pw.length >= 8 && /\d/.test(pw);
  return (
    <AuthLayout caption={<SavedCaption />}>
      <AuthCard>
        <div className="col g8">
          <h1 style={{ fontSize: 24, lineHeight: "32px", fontWeight: 500 }}>Set a new password</h1>
          <p className="para-sm t-body">Use at least 8 characters with a number. You’ll sign in with it from now on.</p>
        </div>
        <form className="col g20" onSubmit={(e) => { e.preventDefault(); if (ok) router.push("/sign-in"); }}>
          <label className="col g8"><span className="label">New password</span>
            <span className="input"><Icon icon={LockIcon} size={18} /><input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="At least 8 characters" autoFocus /></span>
          </label>
          <button className="btn btn-primary btn-lg btn-block" disabled={!ok}>Update password <Icon icon={ArrowRight01Icon} size={18} /></button>
        </form>
        <p className="para-xs t-secondary" style={{ textAlign: "center" }}>Link expired? <Link href="/forgot-password" className="t-accent">Send a new link</Link></p>
      </AuthCard>
    </AuthLayout>
  );
}
