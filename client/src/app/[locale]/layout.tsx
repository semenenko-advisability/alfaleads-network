import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieCard } from "@/components/ui/CookieCard";
import { ReactQueryProvider } from "../providers/ReactQueryProvider";
import { routing } from "@/i18n/routing";
import "@/styles/global.scss";

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>
          <ReactQueryProvider>
            <Header />
            {children}
            <Footer />
            <CookieCard />
          </ReactQueryProvider>
        </NextIntlClientProvider>
        <div id="modal" />
      </body>
    </html>
  );
}
