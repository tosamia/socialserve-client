import Link from "next/link";
import { CalendarX2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EventNotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <CalendarX2 className="h-8 w-8" />
      </div>
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Event not found</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground">This event isn’t available</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The event you’re looking for may have been removed or the link may be incorrect. Browse upcoming events to find another way to help.
      </p>
      <div className="mt-8 flex gap-3">
        <Button asChild>
          <Link href="/upcoming-events">Browse upcoming events</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </main>
  );
}
