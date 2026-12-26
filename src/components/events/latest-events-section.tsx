"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLatestEvents } from "@/lib/api";
import type { Event } from "@/lib/types/event";
import { EventCard } from "@/components/events/event-card";
import { EventCardSkeleton } from "@/components/events/event-card-skeleton";
import { EventsEmptyState } from "@/components/events/events-empty-state";
import { EventsErrorState } from "@/components/events/events-error-state";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

export function LatestEventsSection({ embedded = false }: { embedded?: boolean }) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getLatestEvents();
      setEvents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load latest events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, []);

  const content = (
    <>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Latest opportunities</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Upcoming events from the community</h2>
          <p className="mt-4 text-muted-foreground">Freshly posted events that need volunteers and neighbors like you. Join one and make a real difference.</p>
        </Reveal>
        <Reveal delay={80}>
          <Button asChild variant="outline" className="self-start bg-white/60 dark:bg-card/50">
            <Link href="/upcoming-events">View all events <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </Reveal>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <EventCardSkeleton key={i} />)}
        </div>
      ) : error ? (
        <EventsErrorState message={error} onRetry={() => void load()} />
      ) : events.length === 0 ? (
        <EventsEmptyState title="No upcoming events yet" description="When organizers publish new community events, the latest ones will appear here. Check back soon or be the first to create one." />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {events.map((event, i) => (
            <Reveal key={event._id} delay={i * 70}>
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>
      )}
    </>
  );

  if (embedded) return content;
  return <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">{content}</section>;
}
