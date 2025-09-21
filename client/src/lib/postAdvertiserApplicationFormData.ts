import axios from "axios";
import { AdvertiserApplicationFormSchema } from "@/features/forms/AdvertiserApplicationForm/schema";
import { getInitialAttributionFromCookies } from "@/lib/utm";

export const postAdvertiserApplicationFormData = async (
  data: AdvertiserApplicationFormSchema,
  formId: string
) => {
  const attribution = getInitialAttributionFromCookies();

  const payload = [
    { name: "firstname", value: data.first_name },
    { name: "lastname", value: data.last_name },
    { name: "email", value: data.email },
    { name: "company", value: data.companyName },
    { name: "link_to_your_app", value: data.websiteLink },
    { name: "what_geos_are_you_interested_in", value: data.targetGEOs },
    { name: "how_did_you_hear_about_us_", value: data.howDidYouHearAboutUs },
    {
      name: "please_share_any_relevant_details__budget__payment_method__requirements__etc_",
      value: data.details,
    },
    { name: "who_can_provide_a_reference_", value: data.reference },
    { name: "stay_in_touch", value: String(data.stayInTouch) },
    {
      name: "referred_by_a_partner",
      value: data.refferedByPartner === "Yes" ? "true" : "false",
    },
    {
      name: "i_d_like_to_receive_your_newsletter_",
      value: data.subscribeToNewsletter ? "true" : "false",
    },
    {
      name: "LEGAL_CONSENT.subscription_type_9875866",
      value: data.termsAndConditions ? "true" : "false",
    },
    // UTM and attribution
    { name: "utm_source", value: attribution.utm_source || "" },
    { name: "utm_medium", value: attribution.utm_medium || "" },
    { name: "utm_campaign", value: attribution.utm_campaign || "" },
    { name: "utm_term", value: attribution.utm_term || "" },
    { name: "utm_content", value: attribution.utm_content || "" },
    { name: "initial_referrer", value: attribution.initial_referrer || "" },
    {
      name: "initial_landing_page",
      value: attribution.initial_landing_page || "",
    },
  ];

  const legalConsentOptions = {
    consent: {
      consentToProcess: true,
      text: "I agree to allow this company to store and process my personal data.",
      communications: [
        {
          value: true,
          subscriptionTypeId: 9875866,
          text: "I agree to receive marketing communications.",
        },
      ],
    },
  };

  try {
    const response = await axios.post(
      `https://api.hsforms.com/submissions/v3/integration/submit/${process.env.NEXT_PUBLIC_HS_PORTAL_ID}/${formId}`,
      {
        fields: payload,
        legalConsentOptions,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error posting data:", error);
  }
};
