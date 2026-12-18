import { Suspense } from "react";
import { ShareView, type ShareStep } from "@/components/share/ShareView";
const steps: ShareStep[] = ["invite", "comments", "versions"];
export function generateStaticParams() { return [{ step: [] }, ...steps.map((s) => ({ step: [s] }))]; }
export const metadata = { title: "Share & Collaborate" };
export default function Page({ params }: { params: Promise<{ step?: string[] }> }) {
  return <Suspense><Content params={params} /></Suspense>;
}

async function Content({ params }: { params: Promise<{ step?: string[] }> }) {
  const { step } = await params;
  const s = (step?.[0] ?? "invite") as ShareStep;
  return <ShareView step={steps.includes(s) ? s : "invite"} />;
}
