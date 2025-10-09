"use client";
import Script from "next/script";
import type { YandexMetricaInitOptions } from "@/types/global";

interface AnalyticsProps {
  nonce?: string;
}

export const Analytics = ({ nonce }: AnalyticsProps) => {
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

  const isGAInitialized = typeof window !== "undefined" && !!window.gtag;
  const isYMInitialized = typeof window !== "undefined" && !!window.ym;

  if (!isCorrectDomain()) return null;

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
              
              gtag('js', new Date());
              gtag('config', '${measurementId}');
            `}
          </Script>
        </>
      )}
      
      {/* Google Tag Manager */}
      {!isGAInitialized && (
        <>
          <Script
            id="google-tag-manager"
            strategy="afterInteractive"
            nonce={nonce}
          >
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-TDB64V3Q');
            `}
          </Script>
          <noscript
            dangerouslySetInnerHTML={{
              __html: `
                <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TDB64V3Q"
                height="0" width="0" style="display:none;visibility:hidden"></iframe>
              `,
            }}
          />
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
