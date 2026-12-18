import Link from "next/link";
import { Search01Icon, Folder01Icon, Home01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";
import { SystemState } from "@/components/SystemState";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SystemState big="404" icon={Search01Icon} title="We can't find that page"
      body="The link may be old, or the room was moved or deleted by its owner."
      actions={<><Link href="/projects" className="btn btn-secondary">Open projects <Icon icon={Folder01Icon} size={16} /></Link><Link href="/home" className="btn btn-primary">Go to home <Icon icon={Home01Icon} size={16} /></Link></>}
      links={[
        { label: "Library", img: "/products/oak-dining-chair.webp", href: "/library" },
        { label: "Living room", img: "/products/boucle-sofa.webp", href: "/projects/folder/living-room-refresh" },
        { label: "Dining room", img: "/products/oak-round-table.webp", href: "/projects/folder/dining" },
      ]} />
  );
}
