import { z } from "zod";

const optionalHttpUrl = z
  .string()
  .trim()
  .max(500, "Photo URL is too long")
  .refine((val) => val === "" || /^https?:\/\//i.test(val), {
    message: "Photo URL must start with http:// or https://",
  })
  .refine((val) => {
    if (val === "") return true;
    try {
      new URL(val);
      return true;
    } catch {
      return false;
    }
  }, "Please enter a valid URL");

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be at most 80 characters"),
  image: optionalHttpUrl,
});

export type ProfileValues = z.infer<typeof profileSchema>;
