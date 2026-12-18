import { RenderView, type RenderStep } from "@/components/render/RenderView";
const steps: RenderStep[] = ["preview", "settings", "progress", "gallery"];
export function generateStaticParams() { return [{ step: [] }, ...steps.map((s) => ({ step: [s] }))]; }
export const metadata = { title: "Preview & Render" };
export default async function Page({ params }: { params: Promise<{ step?: string[] }> }) {
  const { step } = await params;
  const s = (step?.[0] ?? "preview") as RenderStep;
  return <RenderView step={steps.includes(s) ? s : "preview"} />;
}
