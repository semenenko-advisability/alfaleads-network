"use client";
import { ActionButton } from "@/components/ui/ActionButton";
import { FAQBlock } from "@/components/ui/FAQBlock";
import styles from "@/styles/sections/affiliatesPage/faq.module.scss";
import { FAQSectionType } from "@/types/FAQSectionType";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export const FAQ = () => {
  const t = useTranslations("faq");
  const tGeneral = useTranslations();
  const sections = t.raw("sections") as FAQSectionType[];
  const router = useRouter();

  const commonSection = sections[0];

  return (
    <section className={styles.faq}>
      <div className={styles.contentContainer}>
        <h2 className="visually-hidden">FAQ - Frequently Asked Questions</h2>

        <div className={styles.descrContainer}>
          <p className={styles.descr}>{tGeneral("faq_description")}</p>
        </div>

        <div>
          {commonSection.items.map((item, index) => (
            <FAQBlock
              key={index}
              title={item.question}
              text={item.answer[0]}
              text2={item.answer[1]}
            />
          ))}
        </div>
      </div>

      <div className={styles.faqFooter}>
        <p className={styles.faqFooterText}>{tGeneral("faq_footer_text")}</p>

        <div className={styles.buttonContainer}>
          <ActionButton
            text={tGeneral("faq_footer_button")}
            onClick={() => router.push("/faq")}
            width="100%"
          />
        </div>
      </div>
    </section>
  );
};
