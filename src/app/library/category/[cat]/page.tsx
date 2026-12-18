import { Suspense } from "react";
import { CategoryView } from "@/components/library/CategoryView";
const cats = ["seating", "tables", "sofas", "lighting", "storage", "shelving"];
export function generateStaticParams() { return cats.map((cat) => ({ cat })); }
export default function Page({ params }: { params: Promise<{ cat: string }> }) {
  return <Suspense><Content params={params} /></Suspense>;
}

async function Content({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  return <CategoryView cat={cat} />;
}
