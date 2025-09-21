import { InitialAttribution } from "@/types/initialAttributionTypes";

export const COOKIE_KEYS: Record<keyof InitialAttribution, string> = {
  utm_source: "initial_utm_source",
  utm_medium: "initial_utm_medium",
  utm_campaign: "initial_utm_campaign",
  utm_term: "initial_utm_term",
  utm_content: "initial_utm_content",
  initial_referrer: "initial_referrer",
  initial_landing_page: "initial_landing_page",
};
