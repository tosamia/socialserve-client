import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { UpcomingEventsBrowser } from "@/components/events/upcoming-events-browser";

export const metadata: Metadata = {
  title: "Upcoming Events",
  description: "Browse upcoming social development events and find meaningful ways to support your community.",
};

export default function UpcomingEventsPage() {
  return (
    <main className="hero-surface grain-overlay relative overflow-hidden">
      <div className="hero-ambient hero-ambient-a" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-b" aria-hidden="true" style={{ top: "20%", right: "-5%" }} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 relative">
        <div className="mb-10 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-4 py-1.5 text-sm font-medium text-primary shadow-sm backdrop-blur-sm dark:bg-card/60">
            <Sparkles className="h-4 w-4" />
            Get involved locally
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl text-balance">
            Upcoming community events
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Explore volunteer opportunities near you. Search by name, filter by event type, and find a cause that fits your time and heart.
          </p>
        </div>

        <UpcomingEventsBrowser />
      </div>
    </main>
  );
}
