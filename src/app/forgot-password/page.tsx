"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight01Icon, Mail01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AuthLayout, AuthCard, SavedCaption } from "@/components/AuthLayout";

export default function Forgot() {
  const router = useRouter();
  return (
    <AuthLayout caption={<SavedCaption />}>
      <AuthCard>
        <div className="col g8">
          <h1 style={{ fontSize: 24, lineHeight: "32px", fontWeight: 500 }}>Reset your password</h1>
          <p className="para-sm t-body">Enter the email you use for Forma Studio and we’ll send you a link to set a new password.</p>
        </div>
        <form className="col g20" onSubmit={(e) => { e.preventDefault(); router.push("/check-email"); }}>
          <label className="col g8"><span className="label">Email</span>
            <span className="input"><Icon icon={Mail01Icon} size={18} /><input type="email" defaultValue="mira@formastudio.co" required /></span>
          </label>
          <button className="btn btn-primary btn-lg btn-block">Send reset link <Icon icon={ArrowRight01Icon} size={18} /></button>
        </form>
        <p className="para-xs t-secondary" style={{ textAlign: "center" }}>Remembered it? <Link href="/sign-in" className="t-accent">Back to sign in</Link></p>
      </AuthCard>
    </AuthLayout>
  );
}
