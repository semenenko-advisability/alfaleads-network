"use client";
import { useEffect } from "react";
import Script from "next/script";
import { useCookieConsent } from "@/hooks/useCookieConsent";
import type { YandexMetricaInitOptions } from "@/types/global";

interface AnalyticsProps {
  nonce?: string;
}

export const Analytics = ({ nonce }: AnalyticsProps) => {
  const { isAccepted } = useCookieConsent();
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const yandexCounterId = process.env.NEXT_PUBLIC_YANDEX_METRICA_ID;

  // Типизированная конфигурация для Яндекс.Метрики
  const yandexConfig: YandexMetricaInitOptions = {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  };

  // is domain correct?
  const isCorrectDomain = () => {
    if (typeof window === "undefined") return false;

    const allowedDomains = ["https://alfaleads.net"];

    return allowedDomains.includes(window.location.origin);
  };

  // if domain is correct and user has accepted cookies, load analytics
  const shouldLoadAnalytics = isCorrectDomain() && isAccepted;

  const isGAInitialized = typeof window !== "undefined" && !!window.gtag;
  const isYMInitialized = typeof window !== "undefined" && !!window.ym;

  useEffect(() => {
    if (shouldLoadAnalytics && typeof window !== "undefined") {
      // update cookie consent for GA if it's loaded
      if (isGAInitialized) {
        window.gtag("consent", "update", {
          analytics_storage: "granted",
          ad_storage: "granted",
        });
        console.log("Google Analytics enabled with user consent");
      }

      // Log if Yandex Metrica is loaded
      if (isYMInitialized) {
        console.log("Yandex Metrica enabled with user consent");
      }
    }
  }, [shouldLoadAnalytics, isGAInitialized, isYMInitialized]);

  // if conditions are not met, do not load scripts
  if (!shouldLoadAnalytics) {
    return null;
  }

  return (
    <>
      {/* Google Analytics */}
      {!isGAInitialized && (
        <>
          <Script
            nonce={nonce}
            src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
            strategy="afterInteractive"
          />
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            nonce={nonce}
          >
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
      )}

      {/* Yandex Metrica */}
      {!isYMInitialized && (
        <Script id="yandex-metrica" strategy="afterInteractive" nonce={nonce}>
          {`
            (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

            ym(${yandexCounterId}, "init", ${JSON.stringify(yandexConfig)});
          `}
        </Script>
      )}
    </>
  );
};
