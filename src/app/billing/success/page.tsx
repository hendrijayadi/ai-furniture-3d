import Link from "next/link";
import { CheckmarkCircle02Icon, SparklesIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { Backdrop } from "@/components/Backdrop";

export const metadata = { title: "Payment successful" };

export default function Success() {
  return (
    <>
      <Backdrop />
      <div className="center-page">
        <div className="glass panel-lg col g20 center" style={{ maxWidth: 460, textAlign: "center" }}>
          <span className="row center" style={{ width: 64, height: 64, borderRadius: 50, background: "#3ccf7a1f", color: "var(--success)" }}><Icon icon={CheckmarkCircle02Icon} size={32} /></span>
          <div className="col g8"><h1 className="h3">You’re on Pro</h1><p className="para-sm t-secondary">600 credits were added to your account. A receipt is on its way to your inbox.</p></div>
          <div className="col g8 w-full" style={{ padding: 16, borderRadius: 14, background: "var(--surface-field)" }}>
            {[["Plan", "Forma Pro · Yearly"], ["Paid", "$170.94"], ["Next renewal", "Dec 18, 2027"], ["Receipt", "INV-2412-0042"]].map(([k, v]) => <div key={k} className="row between para-sm"><span className="t-secondary">{k}</span><span className="t-primary">{v}</span></div>)}
          </div>
          <div className="row g12 w-full">
            <Link href="/billing/history" className="btn btn-secondary grow">View receipt</Link>
            <Link href="/generate" className="btn btn-primary grow">Start creating <Icon icon={SparklesIcon} size={16} /></Link>
          </div>
        </div>
      </div>
    </>
  );
}
