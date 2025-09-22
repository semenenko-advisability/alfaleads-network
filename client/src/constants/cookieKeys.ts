import { InitialAttribution } from "@/types/initialAttributionTypes";

export const COOKIE_KEYS: Record<keyof InitialAttribution, string> = {
  full_url: "full_url",
  utm_source: "initial_utm_source",
  utm_medium: "initial_utm_medium",
  utm_campaign: "initial_utm_campaign",
  utm_content: "initial_utm_content",
  utm_term: "initial_utm_term",
};
