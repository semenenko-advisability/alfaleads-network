import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const response = handleI18nRouting(request);

  try {
    const url = new URL(request.url);
    const search = url.searchParams;

    console.log("🔍 [Middleware] Processing request:", {
      url: url.toString(),
      pathname: url.pathname,
      search: url.search,
    });

    const utmParams = {
      utm_source: search.get("utm_source") || undefined,
      utm_medium: search.get("utm_medium") || undefined,
      utm_campaign: search.get("utm_campaign") || undefined,
      utm_term: search.get("utm_term") || undefined,
      utm_content: search.get("utm_content") || undefined,
    } as const;

    console.log("📊 [Middleware] UTM params found:", utmParams);

    const cookieStore = request.cookies;

    const cookieOptions = {
      path: "/",
      httpOnly: false,
      sameSite: "lax" as const,
      secure: true,
      maxAge: 60 * 60 * 24 * 90, // 90 days
    };

    const setIfAbsent = (name: string, value: string | null | undefined) => {
      if (!value) {
        console.log(`🍪 [Middleware] Skipping ${name}: no value`);
        return;
      }

      const existingCookie = cookieStore.get(name)?.value;
      if (!existingCookie) {
        console.log(`🍪 [Middleware] Setting new cookie: ${name} = ${value}`);
        response.cookies.set(name, value, cookieOptions);
      } else {
        console.log(
          `🍪 [Middleware] Cookie already exists: ${name} = ${existingCookie}`
        );
      }
    };

    const hasAnyUtm = Object.values(utmParams).some(Boolean);
    console.log("🎯 [Middleware] Has UTM params:", hasAnyUtm);

    // Initial landing page
    console.log("🏠 [Middleware] Setting initial landing page");
    setIfAbsent("initial_landing_page", url.toString());

    // Initial referrer (external), note: header can be null on direct visits
    const referer = request.headers.get("referer");
    console.log("🔗 [Middleware] Referrer header:", referer || "null");
    setIfAbsent("initial_referrer", referer || "");

    // Persist UTM params only on first visit
    if (hasAnyUtm) {
      console.log("💾 [Middleware] Setting UTM cookies for first time");
      setIfAbsent("initial_utm_source", utmParams.utm_source);
      setIfAbsent("initial_utm_medium", utmParams.utm_medium);
      setIfAbsent("initial_utm_campaign", utmParams.utm_campaign);
      setIfAbsent("initial_utm_term", utmParams.utm_term);
      setIfAbsent("initial_utm_content", utmParams.utm_content);
    } else {
      console.log("⏭️ [Middleware] No UTM params, skipping UTM cookie setting");
    }

    console.log("✅ [Middleware] Processing complete");
    return response as NextResponse;
  } catch (error) {
    console.error("❌ [Middleware] Error occurred:", error);
    return response as NextResponse;
  }
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
