"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  CalendarDays,
  MapPin,
  Pencil,
  Trash2,
  Plus,
  Loader2,
  AlertCircle,
  RefreshCw,
  Image as ImageIcon,
  Type,
  AlignLeft,
  CalendarClock,
  LayoutGrid,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { ApiError, deleteEvent, getMyEvents, updateEvent } from "@/lib/api";
import type { Event } from "@/lib/types/event";
import { EVENT_TYPES } from "@/lib/types/event";
import { createEventSchema, type CreateEventValues } from "@/lib/validators/event";
import { formatEventDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type LoadState = "loading" | "ready" | "error";

function toDateTimeLocalValue(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function getMinDateTimeLocal(): string {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

async function getJwtToken(): Promise<string> {
  const result = await authClient.$fetch<{ token: string }>("/token", { method: "GET" });
  if (result.error || !result.data?.token) {
    throw new Error("Could not get an access token. Please log in again.");
  }
  return result.data.token;
}

function getErrorMessage(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback;
}

export function ManageEventsView() {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [state, setState] = useState<LoadState>("loading");
  const [error, setError] = useState<string | null>(null);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [deletingEvent, setDeletingEvent] = useState<Event | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadEvents = async () => {
    setState("loading");
    setError(null);
    try {
      const token = await getJwtToken();
      const data = await getMyEvents(token);
      setEvents(data);
      setState("ready");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        toast.error("Your session could not be verified. Please log in again.");
        router.push(`/login?callbackUrl=${encodeURIComponent("/manage-events")}`);
        return;
      }
      setError(getErrorMessage(err, "Could not load your events."));
      setState("error");
    }
  };

  useEffect(() => {
    void loadEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAuthError = (err: unknown) => {
    if (err instanceof ApiError && err.status === 401) {
      toast.error("Your session could not be verified. Please log in again.");
      router.push(`/login?callbackUrl=${encodeURIComponent("/manage-events")}`);
      return true;
    }
    return false;
  };

  const handleDelete = async () => {
    if (!deletingEvent || deleteLoading) return;
    setDeleteLoading(true);
    try {
      const token = await getJwtToken();
      await deleteEvent(deletingEvent._id, token);
      setEvents((prev) => prev.filter((e) => e._id !== deletingEvent._id));
      toast.success("Event deleted successfully.");
      setDeletingEvent(null);
    } catch (err) {
      if (handleAuthError(err)) return;
      if (err instanceof ApiError) {
        if (err.status === 404) {
          setEvents((prev) => prev.filter((e) => e._id !== deletingEvent._id));
          toast.error("This event was not found. It may have already been deleted.");
          setDeletingEvent(null);
          return;
        }
        if (err.status === 403) {
          toast.error("You do not have permission to delete this event.");
          return;
        }
        toast.error(err.message);
        return;
      }
      toast.error(getErrorMessage(err, "Could not delete the event. Please try again."));
    } finally {
      setDeleteLoading(false);
    }
  };

  const onUpdated = (updated: Event) => {
    setEvents((prev) => prev.map((e) => (e._id === updated._id ? { ...e, ...updated } : e)));
    setEditingEvent(null);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            <LayoutGrid className="h-4 w-4" />
            Organizer workspace
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Manage Events</h1>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Keep your community initiatives up to date. Edit details when plans change or remove events that are no longer happening.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-border bg-card/80 px-5 py-3 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Your events</p>
            <p className="mt-1 font-display text-2xl font-semibold text-foreground">{state === "ready" ? events.length : "—"}</p>
          </div>
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/create-event"><Plus className="h-4 w-4" /> Create New Event</Link>
          </Button>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {state === "ready" ? (
            <>You&apos;ve created <span className="font-semibold text-foreground">{events.length}</span> {events.length === 1 ? "event" : "events"}.</>
          ) : (
            "Loading your created events..."
          )}
        </p>
        <div className="flex items-center gap-2">
          {state !== "loading" ? (
            <Button variant="ghost" size="sm" onClick={() => void loadEvents()}>
              <RefreshCw className="h-4 w-4" /> Refresh
            </Button>
          ) : null}
          <Button asChild size="sm" className="sm:hidden">
            <Link href="/create-event"><Plus className="h-4 w-4" /> Create Event</Link>
          </Button>
        </div>
      </div>

      {state === "loading" ? <ManageEventsSkeleton /> : null}

      {state === "error" ? (
        <div className="rounded-[1.75rem] border border-destructive/20 bg-destructive/5 px-6 py-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h2 className="mt-6 font-display text-2xl font-semibold text-foreground">Could not load your events</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">{error}</p>
          <Button variant="outline" className="mt-6" onClick={() => void loadEvents()}>
            <RefreshCw className="h-4 w-4" /> Try again
          </Button>
        </div>
      ) : null}

      {state === "ready" && events.length === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-border/80 bg-white/70 px-6 py-14 text-center shadow-[0_18px_45px_-28px_rgba(18,61,50,0.15)] backdrop-blur-sm dark:bg-card/70">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
            <CalendarDays className="h-8 w-8" />
          </div>
          <h2 className="mt-6 font-display text-2xl font-semibold text-foreground">No events yet</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
            You haven&apos;t created any community events. Start one and invite people to make an impact together.
          </p>
          <Button asChild className="mt-7">
            <Link href="/create-event"><Plus className="h-4 w-4" /> Create your first event</Link>
          </Button>
        </div>
      ) : null}

      {state === "ready" && events.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <ManageEventCard
              key={event._id}
              event={event}
              onEdit={() => setEditingEvent(event)}
              onDelete={() => setDeletingEvent(event)}
            />
          ))}
        </div>
      ) : null}

      <EditEventDialog
        event={editingEvent}
        open={!!editingEvent}
        onOpenChange={(open) => { if (!open) setEditingEvent(null); }}
        onUpdated={onUpdated}
        onAuthError={handleAuthError}
      />

      <DeleteEventDialog
        event={deletingEvent}
        open={!!deletingEvent}
        loading={deleteLoading}
        onOpenChange={(open) => { if (!open && !deleteLoading) setDeletingEvent(null); }}
        onConfirm={() => void handleDelete()}
      />
    </main>
  );
}

