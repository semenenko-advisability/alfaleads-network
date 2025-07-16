import { z } from "zod";

export const AdvertiserApplicationFormSchema = z.object({
  first_name: z.string().min(1, { message: "First name is required" }),
  last_name: z.string().min(1, { message: "Last name is required" }),
  email: z.string().email({ message: "Invalid email" }),
  companyName: z.string().min(1, { message: "Company name is required" }),
  targetGEOs: z.string().min(1, { message: "Target GEOs is required" }),
  websiteLink: z.string().min(1, { message: "Website link is required" }),
  reference: z.string().min(1, { message: "Reference is required" }),
  howDidYouHearAboutUs: z.string().optional(),
  stayInTouch: z.string().min(1, { message: "Stay in touch is required" }),
  details: z.string().optional(),
  refferedByPartner: z.string().optional(),
  subscribeToNewsletter: z.boolean().optional(),
  termsAndConditions: z.boolean().optional(),
});
