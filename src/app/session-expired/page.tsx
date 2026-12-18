import Link from "next/link";
import { Clock01Icon } from "@hugeicons/core-free-icons";
import { SystemState } from "@/components/SystemState";

export const metadata = { title: "Session expired" };

export default function SessionExpired() {
  return (
    <SystemState icon={Clock01Icon} title="Your session expired"
      body="For your security we signed you out after 12 hours of inactivity. Your work was saved."
      actions={<><Link href="/" className="btn btn-secondary">Back to start</Link><Link href="/sign-in" className="btn btn-primary">Sign in again</Link></>} />
  );
}
