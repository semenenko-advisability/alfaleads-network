import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieCard } from "@/components/ui/CookieCard";
import { Analytics } from "@/features/analytics/Analytics";
import { getCSPNonce } from "@/hooks/useCSPNonce";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { routing } from "@/i18n/routing";
import "@/styles/global.scss";
import { ClientProviders } from "../providers/ClientProviders";

export default async function RootLayout(props: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { children } = props;
  const { locale } = await props.params;

  if (!routing.locales.includes(locale as "en" | "ru")) notFound();

  const messages = await getMessages({ locale });

  const nonce = await getCSPNonce();

  return (
    <html lang={locale}>
      <head>
        <link rel="icon" href="/favicons/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/favicons/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicons/apple-touch-icon.png" />
        <link rel="manifest" href="/favicons/site.webmanifest" />
      </head>
      <body>
        <Analytics nonce={nonce} />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ErrorBoundary>
            <ClientProviders>
              <Header />
              {children}
              <Footer />
              <CookieCard />
            </ClientProviders>
          </ErrorBoundary>
        </NextIntlClientProvider>
        <div id="modal" />
      </body>
    </html>
  );
}
