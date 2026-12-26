import type { Event, UpcomingEventsResponse } from "@/lib/types/event";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:5000/api/v1";

type ApiErrorBody = {
  success?: boolean;
  message?: string;
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function parseJsonSafe<T>(response: Response): Promise<T | null> {
  return (await response.json().catch(() => null)) as T | null;
}

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    cache: "no-store",
  });

  const data = await parseJsonSafe<T & ApiErrorBody>(response);

  if (!response.ok) {
    const message = data?.message || `Request failed (${response.status})`;
    throw new ApiError(message, response.status);
  }

  if (!data) {
    throw new Error("Unexpected empty response from server.");
  }

  return data;
}

export async function getLatestEvents(): Promise<Event[]> {
  const result = await fetchApi<{ success: boolean; message: string; data: Event[] }>(
    "/events/latest"
  );
  return Array.isArray(result.data) ? result.data : [];
}

export type UpcomingEventsQuery = {
  page?: number;
  limit?: number;
  search?: string;
  type?: string;
};

export async function getUpcomingEvents(query: UpcomingEventsQuery = {}): Promise<UpcomingEventsResponse> {
  const params = new URLSearchParams();
  if (query.page) params.set("page", String(query.page));
  if (query.limit) params.set("limit", String(query.limit));
  if (query.search) params.set("search", query.search);
  if (query.type) params.set("type", query.type);

  const qs = params.toString();
  const result = await fetchApi<UpcomingEventsResponse>(`/events${qs ? `?${qs}` : ""}`);
  return {
    ...result,
    data: Array.isArray(result.data) ? result.data : [],
    meta: result.meta ?? { page: 1, limit: query.limit ?? 12, total: 0, totalPages: 1 },
  };
}

export async function getEventById(id: string): Promise<Event> {
  const result = await fetchApi<{ success: boolean; message: string; data: Event }>(`/events/${id}`);
  if (!result.data || !result.data._id) {
    throw new Error("Event data was missing from the server response.");
  }
  return result.data;
}

export type JoinedRegistration = {
  _id: string;
  eventId: string;
  eventDate?: string;
  status?: string;
  eventTitle?: string;
  eventLocation?: string;
  eventType?: string;
  thumbnailUrl?: string;
  joinedAt?: string;
};

export async function getMyJoinedEvents(token: string): Promise<JoinedRegistration[]> {
  const result = await fetchApi<{ success: boolean; message: string; data: JoinedRegistration[] }>(
    "/events/joined/me",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return Array.isArray(result.data) ? result.data : [];
}

export async function joinEvent(eventId: string, token: string): Promise<{ success: boolean; message: string }> {
  return fetchApi<{ success: boolean; message: string }>(`/events/${eventId}/join`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export type CreateEventPayload = {
  title: string;
  description: string;
  eventType: string;
  thumbnailUrl: string;
  location: string;
  eventDate: string;
};

export async function createEvent(
  payload: CreateEventPayload,
  token: string
): Promise<{ success: boolean; message: string; data: Event }> {
  return fetchApi<{ success: boolean; message: string; data: Event }>("/events", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}

export async function getMyEvents(token: string): Promise<Event[]> {
  const result = await fetchApi<{ success: boolean; message: string; data: Event[] }>(
    "/events/my-events",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return Array.isArray(result.data) ? result.data : [];
}

export type UpdateEventPayload = Partial<CreateEventPayload>;

export async function updateEvent(
  eventId: string,
  payload: UpdateEventPayload,
  token: string
): Promise<{ success: boolean; message: string; data: Event }> {
  return fetchApi<{ success: boolean; message: string; data: Event }>(`/events/${eventId}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}

export async function deleteEvent(
  eventId: string,
  token: string
): Promise<{ success: boolean; message: string; data: { deletedEventId: string } }> {
  return fetchApi<{ success: boolean; message: string; data: { deletedEventId: string } }>(
    `/events/${eventId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
}
