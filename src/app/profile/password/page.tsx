"use client";
import { useState } from "react";
import { LockIcon, ViewIcon, ViewOffIcon, Tick02Icon, ComputerIcon, SmartPhone01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SettingsShell, Card, Field, SettingRow } from "@/components/settings/SettingsShell";

export default function Password() {
  const [cur, setCur] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(false);
  const [twofa, setTwofa] = useState(false);
  const rules = [["At least 8 characters", pw.length >= 8], ["One number", /\d/.test(pw)], ["One uppercase letter", /[A-Z]/.test(pw)]] as const;
  const ok = cur && rules.every((r) => r[1]) && pw === pw2;
  return (
    <SettingsShell title="Security" subtitle="Password, two-step sign-in and devices">
      <Card title="Change password">
        {done ? (
          <div className="row g12 para-sm" style={{ color: "var(--success)" }}><Icon icon={Tick02Icon} size={18} /> Password updated. Other devices were signed out.</div>
        ) : (
          <form className="col g12" onSubmit={(e) => { e.preventDefault(); if (ok) setDone(true); }} style={{ maxWidth: 480 }}>
            <Field label="Current password"><span className="input"><Icon icon={LockIcon} size={18} /><input type={show ? "text" : "password"} value={cur} onChange={(e) => setCur(e.target.value)} /></span></Field>
            <Field label="New password"><span className="input"><Icon icon={LockIcon} size={18} /><input type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} /><button type="button" onClick={() => setShow(!show)} aria-label="Show password"><Icon icon={show ? ViewOffIcon : ViewIcon} size={18} /></button></span></Field>
            <div className="col g4">{rules.map(([r, v]) => <span key={r} className="para-xs row g6" style={{ color: v ? "var(--success)" : "var(--text-secondary)" }}><Icon icon={Tick02Icon} size={12} />{r}</span>)}</div>
            <Field label="Confirm new password" hint={pw2 && pw !== pw2 ? "Passwords don't match" : undefined}><span className="input"><Icon icon={LockIcon} size={18} /><input type={show ? "text" : "password"} value={pw2} onChange={(e) => setPw2(e.target.value)} /></span></Field>
            <div><button className="btn btn-primary" disabled={!ok}>Update password</button></div>
          </form>
        )}
      </Card>
      <Card title="Two-step sign-in">
        <SettingRow title="Authenticator app" sub="Ask for a code when you sign in on a new device" last><input type="checkbox" className="toggle" checked={twofa} onChange={(e) => setTwofa(e.target.checked)} /></SettingRow>
      </Card>
      <Card title="Signed-in devices" action={<button className="btn btn-ghost btn-sm">Sign out others</button>}>
        <div className="col">
          <SettingRow title="MacBook Pro · Chrome" sub="Bali, Indonesia · This device"><Icon icon={ComputerIcon} size={18} /></SettingRow>
          <SettingRow title="iPhone 16 · Forma app" sub="Bali, Indonesia · 2 hours ago" last><Icon icon={SmartPhone01Icon} size={18} /></SettingRow>
        </div>
      </Card>
    </SettingsShell>
  );
}
