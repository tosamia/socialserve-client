"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CalendarPlus2, Loader2, MapPin, Image as ImageIcon, Type, AlignLeft, CalendarClock, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { ApiError, createEvent } from "@/lib/api";
import { EVENT_TYPES } from "@/lib/types/event";
import { createEventSchema, type CreateEventValues } from "@/lib/validators/event";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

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

export function CreateEventForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const minDateTime = getMinDateTimeLocal();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateEventValues>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {
      title: "",
      description: "",
      eventType: "Cleanup",
      thumbnailUrl: "",
      location: "",
      eventDate: "",
    },
  });

  const thumbnailUrl = watch("thumbnailUrl");

  const onSubmit = async (values: CreateEventValues) => {
    setServerError(null);
    try {
      const token = await getJwtToken();
      await createEvent(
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
      toast.success("Event created successfully.");
      router.push("/upcoming-events");
      router.refresh();
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401) {
          toast.error("Your session could not be verified. Please log in again.");
          router.push(`/login?callbackUrl=${encodeURIComponent("/create-event")}`);
          return;
        }
        setServerError(err.message);
        toast.error(err.message);
        return;
      }
      const message = err instanceof Error ? err.message : "Could not create the event. Please try again.";
      setServerError(message);
      toast.error(message);
    }
  };

  return (
    <Card className="overflow-hidden border-white/70 bg-white/82 shadow-[0_22px_55px_-28px_rgba(18,61,50,0.22)] backdrop-blur-sm dark:border-border/70 dark:bg-card/85">
      <CardHeader className="space-y-4 border-b border-border/70 bg-secondary/20 px-6 py-6 sm:px-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
          <CalendarPlus2 className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Host a community initiative</p>
          <CardTitle className="mt-2 text-2xl sm:text-3xl">Event details</CardTitle>
          <CardDescription className="mt-2 max-w-2xl text-sm leading-7 sm:text-base">
            Share clear details so volunteers know where to go, when to show up, and how they can help.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title">Event title *</Label>
              <div className="relative">
                <Type className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="title" placeholder="e.g., Community Park Cleanup in Dhanmondi" className="pl-10" aria-invalid={!!errors.title} {...register("title")} />
              </div>
              <p className="text-xs leading-5 text-muted-foreground">Use a clear, specific title (5–120 characters).</p>
              {errors.title ? <p className="text-sm text-destructive">{errors.title.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <div className="relative">
                <AlignLeft className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                <textarea
                  id="description"
                  rows={6}
                  placeholder="Describe the goal, what volunteers will do, and any important instructions (what to bring, meeting point, contact person)."
                  aria-invalid={!!errors.description}
                  className="flex min-h-[150px] w-full rounded-xl border border-input bg-white/80 px-4 py-3 pl-10 text-sm leading-6 text-foreground shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-card"
                  {...register("description")}
                />
              </div>
              <p className="text-xs leading-5 text-muted-foreground">Minimum 20 characters. Be specific so people can participate confidently.</p>
              {errors.description ? <p className="text-sm text-destructive">{errors.description.message}</p> : null}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="eventType">Event type *</Label>
              <select
                id="eventType"
                aria-invalid={!!errors.eventType}
                className="flex h-11 w-full rounded-xl border border-input bg-white/85 px-4 py-2 text-sm text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:border-primary/30 dark:bg-card/85"
                {...register("eventType")}
              >
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <p className="text-xs leading-5 text-muted-foreground">Choose the category that best fits your event.</p>
              {errors.eventType ? <p className="text-sm text-destructive">{errors.eventType.message}</p> : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventDate">Event date & time *</Label>
              <div className="relative">
                <CalendarClock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="eventDate" type="datetime-local" min={minDateTime} aria-invalid={!!errors.eventDate} className="pl-10" {...register("eventDate")} />
              </div>
              <p className="text-xs leading-5 text-muted-foreground">Select a future date and time (local time).</p>
              {errors.eventDate ? <p className="text-sm text-destructive">{errors.eventDate.message}</p> : null}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="thumbnailUrl">Thumbnail image URL *</Label>
            <div className="relative">
              <ImageIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="thumbnailUrl" type="url" placeholder="https://example.com/event-image.jpg" className="pl-10" aria-invalid={!!errors.thumbnailUrl} {...register("thumbnailUrl")} />
            </div>
            <p className="text-xs leading-5 text-muted-foreground">Use a direct public image URL (http/https). A preview appears below when the URL is valid.</p>
            {errors.thumbnailUrl ? <p className="text-sm text-destructive">{errors.thumbnailUrl.message}</p> : null}
            {thumbnailUrl && /^https?:\/\//i.test(thumbnailUrl) && !errors.thumbnailUrl ? (
              <div className="mt-3 overflow-hidden rounded-2xl border border-border/70 bg-muted shadow-[0_10px_24px_-18px_rgba(18,61,50,0.2)]">
                <div className="relative aspect-[16/8] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumbnailUrl} alt="Event thumbnail preview" className="h-full w-full object-cover" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location *</Label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="location" placeholder="e.g., Ramna Park, Dhaka" className="pl-10" aria-invalid={!!errors.location} {...register("location")} />
            </div>
            <p className="text-xs leading-5 text-muted-foreground">Include area/city so volunteers can find it easily.</p>
            {errors.location ? <p className="text-sm text-destructive">{errors.location.message}</p> : null}
          </div>

          {serverError ? (
            <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive" role="alert">
              {serverError}
            </div>
          ) : null}

          <div className="flex flex-col-reverse gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="ghost" className="w-full justify-center sm:w-auto">
                <Link href="/upcoming-events"><ArrowLeft className="h-4 w-4" /> Cancel</Link>
              </Button>
              <p className="text-xs text-muted-foreground">* Required fields. Your account identity is attached securely by the server.</p>
            </div>
            <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto sm:min-w-[170px]">
              {isSubmitting ? (<><Loader2 className="h-4 w-4 animate-spin" /> Creating event...</>) : "Create Event"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