function ManageEventCard({ event, onEdit, onDelete }: { event: Event; onEdit: () => void; onDelete: () => void }) {
  return (
    <Card className="card-3d group flex h-full flex-col overflow-hidden border-white/70 bg-white/82 py-0 shadow-[0_16px_40px_-22px_rgba(18,61,50,0.18)] backdrop-blur-sm dark:border-border/70 dark:bg-card/85">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.thumbnailUrl}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
            if (fallback) fallback.style.display = "flex";
          }}
        />
        <div className="absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-primary/10 to-accent/30">
          <CalendarDays className="h-8 w-8 text-primary/70" />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm ring-1 ring-border/60">
          {event.eventType}
        </span>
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
        <div className="mt-6 flex gap-3 pt-1">
          <Button variant="outline" className="flex-1" onClick={onEdit}>
            <Pencil className="h-4 w-4" /> Edit
          </Button>
          <Button variant="outline" className="flex-1 border-destructive/20 text-destructive hover:bg-destructive/5 hover:text-destructive" onClick={onDelete}>
            <Trash2 className="h-4 w-4" /> Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function EditEventDialog({
  event,
  open,
  onOpenChange,
  onUpdated,
  onAuthError,
}: {
  event: Event | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: (event: Event) => void;
  onAuthError: (err: unknown) => boolean;
}) {
  const [serverError, setServerError] = useState<string | null>(null);
  const minDateTime = useMemo(() => getMinDateTimeLocal(), []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateEventValues>({
    resolver: zodResolver(createEventSchema),
    defaultValues: { title: "", description: "", eventType: "Cleanup", thumbnailUrl: "", location: "", eventDate: "" },
  });

  useEffect(() => {
    if (event) {
      setServerError(null);
      reset({
        title: event.title || "",
        description: event.description || "",
        eventType: (EVENT_TYPES.includes(event.eventType as (typeof EVENT_TYPES)[number]) ? event.eventType : "Other") as CreateEventValues["eventType"],
        thumbnailUrl: event.thumbnailUrl || "",
        location: event.location || "",
        eventDate: toDateTimeLocalValue(event.eventDate),
      });
    }
  }, [event, reset]);

  const onSubmit = async (values: CreateEventValues) => {
    if (!event) return;
    setServerError(null);
    try {
      const token = await getJwtToken();
      const result = await updateEvent(
        event._id,
        {
          title: values.title.trim(),
          description: values.description.trim(),
          eventType: values.eventType,
          thumbnailUrl: values.thumbnailUrl.trim(),
          location: values.location.trim(),
          eventDate: new Date(values.eventDate).toISOString(),
        },
        token
      );
      toast.success("Event updated successfully.");
      onUpdated(result.data);
    } catch (err) {
      if (onAuthError(err)) return;
      if (err instanceof ApiError) {
        if (err.status === 404) { setServerError("This event was not found. It may have been deleted."); toast.error("Event not found."); return; }
        if (err.status === 403) { setServerError("You do not have permission to update this event."); toast.error("Permission denied."); return; }
        setServerError(err.message); toast.error(err.message); return;
      }
      const message = getErrorMessage(err, "Could not update the event. Please try again.");
      setServerError(message);
      toast.error(message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!isSubmitting) onOpenChange(next); }}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Edit event</DialogTitle>
          <DialogDescription className="leading-6">
            Update the details below. Your changes will be saved to this event.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-1" noValidate>
          <div className="space-y-2">
            <Label htmlFor="edit-title">Event title *</Label>
            <div className="relative">
              <Type className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="edit-title" className="pl-10" aria-invalid={!!errors.title} {...register("title")} />
            </div>
            {errors.title ? <p className="text-sm text-destructive">{errors.title.message}</p> : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-description">Description *</Label>
            <div className="relative">
              <AlignLeft className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
              <textarea
                id="edit-description"
                rows={5}
                aria-invalid={!!errors.description}
                className="flex min-h-[130px] w-full rounded-xl border border-input bg-white/80 px-4 py-3 pl-10 text-sm leading-6 text-foreground shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-card"
                {...register("description")}
              />
            </div>
            {errors.description ? <p className="text-sm text-destructive">{errors.description.message}</p> : null}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="edit-eventType">Event type *</Label>
              <select id="edit-eventType" aria-invalid={!!errors.eventType} className="flex h-11 w-full rounded-xl border border-input bg-white/80 px-4 py-2 text-sm text-foreground shadow-xs outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 dark:bg-card" {...register("eventType")}>
                {EVENT_TYPES.map((type) => (<option key={type} value={type}>{type}</option>))}
              </select>
              {errors.eventType ? <p className="text-sm text-destructive">{errors.eventType.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-eventDate">Event date & time *</Label>
              <div className="relative">
                <CalendarClock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="edit-eventDate" type="datetime-local" min={minDateTime} className="pl-10" aria-invalid={!!errors.eventDate} {...register("eventDate")} />
              </div>
              {errors.eventDate ? <p className="text-sm text-destructive">{errors.eventDate.message}</p> : null}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-thumbnailUrl">Thumbnail image URL *</Label>
            <div className="relative">
              <ImageIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="edit-thumbnailUrl" type="url" className="pl-10" aria-invalid={!!errors.thumbnailUrl} {...register("thumbnailUrl")} />
            </div>
            {errors.thumbnailUrl ? <p className="text-sm text-destructive">{errors.thumbnailUrl.message}</p> : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-location">Location *</Label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="edit-location" className="pl-10" aria-invalid={!!errors.location} {...register("location")} />
            </div>
            {errors.location ? <p className="text-sm text-destructive">{errors.location.message}</p> : null}
          </div>

          {serverError ? (
            <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive" role="alert">{serverError}</div>
          ) : null}

          <DialogFooter className="gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (<><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>) : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function DeleteEventDialog({
  event,
  open,
  loading,
  onOpenChange,
  onConfirm,
}: {
  event: Event | null;
  open: boolean;
  loading: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <Trash2 className="h-5 w-5" />
          </div>
          <DialogTitle className="font-display text-2xl">Delete event</DialogTitle>
          <DialogDescription className="leading-6">
            Are you sure you want to delete{" "}
            <span className="font-medium text-foreground">{event?.title || "this event"}</span>?
            This action cannot be undone. Deleting this event will also remove its related registrations.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 pt-2">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>Cancel</Button>
          <Button type="button" variant="destructive" onClick={onConfirm} disabled={loading}>
            {loading ? (<><Loader2 className="h-4 w-4 animate-spin" /> Deleting...</>) : "Delete event"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ManageEventsSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
          <div className="aspect-[16/10] animate-pulse bg-muted" />
          <div className="space-y-3 p-5 sm:p-6">
            <div className="h-6 w-3/4 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
            <div className="mt-4 flex gap-3">
              <div className="h-10 flex-1 animate-pulse rounded-xl bg-muted" />
              <div className="h-10 flex-1 animate-pulse rounded-xl bg-muted" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
