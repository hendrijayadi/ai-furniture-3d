import Link from "next/link";
import { Alert02Icon, RefreshIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { Backdrop } from "@/components/Backdrop";

export const metadata = { title: "Payment failed" };

export default function Failed() {
  return (
    <>
      <Backdrop />
      <div className="center-page">
        <div className="glass panel-lg col g20 center" style={{ maxWidth: 460, textAlign: "center" }}>
          <span className="row center" style={{ width: 64, height: 64, borderRadius: 50, background: "var(--danger-soft)", color: "var(--danger)" }}><Icon icon={Alert02Icon} size={30} /></span>
          <div className="col g8"><h1 className="h3">Payment didn’t go through</h1><p className="para-sm t-secondary">Your bank declined the card ending in 0002. You haven’t been charged, and your plan hasn’t changed.</p></div>
          <ul className="col g8 w-full para-sm t-body" style={{ textAlign: "left", padding: 16, borderRadius: 14, background: "var(--surface-field)", listStyle: "none", margin: 0 }}>
            <li>• Check the card number, expiry and CVC</li>
            <li>• Make sure online payments are turned on</li>
            <li>• Try PayPal or bank transfer instead</li>
          </ul>
          <div className="row g12 w-full">
            <Link href="/help" className="btn btn-secondary grow">Contact support</Link>
            <Link href="/billing/checkout" className="btn btn-primary grow"><Icon icon={RefreshIcon} size={16} /> Try again</Link>
          </div>
        </div>
      </div>
    </>
  );
}
