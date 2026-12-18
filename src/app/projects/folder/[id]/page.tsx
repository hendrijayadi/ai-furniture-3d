import { ProjectsView } from "@/components/ProjectsView";
import { folders } from "@/lib/data";
export function generateStaticParams() { return folders.map((f) => ({ id: f.id })); }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProjectsView folderId={id} />;
}
