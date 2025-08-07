"use client";
import { FAQSection } from "@/components/layout/faqPage/FAQSection";
import { Main } from "@/components/layout/faqPage/Main";
import { GoUpButton } from "@/components/ui/GoUpButton";
import { SectionName } from "@/components/ui/SectionName";
import { useTranslations } from "next-intl";
import styles from "@/styles/sections/faqPage/page.module.scss";

export function FAQPageClient() {
  const t = useTranslations();

  return (
    <>
      <>
        <div className={styles.sectionNameFAQContainer}>
          <SectionName sectionTitle={t("faq_section_title")} />
        </div>
        <Main />
      </>
      <FAQSection />
      <GoUpButton />
    </>
  );
}
