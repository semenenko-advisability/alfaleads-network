import { ActionButton } from "@/components/ui/ActionButton";
import { FAQBlock } from "@/components/ui/FAQBlock";
import { FAQCONTENT } from "@/constants/faq";
import styles from "@/styles/sections/affiliatesPage/faq.module.scss";

export const FAQ = () => {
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
          {FAQCONTENT.map((item, index) => (
            <FAQBlock
              key={index}
              title={item.title}
              text={item.text}
              text2={item.text2}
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
