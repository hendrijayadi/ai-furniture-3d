import { AssetDetail } from "@/components/library/AssetDetail";
import { products } from "@/lib/data";
export function generateStaticParams() { return products.map((p) => ({ id: p.id })); }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AssetDetail id={id} />;
}
