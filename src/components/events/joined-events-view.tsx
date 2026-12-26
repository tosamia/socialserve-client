"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, MapPin, ArrowRight, RefreshCw, AlertCircle, CalendarHeart, CheckCircle2, Clock3 } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { ApiError, getMyJoinedEvents, type JoinedRegistration } from "@/lib/api";
import { formatEventDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type LoadState = "loading" | "ready" | "error";
type JoinedItem = {
  registrationId: string;
  eventId: string;
  title: string;
  location: string;
  eventType: string;
  thumbnailUrl: string;
  eventDate: string;
};

async function getJwtToken(): Promise<string> {
  // Same verified BetterAuth JWT approach used across the app.
  const result = await authClient.$fetch<{ token: string }>("/token", { method: "GET" });
  if (result.error || !result.data?.token) {
    throw new Error("Could not get an access token. Please log in again.");
  }
  return result.data.token;
}

function normalize(reg: JoinedRegistration): JoinedItem | null {
  const eventId = typeof reg.eventId === "string" ? reg.eventId : "";
  if (!eventId) return null;
  return {
    registrationId: reg._id || eventId,
    eventId,
    title: reg.eventTitle || "Untitled event",
    location: reg.eventLocation || "Location unavailable",
    eventType: reg.eventType || "Community Event",
    thumbnailUrl: reg.thumbnailUrl || "",
    eventDate: reg.eventDate || "",
  };
}

function toTime(value: string): number {
  const t = new Date(value).getTime();
  return Number.isFinite(t) ? t : NaN;
}

export function JoinedEventsView() {
  const router = useRouter();
  const [items, setItems] = useState<JoinedItem[]>([]);
  const [state, setState] = useState<LoadState>("loading");
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setState("loading");
    setError(null);
    try {
      const token = await getJwtToken();
      const data = await getMyJoinedEvents(token);
      setItems(data.map(normalize).filter((x): x is JoinedItem => x !== null));
      setState("ready");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        toast.error("Your session could not be verified. Please log in again.");
        router.push(`/login?callbackUrl=${encodeURIComponent("/joined-events")}`);
        return;
      }
      const message = err instanceof Error ? err.message : "Could not load your joined events.";
      setError(message);
      setState("error");
      toast.error(message);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { upcoming, completed } = useMemo(() => {
    const now = Date.now();
    const upcomingItems: JoinedItem[] = [];
    const completedItems: JoinedItem[] = [];

    for (const item of items) {
      const time = toTime(item.eventDate);
      // Status is determined by event date (not a client-supplied label).
      // Items with missing/invalid dates are shown as upcoming so they remain visible.
      if (Number.isFinite(time) && time < now) completedItems.push(item);
      else upcomingItems.push(item);
    }

    upcomingItems.sort((a, b) => {
      const ta = toTime(a.eventDate);
      const tb = toTime(b.eventDate);
      if (!Number.isFinite(ta) && !Number.isFinite(tb)) return a.title.localeCompare(b.title);
      if (!Number.isFinite(ta)) return 1;
      if (!Number.isFinite(tb)) return -1;
      return ta - tb; // nearest upcoming first
    });

    completedItems.sort((a, b) => {
      const ta = toTime(a.eventDate);
      const tb = toTime(b.eventDate);
      if (!Number.isFinite(ta) && !Number.isFinite(tb)) return a.title.localeCompare(b.title);
      if (!Number.isFinite(ta)) return 1;
      if (!Number.isFinite(tb)) return -1;
      return tb - ta; // most recently completed first
    });

    return { upcoming: upcomingItems, completed: completedItems };
  }, [items]);

  const total = items.length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            <CalendarHeart className="h-4 w-4" />
            Your community impact
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Joined Events</h1>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Keep track of the community events you&apos;ve signed up for, see what&apos;s coming next, and revisit the causes you&apos;ve supported.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-border bg-card/80 px-5 py-3 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Total joined</p>
            <p className="mt-1 font-display text-2xl font-semibold text-foreground">{state === "ready" ? total : "—"}</p>
          </div>
        </div>
      </div>

      <div className="mb-8 flex items-center justify-between gap-4 rounded-2xl border border-border/70 bg-card/60 px-4 py-3">
        <p className="text-sm text-muted-foreground">
          {state === "ready" ? (
            <>You&apos;ve joined <span className="font-semibold text-foreground">{total}</span> {total === 1 ? "event" : "events"}.</>
          ) : (
            "Loading your joined events..."
          )}
        </p>
        {state !== "loading" ? (
          <Button variant="ghost" size="sm" onClick={() => void load()}>
            <RefreshCw className="h-4 w-4" /> Refresh
          </Button>
        ) : null}
      </div>

      {state === "loading" ? <JoinedEventsSkeleton /> : null}

      {state === "error" ? (
        <div className="rounded-[1.75rem] border border-destructive/20 bg-destructive/5 px-6 py-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h2 className="mt-6 font-display text-2xl font-semibold text-foreground">Could not load joined events</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">{error}</p>
          <Button variant="outline" className="mt-6" onClick={() => void load()}>
            <RefreshCw className="h-4 w-4" /> Try again
          </Button>
        </div>
      ) : null}

      {state === "ready" && total === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-border/80 bg-white/70 px-6 py-14 text-center shadow-[0_18px_45px_-28px_rgba(18,61,50,0.15)] backdrop-blur-sm dark:bg-card/70">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
            <CalendarHeart className="h-8 w-8" />
          </div>
          <h2 className="mt-6 font-display text-2xl font-semibold text-foreground">You haven&apos;t joined any events yet</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
            Discover local initiatives that need your energy and care. When you join an event, it will appear here so you can keep track of it.
          </p>
          <Button asChild className="mt-7">
            <Link href="/upcoming-events">Explore upcoming events <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      ) : null}

      {state === "ready" && total > 0 ? (
        <div className="space-y-12">
          <EventSection
            title="Upcoming Events"
            description="Events you’re registered for, with the nearest date first."
            icon={<Clock3 className="h-5 w-5" />}
            count={upcoming.length}
            emptyMessage="No upcoming joined events. Completed events you joined are shown below."
            items={upcoming}
            status="upcoming"
          />

          <EventSection
            title="Completed Events"
            description="Events you’ve already taken part in, most recent first."
            icon={<CheckCircle2 className="h-5 w-5" />}
            count={completed.length}
            emptyMessage="No completed joined events yet."
            items={completed}
            status="completed"
          />
        </div>
      ) : null}
    </main>
  );
}

