import { z } from "zod";

export const schema = z.object({
  first_name: z.string().min(1, { message: "First name is required" }),
  last_name: z.string().min(1, { message: "Last name is required" }),
  email: z.string().email({ message: "Invalid email" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
  country: z.string().min(1, { message: "Country is required" }),
  messengers: z
    .array(z.string())
    .min(1, { message: "At least one messenger is required" }),
  verticals: z
    .array(z.string())
    .min(1, { message: "At least one vertical is required" }),
  username: z
    .array(z.string().regex(/^@.+/, { message: "Username must start with @" }))
    .min(1, { message: "At least one username is required" }),

  company_name: z.string().optional(),
  website: z
    .string()
    .url({ message: "Invalid URL" })
    .optional()
    .or(z.literal("")),
  experience: z.string().optional(),
});
