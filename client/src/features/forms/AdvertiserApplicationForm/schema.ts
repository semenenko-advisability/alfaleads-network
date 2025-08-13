import { z } from "zod";

export const createAdvertiserApplicationFormSchema = (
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
    companyName: z
      .string()
      .min(1, { message: t("advertiser_validation_company_name_required") }),
    targetGEOs: z
      .string()
      .min(1, { message: t("advertiser_validation_target_geos_required") }),
    websiteLink: z
      .string()
      .url({ message: t("advertiser_validation_website_link_invalid") })
      .min(1, { message: t("advertiser_validation_website_link_required") }),
    reference: z
      .string()
      .min(1, { message: t("advertiser_validation_reference_required") }),
    howDidYouHearAboutUs: z.string().optional(),
    stayInTouch: z
      .string()
      .min(1, { message: t("advertiser_validation_stay_in_touch_required") }),
    details: z.string().optional(),
    refferedByPartner: z.string().optional(),
    subscribeToNewsletter: z.boolean().optional(),
    termsAndConditions: z.boolean().optional(),
  });

export type AdvertiserApplicationFormSchema = z.infer<
  ReturnType<typeof createAdvertiserApplicationFormSchema>
>;
