import { Suspense } from "react";
import { Editor } from "@/components/editor/Editor";
export const metadata = { title: "3D Editor" };
export default function Page() { return <Suspense><Editor /></Suspense>; }
