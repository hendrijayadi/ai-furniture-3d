import { Suspense } from "react";
import { ImageGenerate } from "@/components/generate/GenerateForm";
export const metadata = { title: "Image to 3D" };
export default function Page() { return <Suspense><ImageGenerate /></Suspense>; }
