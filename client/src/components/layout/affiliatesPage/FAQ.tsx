import { ActionButton } from "@/components/ui/ActionButton";
import { FAQBlock } from "@/components/ui/FAQBlock";
import styles from "@/styles/sections/affiliatesPage/faq.module.scss";
import { FAQSectionType } from "@/types/FAQSectionType";
import { useTranslations } from "next-intl";

export const FAQ = () => {
  const t = useTranslations("faq");
  const sections = t.raw("sections") as FAQSectionType[];

  const commonSection = sections[0];

  return (
    <section className={styles.faq}>
      <div className={styles.contentContainer}>
        <div className={styles.descrContainer}>
          <p className={styles.descr}>
            Here’s top-5 most asked questions about working with Alfaleads
            Network
          </p>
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
        <p className={styles.faqFooterText}>Any questions left?</p>

        <div className={styles.buttonContainer}>
          <ActionButton text="Learn more" width="100%" />
        </div>
      </div>
    </section>
  );
};
