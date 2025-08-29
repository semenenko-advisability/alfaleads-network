"use client";
import { useEffect } from "react";
import Script from "next/script";
import { useCookieConsent } from "@/hooks/useCookieConsent";

export const GoogleAnalytics = () => {
  const { isAccepted } = useCookieConsent();
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  // is domain correct?
  const isCorrectDomain = () => {
    if (typeof window === "undefined") return false;

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const currentOrigin = window.location.origin;

    return (
      baseUrl === "https://alfaleads.net" &&
      currentOrigin === "https://alfaleads.net"
    );
  };

  // if domain is correct and user has accepted cookies, load GA
  const shouldLoadGA = isCorrectDomain() && isAccepted;

  const isGAInitialized = typeof window !== "undefined" && !!window.gtag;

  useEffect(() => {
    if (shouldLoadGA && window.gtag) {
      // update cookie consent
      window.gtag("consent", "update", {
        analytics_storage: "granted",
        ad_storage: "granted",
      });

      console.log("Google Analytics enabled with user consent");
    }
  }, [shouldLoadGA]);

  // if conditions are not met, do not load scripts
  if (!shouldLoadGA || isGAInitialized) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          
          gtag('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied'
          });
          
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  );
};
