"use client";
import Link from "next/link";
import { CreditCardIcon, Download04Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SettingsShell, Card } from "@/components/settings/SettingsShell";

const invoices = [
  ["INV-2412-0042", "Dec 18, 2026", "Pro · Yearly", "$170.94", "Paid"],
  ["INV-2411-0318", "Nov 30, 2026", "500 credits", "$18.00", "Paid"],
  ["INV-2410-0207", "Oct 12, 2026", "200 credits", "$8.00", "Paid"],
  ["INV-2409-0155", "Sep 28, 2026", "500 credits", "$18.00", "Failed"],
  ["INV-2408-0091", "Aug 14, 2026", "200 credits", "$8.00", "Paid"],
];

export default function History() {
  return (
    <SettingsShell title="Billing" subtitle="Plan, payment method and invoices">
      <div className="grid-2" style={{ gap: 16 }}>
        <Card title="Current plan" action={<Link href="/billing" className="btn btn-secondary btn-sm">Change plan</Link>}>
          <div className="row g8" style={{ alignItems: "baseline" }}><span className="h2">Pro</span><span className="para-sm t-secondary">$16 / month, billed yearly</span></div>
          <span className="progress"><span style={{ width: "59%" }} /></span>
          <span className="para-xs t-secondary">352 of 600 credits used · Renews Jan 1</span>
        </Card>
        <Card title="Payment method" action={<button className="btn btn-secondary btn-sm">Update</button>}>
          <div className="row g12" style={{ padding: 14, borderRadius: 14, background: "var(--surface-field)" }}>
            <span className="row center" style={{ width: 44, height: 30, borderRadius: 6, background: "#1a1f71", color: "#fff", fontSize: 11, fontWeight: 700 }}>VISA</span>
            <div className="col grow"><span className="label-sm">Visa ending in 4242</span><span className="para-xs t-secondary">Expires 08/28</span></div>
            <Icon icon={CreditCardIcon} size={18} />
          </div>
          <span className="para-xs t-secondary">Receipts go to your account email</span>
        </Card>
      </div>
      <Card title="Invoices" action={<button className="btn btn-ghost btn-sm"><Icon icon={Download04Icon} size={14} /> Download all</button>}>
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead><tr><th>Invoice</th><th>Date</th><th>Item</th><th>Amount</th><th>Status</th><th /></tr></thead>
            <tbody>
              {invoices.map(([id, d, it, a, s]) => (
                <tr key={id}>
                  <td className="mono t-primary">{id}</td><td>{d}</td><td>{it}</td><td className="t-primary">{a}</td>
                  <td><span className={`tag ${s === "Paid" ? "success" : "danger"}`} style={{ padding: "3px 8px" }}>{s}</span></td>
                  <td style={{ textAlign: "right" }}>{s === "Paid" ? <button className="icon-btn" aria-label={`Download ${id}`} style={{ width: 32, height: 32 }}><Icon icon={Download04Icon} size={16} /></button> : <Link href="/billing/failed" className="label-xs t-accent">Details</Link>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </SettingsShell>
  );
}
