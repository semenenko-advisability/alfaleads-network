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
  username: z
    .array(z.string().regex(/^@.+/, { message: "Username must start with @" }))
    .min(1, { message: "At least one username is required" }),
  experience: z.string().optional(),
  cannotAccessStats: z.boolean().optional(),
  documents: z.array(z.instanceof(File)).optional(),
  CPA: z.string().optional(),
  trafficSources: z.string().min(1, { message: "Traffic sources is required" }),
  verticals: z.array(z.string()).min(1, { message: "At least one vertical is required" }),
  targetRegions: z.array(z.string()).optional(),
  howDidYouHearAboutUs: z.string().optional(),
  refferedByPartner: z.array(z.string()).min(1, { message: "At least one partner is required" }),
  subscribeToNewsletter: z.boolean().optional(),
  termsAndConditions: z.boolean().refine((val) => val, {
    message: "You must agree to the terms and conditions",
  }),
});
