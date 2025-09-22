export type AffiliateApplicationFormTypes = {
  lang: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  about: string;
  networks: string;
  traffic_sources: string;
  messengers: Record<string, string>[];
  ref: boolean;
  stats: string[];
  categories: string[];
  target_countries: string[];
  newsletter: boolean;
  discovery_info: string;
  utm: {
    full_url: string;
    utm_source: string;
    utm_medium: string;
    utm_campaign: string;
    utm_content: string;
    utm_term: string;
  }[];
};
