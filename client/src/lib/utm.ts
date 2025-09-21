import { COOKIE_KEYS } from "@/constants/cookieKeys";
import { InitialAttribution } from "@/types/initialAttributionTypes";

export function readCookie(cookieName: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const cookies = document.cookie ? document.cookie.split(";") : [];
  for (const cookie of cookies) {
    const [name, ...rest] = cookie.trim().split("=");
    if (name === cookieName) {
      try {
        return decodeURIComponent(rest.join("="));
      } catch {
        return rest.join("=");
      }
    }
  }
  return undefined;
}

export function getInitialAttributionFromCookies(): InitialAttribution {
  const result: InitialAttribution = {};
  (Object.keys(COOKIE_KEYS) as Array<keyof InitialAttribution>).forEach(
    (key) => {
      const value = readCookie(COOKIE_KEYS[key]);
      if (value) {
        result[key] = value;
      }
    }
  );
  return result;
}

// Если формы появятся на других страницах, контекст будет нужен для отслеживания
// на какой странице была отправлена форма
export function getPageContext() {
  if (typeof window === "undefined")
    return {} as {
      pageUri?: string;
      pageName?: string;
    };
  return {
    pageUri: window.location?.href,
    pageName: document?.title,
  } as const;
}
