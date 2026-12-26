export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Blood Donation",
  "Health Camp",
  "Education",
  "Other",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export type Event = {
  _id: string;
  title: string;
  description: string;
  eventType: EventType | string;
  thumbnailUrl: string;
  location: string;
  eventDate: string;
  creatorId?: string;
  creatorEmail?: string;
  creatorName?: string;
  creatorImage?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type EventsMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ApiSuccessResponse<T> = {
  success: true;
  message: string;
  data: T;
};

export type UpcomingEventsResponse = ApiSuccessResponse<Event[]> & {
  meta: EventsMeta;
};
