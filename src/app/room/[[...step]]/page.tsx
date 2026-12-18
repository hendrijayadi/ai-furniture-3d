import { RoomBuilder, type RoomStep } from "@/components/room/RoomBuilder";
const steps: RoomStep[] = ["setup", "place", "finish", "snap", "plan", "ar"];
export function generateStaticParams() { return [{ step: [] }, ...steps.map((s) => ({ step: [s] }))]; }
export const metadata = { title: "Room Builder" };
export default async function Page({ params }: { params: Promise<{ step?: string[] }> }) {
  const { step } = await params;
  const s = (step?.[0] ?? "setup") as RoomStep;
  return <RoomBuilder initial={steps.includes(s) ? s : "setup"} />;
}
