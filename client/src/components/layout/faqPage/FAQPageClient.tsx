"use client";
import { FAQSection } from "@/components/layout/faqPage/FAQSection";
import { Main } from "@/components/layout/faqPage/Main";
import { GoUpButton } from "@/components/ui/GoUpButton";

export function FAQPageClient() {
  return (
    <>
      <Main />
      <FAQSection />
      <GoUpButton />
    </>
  );
}
