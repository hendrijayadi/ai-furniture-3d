"use client";
import Link from "next/link";
export function LibraryTabs({ active }: { active: "Catalog" | "My assets" | "Materials" }) {
  return (
    <div className="segmented glass">
      <Link href="/library" className={active === "Catalog" ? "active" : ""}>Catalog</Link>
      <Link href="/library/mine" className={active === "My assets" ? "active" : ""}>My assets</Link>
      <Link href="/library/materials" className={active === "Materials" ? "active" : ""}>Materials</Link>
    </div>
  );
}
