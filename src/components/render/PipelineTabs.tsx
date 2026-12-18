"use client";
import Link from "next/link";
export function PipelineTabs({ active }: { active: "Preview" | "Render" | "Export" }) {
  return (
    <div className="segmented glass" style={{ position: "absolute", left: "50%", top: 0, transform: "translateX(-50%)", zIndex: 11 }}>
      <Link href="/render" className={active === "Preview" ? "active" : ""}>Preview</Link>
      <Link href="/render/settings" className={active === "Render" ? "active" : ""}>Render</Link>
      <Link href="/export" className={active === "Export" ? "active" : ""}>Export</Link>
    </div>
  );
}
