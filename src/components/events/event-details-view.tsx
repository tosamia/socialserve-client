"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, Tag, User, CheckCircle2, LogIn, Loader2, Sparkles, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { ApiError, getEventById, getMyJoinedEvents, joinEvent } from "@/lib/api";
import type { Event } from "@/lib/types/event";
import { formatEventDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type Props = {
  eventId: string;
  initialEvent: Event | null;
  initialError: string | null;
  isLoggedIn: boolean;
  currentUserId?: string;
};

type JoinState = "unknown" | "checking" | "can-join" | "joining" | "joined";

export function EventDetailsView({ eventId, initialEvent, initialError, isLoggedIn }: Props) {
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(initialEvent);
  const [error, setError] = useState<string | null>(initialError);
  const [loadingEvent, setLoadingEvent] = useState(false);
  const [joinState, setJoinState] = useState<JoinState>(isLoggedIn ? "checking" : "unknown");

  const eventDate = useMemo(() => (event ? formatEventDate(event.eventDate) : ""), [event]);

  useEffect(() => {
    let cancelled = false;

    async function checkJoinedStatus() {
      if (!isLoggedIn || !event) return;
      setJoinState("checking");
      try {
        const tokenResult = await authClient.$fetch<{ token: string }>("/token", { method: "GET" });
        if (tokenResult.error || !tokenResult.data?.token) {
          throw new Error("Could not verify your session. Please log in again.");
        }
        const joined = await getMyJoinedEvents(tokenResult.data.token);
        if (cancelled) return;
        const alreadyJoined = joined.some((r) => r.eventId === event._id);
        setJoinState(alreadyJoined ? "joined" : "can-join");
      } catch (err) {
        if (cancelled) return;
        if (err instanceof ApiError && err.status === 401) {
          setJoinState("unknown");
          return;
        }
        console.error("[event-details] Could not check joined status:", err);
        setJoinState("can-join");
      }
    }

    void checkJoinedStatus();
    return () => {
      cancelled = true;
    };
  }, [event, isLoggedIn]);

  const retryLoadEvent = async () => {
    setLoadingEvent(true);
    setError(null);
    try {
      const data = await getEventById(eventId);
      setEvent(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load this event.");
    } finally {
      setLoadingEvent(false);
    }
  };

  const handleJoin = async () => {
    if (!event || joinState === "joining" || joinState === "joined") return;

    setJoinState("joining");
    try {
      const tokenResult = await authClient.$fetch<{ token: string }>("/token", { method: "GET" });
      if (tokenResult.error || !tokenResult.data?.token) {
        throw new ApiError("Could not verify your session. Please log in again.", 401);
      }

      const result = await joinEvent(event._id, tokenResult.data.token) as { success: boolean; message: string; alreadyJoined?: boolean };
      if (result.alreadyJoined) {
        setJoinState("joined");
        toast.info("You already joined this event.");
        return;
      }

      setJoinState("joined");
      toast.success("You have joined this event.");
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401) {
          toast.error("Your session expired. Please log in again.");
          router.push(`/login?callbackUrl=${encodeURIComponent(`/events/${eventId}`)}`);
          setJoinState("unknown");
          return;
        }
        if (err.status === 404) {
          toast.error("This event could not be found. It may have been removed.");
          setJoinState("can-join");
          return;
        }
        toast.error(err.message);
        setJoinState("can-join");
        return;
      }

      toast.error(err instanceof Error ? err.message : "Could not join this event. Please try again.");
      setJoinState("can-join");
    }
  };

  if (!event) {
    return (
      <div className="mx-auto max-w-2xl py-10">
        <div className="rounded-[1.75rem] border border-border bg-card p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <CalendarDays className="h-7 w-7" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-foreground">Could not load event</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">{error || "Something went wrong while loading this event."}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button onClick={() => void retryLoadEvent()} disabled={loadingEvent}>
              {loadingEvent ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Try again
            </Button>
            <Button asChild variant="outline">
              <Link href="/upcoming-events">Back to events</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const isChecking = joinState === "checking";
  const isJoining = joinState === "joining";
  const isJoined = joinState === "joined";

  return (
    <main className="hero-surface grain-overlay relative overflow-hidden">
      <div className="hero-ambient hero-ambient-a" aria-hidden="true" style={{opacity:0.45}} />
      <div className="hero-ambient hero-ambient-b" aria-hidden="true" style={{top:"15%",right:"-5%",opacity:0.4}} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 relative space-y-6">
      <div>
        <Link href="/upcoming-events" className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <ArrowLeft className="h-4 w-4" />
          Back to upcoming events
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
        <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-muted shadow-[0_28px_70px_-30px_rgba(18,61,50,0.3)] dark:border-border/70">
          <div className="relative aspect-[4/3] sm:aspect-[16/10]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={event.thumbnailUrl}
              alt={event.title}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                if (fallback) fallback.style.display = "flex";
              }}
            />
            <div className="absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/20">
              <div className="text-center">
                <CalendarDays className="mx-auto h-10 w-10 text-primary/70" />
                <p className="mt-3 text-sm font-medium text-muted-foreground">Community event</p>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#123D32]/55 via-[#123D32]/10 to-transparent p-5 sm:p-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-primary shadow-sm">
                <Tag className="h-3.5 w-3.5" />
                {event.eventType}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:py-2">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              Community event
            </span>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl text-balance">
              {event.title}
            </h1>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground">
              Join neighbors and volunteers making a positive local impact. Review the details below and take part when it feels right for you.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-border/70 bg-card/70 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <CalendarDays className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Date & time</p>
                  <p className="mt-1 text-sm font-medium leading-6 text-foreground">{eventDate}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border/70 bg-card/70 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Location</p>
                  <p className="mt-1 text-sm font-medium leading-6 text-foreground">{event.location}</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="border-white/70 bg-white/78 shadow-[0_14px_35px_-20px_rgba(18,61,50,0.18)] backdrop-blur-sm dark:border-border/70 dark:bg-card/80">
            <CardContent className="p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <User className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Organized by</p>
                  <p className="mt-1 text-sm font-medium text-foreground break-words">{event.creatorEmail}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Reach out through the community and show up ready to help.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="rounded-[1.75rem] border border-primary/15 bg-primary/[0.05] p-5 sm:p-6 shadow-[0_14px_35px_-22px_rgba(33,134,90,0.25)] backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">Ready to take part?</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {isJoined
                    ? "You're registered for this event. You can find it in your Joined Events page."
                    : "When you join, this event will be saved to your account so you can keep track of it."}
                </p>

                <div className="mt-5">
                  {!isLoggedIn ? (
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <Button asChild size="lg" className="w-full sm:w-auto">
                        <Link href={`/login?callbackUrl=${encodeURIComponent(`/events/${event._id}`)}`}>
                          <LogIn className="h-4 w-4" />
                          Log in to join
                        </Link>
                      </Button>
                      <p className="text-xs text-muted-foreground">You'll be brought back here after logging in.</p>
                    </div>
                  ) : isJoined ? (
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <Button size="lg" disabled className="w-full sm:w-auto">
                        <CheckCircle2 className="h-4 w-4" />
                        Already joined
                      </Button>
                      <Button asChild variant="outline" className="w-full sm:w-auto">
                        <Link href="/joined-events">View joined events</Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <Button size="lg" onClick={handleJoin} disabled={isChecking || isJoining} className="w-full sm:w-auto">
                        {isChecking || isJoining ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                        {isChecking ? "Checking status..." : isJoining ? "Joining..." : "Join Event"}
                      </Button>
                      <p className="text-xs text-muted-foreground">Free to join. Your spot is tracked in your account.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-white/70 bg-white/78 p-6 shadow-[0_18px_45px_-24px_rgba(18,61,50,0.18)] backdrop-blur-sm dark:border-border/70 dark:bg-card/80 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">About this event</p>
        <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">What to expect</h2>
        <div className="mt-5 max-w-3xl space-y-4 text-base leading-8 text-muted-foreground">
          {event.description.split(/\n+/).filter(Boolean).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
      </div>
    </main>
  );
}
