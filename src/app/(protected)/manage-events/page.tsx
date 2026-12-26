import type { Metadata } from "next";
import { requireSession } from "@/lib/require-session";
import { ManageEventsView } from "@/components/events/manage-events-view";

export const metadata: Metadata = {
  title: "Manage Events",
  description: "Manage the community events you created on SocialServe.",
};

export default async function ManageEventsPage() {
  await requireSession("/manage-events");

  return (
    <main className="section-sage relative overflow-hidden">
      <div className="hero-ambient hero-ambient-a" aria-hidden="true" style={{ opacity: 0.35 }} />
      <div className="blob blob-lime absolute right-[8%] top-20 h-24 w-24 opacity-30 blur-sm" aria-hidden="true" />
      <div className="relative">
        <ManageEventsView />
      </div>
    </main>
  );
}
