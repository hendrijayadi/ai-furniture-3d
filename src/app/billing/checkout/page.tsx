"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CreditCardIcon, BankIcon, LockIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { AppShell } from "@/components/AppShell";
import { BackTitle, Field } from "@/components/settings/SettingsShell";

function Checkout() {
  const router = useRouter();
  const q = useSearchParams();
  const yearly = q.get("cycle") !== "monthly";
  const [method, setMethod] = useState("Card");
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState(false);
  const [card, setCard] = useState("4242 4242 4242 4242");
  const [busy, setBusy] = useState(false);
  const base = yearly ? 192 : 20;
  const disc = yearly ? 38 : 0;
  const promoOff = applied ? 10 : 0;
  const tax = +((base - disc - promoOff) * 0.11).toFixed(2);
  const total = (base - disc - promoOff + tax).toFixed(2);
  const pay = () => {
    setBusy(true);
    setTimeout(() => router.push(card.replace(/\s/g, "").endsWith("0002") ? "/billing/failed" : "/billing/success"), 1200);
  };
  return (
    <AppShell title={<BackTitle title="Checkout" sub="Upgrade to Pro" back="/billing" />} search={false} actions={<></>}>
      <div className="row g24 wrap" style={{ alignItems: "flex-start" }}>
        <div className="col g16" style={{ flex: "1 1 520px" }}>
          <section className="glass panel col g16">
            <h2 className="label-lg">Payment method</h2>
            <div className="grid-3" style={{ gap: 10 }}>
              {[["Card", CreditCardIcon], ["PayPal", CreditCardIcon], ["Bank transfer", BankIcon]].map(([l, ic]) => (
                <button key={l as string} className={`pay-opt ${method === l ? "active" : ""}`} onClick={() => setMethod(l as string)}>
                  <Icon icon={ic as typeof CreditCardIcon} size={18} />{l as string}
                </button>
              ))}
            </div>
            {method === "Card" && (
              <div className="col g12">
                <Field label="Name on card"><span className="input"><input defaultValue="Mira Santoso" /></span></Field>
                <Field label="Card number" hint="Tip: a card ending in 0002 shows the failed payment screen"><span className="input"><Icon icon={CreditCardIcon} size={18} /><input value={card} onChange={(e) => setCard(e.target.value)} inputMode="numeric" /></span></Field>
                <div className="row g12"><Field label="Expiry"><span className="input"><input defaultValue="08 / 28" /></span></Field><Field label="CVC"><span className="input"><input defaultValue="•••" /></span></Field></div>
              </div>
            )}
            {method === "PayPal" && <p className="para-sm t-secondary">You’ll be sent to PayPal to confirm, then brought back here.</p>}
            {method === "Bank transfer" && <p className="para-sm t-secondary">We’ll email you an invoice with transfer details. Pro starts once the payment clears, usually within one business day.</p>}
          </section>
          <section className="glass panel col g12">
            <h2 className="label-lg">Billing address</h2>
            <Field label="Address"><span className="input"><input defaultValue="Jl. Raya Ubud No. 18" /></span></Field>
            <div className="row g12 wrap">
              <Field label="City"><span className="input"><input defaultValue="Gianyar" /></span></Field>
              <Field label="Postal code"><span className="input"><input defaultValue="80571" /></span></Field>
              <Field label="Country"><span className="input"><select defaultValue="Indonesia"><option>Indonesia</option><option>Singapore</option><option>Australia</option><option>United States</option></select></span></Field>
            </div>
          </section>
        </div>
        <aside className="glass panel col g16" style={{ flex: "1 1 320px", maxWidth: 420, position: "sticky", top: 0 }}>
          <h2 className="label-lg">Order summary</h2>
          <div className="row between"><div className="col"><span className="label-sm">Forma Pro</span><span className="para-xs t-secondary">{yearly ? "Yearly · 12 months" : "Monthly"}</span></div><span className="label-sm">${base.toFixed(2)}</span></div>
          {disc > 0 && <div className="row between para-sm"><span className="t-secondary">Yearly discount</span><span className="t-success" style={{ color: "var(--success)" }}>−${disc.toFixed(2)}</span></div>}
          {applied && <div className="row between para-sm"><span className="t-secondary">Promo FORMA10</span><span style={{ color: "var(--success)" }}>−$10.00</span></div>}
          <div className="row between para-sm"><span className="t-secondary">Tax (11%)</span><span className="t-body">${tax.toFixed(2)}</span></div>
          <div className="row g8">
            <span className="input grow" style={{ height: 40 }}><input placeholder="Promo code" value={promo} onChange={(e) => setPromo(e.target.value)} /></span>
            <button className="btn btn-secondary btn-sm" onClick={() => setApplied(promo.trim().toUpperCase() === "FORMA10")}>{applied ? <Icon icon={Tick02Icon} size={14} /> : "Apply"}</button>
          </div>
          {promo && !applied && <span className="para-xs t-secondary">Try FORMA10</span>}
          <div className="row between" style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 16 }}><span className="label-md">Total today</span><span className="h4">${total}</span></div>
          <button className="btn btn-primary btn-lg btn-block" onClick={pay} disabled={busy}>{busy ? <span className="spinner" /> : <Icon icon={LockIcon} size={16} />} {busy ? "Processing…" : `Pay $${total}`}</button>
          <p className="para-xs t-secondary" style={{ textAlign: "center" }}>Cancel any time. By paying you agree to the <Link href="/help" className="t-body">terms</Link>.</p>
        </aside>
      </div>
    </AppShell>
  );
}

export default function Page() { return <Suspense><Checkout /></Suspense>; }
