import { Suspense } from "react";
import { TextGenerate } from "@/components/generate/GenerateForm";
export const metadata = { title: "Generate" };
export default function Page() { return <Suspense><TextGenerate /></Suspense>; }
