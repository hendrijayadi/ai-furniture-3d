"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AuthLayout, AuthCard, SavedCaption } from "@/components/AuthLayout";

export default function CheckEmail() {
  const [sent, setSent] = useState(false);
  return (
    <AuthLayout caption={<SavedCaption />}>
      <AuthCard>
        <div className="col g8">
          <h1 style={{ fontSize: 24, lineHeight: "32px", fontWeight: 500 }}>Check your email</h1>
          <p className="para-sm t-body">We sent a reset link to mira@formastudio.co. The link works for 30 minutes.</p>
        </div>
        <Link href="/reset-password" className="btn btn-primary btn-lg btn-block">Open email app <Icon icon={ArrowRight01Icon} size={18} /></Link>
        <p className="para-xs t-secondary" style={{ textAlign: "center" }}>
          {sent ? <span className="t-success">A new link is on its way.</span> : <>Didn’t get it? <button className="t-accent para-xs" onClick={() => setSent(true)}>Resend link</button></>}
        </p>
      </AuthCard>
    </AuthLayout>
  );
}
