import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { requireSession } from "@/lib/require-session";
import { CreateEventForm } from "@/components/events/create-event-form";

export const metadata: Metadata = {
  title: "Create Event",
  description: "Create a community social development event on SocialServe.",
};

export default async function CreateEventPage() {
  await requireSession("/create-event");

  return (
    <main className="hero-surface grain-overlay relative overflow-hidden">
      <div className="hero-ambient hero-ambient-a" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-b" aria-hidden="true" style={{ top: "15%", right: "-4%" }} />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 relative">
      <div className="mb-10 max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-4 py-1.5 text-sm font-medium text-primary shadow-sm backdrop-blur-sm dark:bg-card/60">
          <Sparkles className="h-4 w-4" />
          Make a difference
        </span>
        <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl text-balance">
          Create an event
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          Organize a cleanup, donation drive, or community initiative and invite others to show up for something that matters.
        </p>
      </div>

      <CreateEventForm />
      </div>
    </main>
  );
}
