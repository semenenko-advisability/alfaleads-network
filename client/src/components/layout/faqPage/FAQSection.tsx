"use client";
import { FAQBlock } from "@/components/ui/FAQBlock";
import { faqSearchStore } from "@/store/faqSearchStore";
import { FAQSectionType } from "@/types/FAQSectionType";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import { useState } from "react";
import styles from "@/styles/sections/faqPage/faqSection.module.scss";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";

export const FAQSection = observer(() => {
  const [activeSection, setActiveSection] = useState(0);

  const t = useTranslations("faq");
  const tGeneral = useTranslations();
  const sections = t.raw("sections") as FAQSectionType[];

  const handleSection = (idx: number) => {
    setActiveSection(idx);
    faqSearchStore.searchValue = "";
  };

  const searchValue = faqSearchStore.searchValue.toLowerCase();

  const filteredSections = sections.slice(1).map((section) => ({
    ...section,
    items:
      searchValue.length >= 3
        ? section.items.filter((item) =>
            item.question.toLowerCase().includes(searchValue)
          )
        : section.items,
  }));

  const visibleSections =
    searchValue.length >= 3
      ? filteredSections.filter((section) => section.items.length > 0)
      : filteredSections;

  return (
    <section className={styles.faqSection}>
      <h2 className="sr-only">FAQ Questions</h2>
      <div className={styles.questionsContainer}>
        <div className={styles.titlesContainer}>
          {filteredSections.map((section, idx) => (
            <button
              key={section.title}
              className={
                idx === activeSection ? styles.activeButton : styles.button
              }
              onClick={() => handleSection(idx)}
            >
              {section.title}
            </button>
          ))}
        </div>

        <div className={styles.contentContainer}>
          {searchValue.length >= 3 && visibleSections.length === 0 && (
            <p className={styles.notFound}>{t("notFound")}</p>
          )}

          {searchValue.length >= 3
            ? visibleSections.map((section) => (
                <div key={section.title} className={styles.sectionContainer}>
                  {section.items.map((item, idx) => (
                    <FAQBlock
                      key={item.question + idx}
                      title={item.question}
                      text={item.answer[0]}
                      text2={item.answer[1]}
                      searchValue={searchValue}
                    />
                  ))}
                </div>
              ))
            : filteredSections[activeSection].items.map((item, idx) => (
                <FAQBlock
                  key={item.question + idx}
                  title={item.question}
                  text={item.answer[0]}
                  text2={item.answer[1]}
                />
              ))}
        </div>
      </div>

      <div className={styles.faqFooter}>
        <p className={styles.faqFooterText}>{tGeneral("faq_footer_text")}</p>

        <div className={styles.linksContainer}>
          <div className={styles.socialWrapper}>
            <SocialMediaButton variant="email" link="" />

            <a
              className={styles.link}
              href="https://t.me/alfaleads_support"
              target="_blank"
            >
              support@alfaleads.net
            </a>
          </div>

          <div className={styles.socialWrapper}>
            <SocialMediaButton variant="telegram" link="" />

            <a
              className={styles.link}
              href="https://t.me/alfa_support24"
              target="_blank"
            >
              alfa_support24
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});
