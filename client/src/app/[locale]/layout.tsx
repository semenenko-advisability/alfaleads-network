import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieCard } from "@/components/ui/CookieCard";
import { routing } from "@/i18n/routing";
import "@/styles/global.scss";
import { ClientProviders } from "../providers/ClientProviders";

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  if (!routing.locales.includes(locale as "en" | "ru")) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ClientProviders>
            <Header />
            {children}
            <Footer />
            <CookieCard />
          </ClientProviders>
        </NextIntlClientProvider>
        <div id="modal" />
      </body>
    </html>
  );
}
