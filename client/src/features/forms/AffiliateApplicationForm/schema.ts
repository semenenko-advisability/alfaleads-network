import { z } from "zod";

export const createAffiliateApplicationFormSchema = (
  t: (key: string) => string
) =>
  z.object({
    first_name: z
      .string()
      .min(1, { message: t("validation_first_name_required") })
      .max(255, { message: t("validation_max_length") }),

    last_name: z
      .string()
      .min(1, { message: t("validation_last_name_required") })
      .max(255, { message: t("validation_max_length") }),
    email: z
      .string()
      .email({ message: t("validation_email_invalid") })
      .max(255, { message: t("validation_max_length") }),
    password: z
      .string()
      .min(8, { message: t("validation_password_min_length") })
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        {
          message: t("validation_password_format"),
        }
      )
      .max(255, { message: t("validation_max_length") }),
    messengers: z
      .string()
      .min(1, { message: t("validation_messenger_required") })
      .regex(/^[^,;\/\|\+\-\(\)\[\]]+$/, {
        message: t("validation_messenger_single_only"),
      }),
    username: z
      .string()
      .min(1, { message: t("validation_username_required") })
      .max(255, { message: t("validation_max_length") }),
    experience: z
      .string()
      .max(255, { message: t("validation_max_length") })
      .optional(),
    cannotAccessStats: z.boolean().optional(),
    documents: z
      .array(z.instanceof(File))
      .max(7, { message: t("validation_documents_max") })
      .optional(),
    CPA: z
      .string()
      .max(255, { message: t("validation_max_length") })
      .optional(),
    trafficSources: z
      .string()
      .max(255, { message: t("validation_max_length") })
      .optional(),
    verticals: z.array(z.string()).optional(),
    targetRegions: z.array(z.string()).optional(),
    howDidYouHearAboutUs: z
      .string()
      .max(255, { message: t("validation_max_length") })
      .optional(),
    refferedByPartner: z.string().optional(),
    subscribeToNewsletter: z.boolean().optional(),
    termsAndConditions: z.boolean().optional(),
  });

export type AffiliateApplicationFormSchema = z.infer<
  ReturnType<typeof createAffiliateApplicationFormSchema>
>;
