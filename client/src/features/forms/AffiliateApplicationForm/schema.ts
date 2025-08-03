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
      .min(8, { message: t("validation_password_min_length") })
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        {
          message: t("validation_password_format"),
        }
      ),
    messengers: z
      .string()
      .min(1, { message: t("validation_messenger_required") })
      .regex(/^[^,;\/\|\+\-\(\)\[\]]+$/, {
        message: t("validation_messenger_single_only"),
      }),
    username: z.string().min(1, { message: t("validation_username_required") }),
    experience: z.string().optional(),
    cannotAccessStats: z.boolean().optional(),
    documents: z
      .array(z.instanceof(File))
      .max(7, { message: t("validation_documents_max") })
      .optional(),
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
