import type { Metadata } from "next";
import { requireSession } from "@/lib/require-session";
import { JoinedEventsView } from "@/components/events/joined-events-view";

export const metadata: Metadata = {
  title: "Joined Events",
  description: "Track the community events you have joined on SocialServe.",
};

export default async function JoinedEventsPage() {
  await requireSession("/joined-events");

  return (
    <main className="section-mint relative overflow-hidden">
      <div className="hero-ambient hero-ambient-b" aria-hidden="true" style={{ opacity: 0.3 }} />
      <div className="blob blob-green absolute left-[6%] top-24 h-20 w-20 opacity-20 blur-sm" aria-hidden="true" />
      <div className="relative">
        <JoinedEventsView />
      </div>
    </main>
  );
}
