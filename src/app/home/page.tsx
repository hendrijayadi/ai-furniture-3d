"use client";
import { AppShell } from "@/components/AppShell";
import { DashboardBody } from "@/components/Dashboard";
import { user } from "@/lib/data";

export default function Dashboard() {
  return (
    <AppShell title={`Good morning, ${user.first}`} subtitle="Pick up where you left off, or describe something new.">
      <DashboardBody />
    </AppShell>
  );
}
