import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServerSession } from "@/lib/auth-session";
import { getEventById, ApiError } from "@/lib/api";
import { EventDetailsView } from "@/components/events/event-details-view";

export const metadata: Metadata = {
  title: "Event Details",
  description: "View event details and join a community social development event on SocialServe.",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EventDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const session = await getServerSession();

  let event;
  try {
    event = await getEventById(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    // For other errors, render a client view that can show a friendly error + retry.
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <EventDetailsView
          eventId={id}
          initialEvent={null}
          initialError={error instanceof Error ? error.message : "Could not load this event."}
          isLoggedIn={Boolean(session?.user)}
          currentUserId={session?.user?.id}
        />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <EventDetailsView
        eventId={id}
        initialEvent={event}
        initialError={null}
        isLoggedIn={Boolean(session?.user)}
        currentUserId={session?.user?.id}
      />
    </main>
  );
}
