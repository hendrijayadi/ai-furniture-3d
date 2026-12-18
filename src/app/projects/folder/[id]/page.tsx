import { Suspense } from "react";
import { ProjectsView } from "@/components/ProjectsView";
import { folders } from "@/lib/data";
export function generateStaticParams() { return folders.map((f) => ({ id: f.id })); }
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense><Content params={params} /></Suspense>;
}

async function Content({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProjectsView folderId={id} />;
}
