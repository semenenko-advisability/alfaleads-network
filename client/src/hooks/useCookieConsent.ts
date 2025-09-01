import { useState, useEffect } from "react";

export const useCookieConsent = () => {
  const [cookieConsent, setCookieConsent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const choice = localStorage.getItem("cookieChoice");
    const timestamp = localStorage.getItem("cookieTimestamp");

    if (choice && timestamp) {
      const consentDate = new Date(parseInt(timestamp));
      const now = new Date();
      const oneYear = 365 * 24 * 60 * 60 * 1000; // 1 year

      if (now.getTime() - consentDate.getTime() > oneYear) {
        localStorage.removeItem("cookieChoice");
        localStorage.removeItem("cookieTimestamp");
        setCookieConsent(null);
      } else {
        setCookieConsent(choice);
      }
    } else {
      setCookieConsent(choice);
    }

    setIsLoading(false);
  }, []);

  const acceptCookies = () => {
    const timestamp = Date.now().toString();
    localStorage.setItem("cookieChoice", "accepted");
    localStorage.setItem("cookieTimestamp", timestamp);
    setCookieConsent("accepted");

    // Включаем аналитику при согласии
    if (typeof window !== "undefined") {
      // Google Analytics
      if (window.gtag) {
        window.gtag("consent", "update", {
          analytics_storage: "granted",
          ad_storage: "granted",
        });
      }

      // Яндекс.Метрика уже включается автоматически при загрузке скриптов
      // Дополнительных действий не требуется
      console.log("Analytics enabled: GA and Yandex Metrica");
    }
  };

  const declineCookies = () => {
    const timestamp = Date.now().toString();
    localStorage.setItem("cookieChoice", "declined");
    localStorage.setItem("cookieTimestamp", timestamp);
    setCookieConsent("declined");

    // Отключаем аналитику при отказе
    if (typeof window !== "undefined") {
      // Google Analytics
      if (window.gtag) {
        window.gtag("consent", "update", {
          analytics_storage: "denied",
          ad_storage: "denied",
        });
      }

      // Для Яндекс.Метрики скрипты просто не загружаются при отказе
      console.log(
        "Analytics disabled: GA consent denied, YM scripts not loaded"
      );
    }
  };

  const resetCookieChoice = () => {
    localStorage.removeItem("cookieChoice");
    localStorage.removeItem("cookieTimestamp");
    setCookieConsent(null);
  };

  return {
    cookieConsent,
    isLoading,
    isAccepted: cookieConsent === "accepted",
    isDeclined: cookieConsent === "declined",
    hasChoice: cookieConsent !== null,
    acceptCookies,
    declineCookies,
    resetCookieChoice,
  };
};
