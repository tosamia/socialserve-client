"use client";

import { useEffect, useState } from "react";
import { Search, SlidersHorizontal, X, MapPin } from "lucide-react";
import { EVENT_TYPES } from "@/lib/types/event";
import type { Event, EventsMeta } from "@/lib/types/event";
import { getUpcomingEvents } from "@/lib/api";
import { EventCard } from "@/components/events/event-card";
import { EventCardSkeleton } from "@/components/events/event-card-skeleton";
import { EventsEmptyState } from "@/components/events/events-empty-state";
import { EventsErrorState } from "@/components/events/events-error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Reveal } from "@/components/shared/reveal";

const PAGE_LIMIT = 9;

export function UpcomingEventsBrowser() {
  const [events, setEvents] = useState<Event[]>([]);
  const [meta, setMeta] = useState<EventsMeta>({ page: 1, limit: PAGE_LIMIT, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Inputs (what user is typing/selecting)
  const [searchInput, setSearchInput] = useState("");
  const [typeInput, setTypeInput] = useState("");

  // Applied query (drives fetch)
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getUpcomingEvents({
        search: search || undefined,
        type: type || undefined,
        page,
        limit: PAGE_LIMIT,
      });
      setEvents(res.data);
      setMeta(res.meta);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, type, page]);

  const applyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
    setType(typeInput);
  };

  const clearFilters = () => {
    setSearchInput("");
    setTypeInput("");
    setSearch("");
    setType("");
    setPage(1);
  };

  const hasActiveFilters = Boolean(search || type);

  return (
    <div className="space-y-8">
      <div className="rounded-[1.75rem] border border-white/70 bg-white/78 p-5 shadow-[0_20px_50px_-24px_rgba(18,61,50,0.2)] backdrop-blur-md dark:border-border/70 dark:bg-card/78 sm:p-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">Find your next event</p>
            <p className="mt-1 text-sm text-muted-foreground">Search by name or location and filter by the kind of impact you want to make.</p>
          </div>
          {hasActiveFilters ? (
            <p className="text-xs font-medium text-primary">Filters active</p>
          ) : null}
        </div>

        <form onSubmit={applyFilters} className="grid gap-4 lg:grid-cols-[1fr_260px_auto] lg:items-end">
          <label className="space-y-2">
            <span className="text-sm font-medium text-foreground">Search events</span>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by title or location"
                className="pl-10"
                aria-label="Search events by title or location"
              />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-foreground">Event type</span>
            <div className="relative">
              <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                value={typeInput}
                onChange={(e) => setTypeInput(e.target.value)}
                className="flex h-11 w-full appearance-none rounded-xl border border-input bg-white/85 px-4 py-2 pl-10 pr-10 text-sm text-foreground shadow-xs outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 dark:bg-card/85"
                aria-label="Filter by event type"
              >
                <option value="">All event types</option>
                {EVENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
            </div>
          </label>

          <div className="flex gap-3">
            <Button type="submit" className="flex-1 lg:min-w-[130px]">Apply filters</Button>
            {hasActiveFilters ? (
              <Button type="button" variant="outline" onClick={clearFilters} className="flex-1 lg:flex-none">
                <X className="h-4 w-4" /> Clear
              </Button>
            ) : null}
          </div>
        </form>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary"><MapPin className="h-3.5 w-3.5" /></span>
          {loading ? (
            <span>Finding community events...</span>
          ) : error ? (
            <span>Unable to load events.</span>
          ) : (
            <span>
              Showing <span className="font-semibold text-foreground">{events.length}</span> of{" "}
              <span className="font-semibold text-foreground">{meta.total}</span> upcoming {meta.total === 1 ? "event" : "events"}
              {search ? <> for <span className="font-medium text-foreground">&ldquo;{search}&rdquo;</span></> : null}
              {type ? <> in <span className="font-medium text-foreground">{type}</span></> : null}
            </span>
          )}
        </div>
        {hasActiveFilters && !loading ? (
          <div className="flex flex-wrap gap-2">
            {search ? <span className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">Search: {search}</span> : null}
            {type ? <span className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">Type: {type}</span> : null}
          </div>
        ) : null}
      </div>

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: PAGE_LIMIT }).map((_, i) => (
            <EventCardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <EventsErrorState message={error} onRetry={() => void load()} />
      ) : events.length === 0 ? (
        <EventsEmptyState
          title={hasActiveFilters ? "No events match your filters" : "No upcoming events yet"}
          description={
            hasActiveFilters
              ? "Try a different search term or event type. You can also clear filters to see all upcoming events."
              : "When organizers create new events, they will appear here. Check back soon or create one yourself."
          }
        />
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {events.map((event, i) => (
              <Reveal key={event._id} delay={i * 60}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>

          {meta.totalPages > 1 ? (
            <div className="flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-8 sm:flex-row">
              <p className="text-sm text-muted-foreground">
                Page <span className="font-medium text-foreground">{meta.page}</span> of{" "}
                <span className="font-medium text-foreground">{meta.totalPages}</span>
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={meta.page <= 1 || loading}
                >
                  Previous
                </Button>
                <div className="hidden items-center gap-1 sm:flex">
                  {Array.from({ length: meta.totalPages }, (_, i) => i + 1)
                    .filter((p) => p === 1 || p === meta.totalPages || Math.abs(p - meta.page) <= 1)
                    .map((p, idx, arr) => {
                      const prev = arr[idx - 1];
                      const showGap = prev && p - prev > 1;
                      return (
                        <span key={p} className="flex items-center gap-1">
                          {showGap ? <span className="px-1 text-muted-foreground">...</span> : null}
                          <button
                            type="button"
                            onClick={() => setPage(p)}
                            className={`inline-flex h-10 min-w-10 items-center justify-center rounded-xl px-2 text-sm font-medium transition-all duration-200 ${p === meta.page ? "bg-primary text-primary-foreground shadow-[0_10px_20px_-10px_rgba(33,134,90,0.7)]" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}
                            aria-current={p === meta.page ? "page" : undefined}
                          >
                            {p}
                          </button>
                        </span>
                      );
                    })}
                </div>
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                  disabled={meta.page >= meta.totalPages || loading}
                >
                  Next
                </Button>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

