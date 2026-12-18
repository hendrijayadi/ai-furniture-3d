import { Suspense } from "react";
import { ExportView, type ExportStep } from "@/components/render/ExportView";
const steps: ExportStep[] = ["options", "cutlist", "exporting", "success"];
export function generateStaticParams() { return [{ step: [] }, ...steps.map((s) => ({ step: [s] }))]; }
export const metadata = { title: "Export" };
export default function Page({ params }: { params: Promise<{ step?: string[] }> }) {
  return <Suspense><Content params={params} /></Suspense>;
}

async function Content({ params }: { params: Promise<{ step?: string[] }> }) {
  const { step } = await params;
  const s = (step?.[0] ?? "options") as ExportStep;
  return <ExportView step={steps.includes(s) ? s : "options"} />;
}
