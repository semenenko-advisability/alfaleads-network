import { z } from "zod";

export const createAffiliateApplicationFormSchema = (
  t: (key: string) => string
) =>
  z.object({
    first_name: z
      .string()
      .min(1, { message: t("validation_first_name_required") }),
    last_name: z
      .string()
      .min(1, { message: t("validation_last_name_required") }),
    email: z.string().email({ message: t("validation_email_invalid") }),
    password: z
      .string()
      .min(6, { message: t("validation_password_min_length") }),
    country: z.string().min(1, { message: t("validation_country_required") }),
    messengers: z
      .array(z.string())
      .min(1, { message: t("validation_messenger_required") }),
    username: z
      .array(
        z.string().regex(/^@.+/, { message: t("validation_username_format") })
      )
      .min(1, { message: t("validation_username_required") }),
    experience: z.string().optional(),
    cannotAccessStats: z.boolean().optional(),
    documents: z.array(z.instanceof(File)).optional(),
    CPA: z.string().optional(),
    trafficSources: z.string().optional(),
    verticals: z.array(z.string()).optional(),
    targetRegions: z.array(z.string()).optional(),
    howDidYouHearAboutUs: z.string().optional(),
    refferedByPartner: z.string().optional(),
    subscribeToNewsletter: z.boolean().optional(),
    termsAndConditions: z.boolean().optional(),
  });

export type AffiliateApplicationFormSchema = z.infer<
  ReturnType<typeof createAffiliateApplicationFormSchema>
>;