function EventSection({
  title,
  description,
  icon,
  count,
  emptyMessage,
  items,
  status,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  count: number;
  emptyMessage: string;
  items: JoinedItem[];
  status: "upcoming" | "completed";
}) {
  return (
    <section aria-labelledby={`${status}-heading`}>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">{icon}</div>
          <div>
            <h2 id={`${status}-heading`} className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
          </div>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
          {count} {count === 1 ? "event" : "events"}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-border/70 bg-card/50 px-5 py-6 text-sm leading-6 text-muted-foreground">
          {emptyMessage}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <JoinedEventCard key={item.registrationId} item={item} status={status} />
          ))}
        </div>
      )}
    </section>
  );
}

function JoinedEventCard({ item, status }: { item: JoinedItem; status: "upcoming" | "completed" }) {
  const isUpcoming = status === "upcoming";
  return (
    <Card className="card-3d group flex h-full flex-col overflow-hidden border-white/70 bg-white/82 py-0 shadow-[0_16px_40px_-22px_rgba(18,61,50,0.18)] backdrop-blur-sm dark:border-border/70 dark:bg-card/85">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        {item.thumbnailUrl ? (
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
              if (fallback) fallback.style.display = "flex";
            }}
          />
        ) : null}
        <div className={`${item.thumbnailUrl ? "hidden" : "flex"} absolute inset-0 items-center justify-center bg-gradient-to-br from-primary/10 to-accent/30 p-6 text-center`} aria-hidden="true">
          <div>
            <CalendarDays className="mx-auto h-8 w-8 text-primary/70" />
            <p className="mt-2 text-sm font-medium text-muted-foreground">Community event</p>
          </div>
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm ring-1 ring-border/60">
          {item.eventType}
        </span>
        <span
          className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
            isUpcoming ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground ring-1 ring-border/60"
          }`}
        >
          {isUpcoming ? "Upcoming" : "Completed"}
        </span>
      </div>

      <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-foreground text-balance">
          {item.title}
        </h3>

        <div className="mt-4 space-y-2.5 text-sm text-muted-foreground">
          <p className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span className="line-clamp-1">{item.location}</span>
          </p>
          <p className="flex items-start gap-2.5">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{formatEventDate(item.eventDate)}</span>
          </p>
        </div>

        <div className="mt-6 pt-1">
          <Button asChild variant="outline" className="w-full justify-between group/btn">
            <Link href={`/events/${item.eventId}`}>
              <span>View details</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function JoinedEventsSkeleton() {
  return (
    <div className="space-y-10">
      {[0, 1].map((section) => (
        <div key={section} className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 animate-pulse rounded-2xl bg-muted" />
            <div className="space-y-2">
              <div className="h-7 w-44 animate-pulse rounded bg-muted" />
              <div className="h-4 w-64 max-w-full animate-pulse rounded bg-muted" />
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
                <div className="aspect-[16/10] animate-pulse bg-muted" />
                <div className="space-y-3 p-5 sm:p-6">
                  <div className="h-6 w-3/4 animate-pulse rounded bg-muted" />
                  <div className="h-4 w-full animate-pulse rounded bg-muted" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
                  <div className="h-10 w-full animate-pulse rounded-xl bg-muted" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
