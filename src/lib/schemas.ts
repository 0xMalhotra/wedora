import * as z from "zod";

export const eventSchema = z.object({
  name: z.string().min(1, "Event name is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  venue: z.string().min(1, "Venue is required"),
  description: z.string().optional(),
});

export const weddingDetailsSchema = z.object({
  brideName: z.string().min(1, "Bride's name is required"),
  groomName: z.string().min(1, "Groom's name is required"),
  weddingDate: z.string().min(1, "Wedding date is required"),
  venue: z.string().min(1, "Venue is required"),
  venueCity: z.string().optional(),
  googleMapsLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  brideParentsNames: z.string().optional(),
  groomParentsNames: z.string().optional(),
  events: z.array(eventSchema).min(1, "At least one event is required"),
});

export type WeddingDetailsValues = z.infer<typeof weddingDetailsSchema>;
export type EventValues = z.infer<typeof eventSchema>;
