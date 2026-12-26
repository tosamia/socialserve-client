import { z } from "zod";
import { EVENT_TYPES } from "@/lib/types/event";

const httpUrlSchema = z
  .string()
  .trim()
  .url("Please enter a valid URL")
  .refine((val) => /^https?:\/\//i.test(val), {
    message: "URL must start with http:// or https://",
  });

export const createEventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(120, "Title must be at most 120 characters"),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters")
    .max(3000, "Description must be at most 3000 characters"),
  eventType: z.enum(EVENT_TYPES, {
    message: "Please select an event type",
  }),
  thumbnailUrl: httpUrlSchema,
  location: z
    .string()
    .trim()
    .min(3, "Location must be at least 3 characters")
    .max(200, "Location must be at most 200 characters"),
  eventDate: z
    .string()
    .min(1, "Event date and time is required")
    .refine((val) => !Number.isNaN(Date.parse(val)), {
      message: "Please enter a valid date and time",
    })
    .refine((val) => new Date(val).getTime() > Date.now(), {
      message: "Event date must be in the future",
    }),
});

export type CreateEventValues = z.infer<typeof createEventSchema>;
