"use client";

import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Event } from "@/lib/types/event";
import { formatEventDate } from "@/lib/format";

type EventCardProps = { event: Event };

export function EventCard({ event }: EventCardProps) {
  return (
    <Card className="card-3d group flex h-full flex-col overflow-hidden border-border/60 bg-white/88 py-0 shadow-[0_14px_34px_-20px_rgba(18,61,50,0.22)] backdrop-blur-[2px] dark:bg-card/88">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.thumbnailUrl}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
            if (fallback) fallback.style.display = "flex";
          }}
        />
        <div className="absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-primary/10 via-background to-accent/20 p-6 text-center" aria-hidden="true">
          <div>
            <CalendarDays className="mx-auto h-8 w-8 text-primary/70" />
            <p className="mt-2 text-sm font-medium text-muted-foreground">Community event</p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#123D32]/35 via-transparent to-transparent opacity-70" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3">
          <span className="inline-flex rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm ring-1 ring-border/60 backdrop-blur-sm dark:bg-card/95">
            {event.eventType}
          </span>
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-foreground text-balance">{event.title}</h3>
        <div className="mt-4 space-y-2.5 text-sm text-muted-foreground">
          <p className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span className="line-clamp-1">{event.location}</span>
          </p>
          <p className="flex items-start gap-2.5">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{formatEventDate(event.eventDate)}</span>
          </p>
        </div>
        <div className="mt-6 pt-1">
          <Button asChild variant="outline" className="w-full justify-between group/btn bg-background/70">
            <Link href={`/events/${event._id}`}>
              <span>View details</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
