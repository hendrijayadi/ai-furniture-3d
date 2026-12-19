"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { WifiDisconnected01Icon, RefreshIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SystemState } from "@/components/SystemState";

export default function Offline() {
  const router = useRouter();
  const [checking, setChecking] = useState(false);
  return (
    <SystemState icon={WifiDisconnected01Icon} title="You're offline"
      body="Your last changes are saved on this device and will sync when you're back online. AI generation and renders need a connection."
      actions={<>
        <Link href="/projects" className="btn btn-secondary">Open saved projects</Link>
        <button className="btn btn-primary" onClick={() => { setChecking(true); setTimeout(() => { if (navigator.onLine) router.push("/home"); else setChecking(false); }, 900); }}>
          {checking ? <span className="spinner" /> : <Icon icon={RefreshIcon} size={16} />} {checking ? "Checking…" : "Try again"}
        </button>
      </>} />
  );
}
