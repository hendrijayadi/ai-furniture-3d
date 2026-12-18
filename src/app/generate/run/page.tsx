import { Suspense } from "react";
import { GenerateRun } from "@/components/generate/GenerateRun";
export const metadata = { title: "Generating" };
export default function Page() { return <Suspense><GenerateRun /></Suspense>; }
