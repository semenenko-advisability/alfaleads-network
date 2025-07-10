"use client";
import PlusIcon from "@/assets/icons/plus.svg";
import styles from "@/styles/ui/faqBlock.module.scss";
import { HorizontalLine } from "./HorizontalLine";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQBlockProps {
  title: string;
  text: string;
  text2?: string;
}

export const FAQBlock = ({ title, text, text2 }: FAQBlockProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.faqBlock}>
      <button
        className={`${styles.titleAndIconButton} ${isOpen ? styles.open : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <div className={styles.titleContainer}>
          <h3 className={styles.title}>{title}</h3>
        </div>
        <motion.span
          className={styles.plusIcon}
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          <PlusIcon />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            className={styles.animatedTextContainer}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className={styles.textContainer}>
              <p className={styles.text}>{text}</p>
              {text2 && <p className={styles.text2}>{text2}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && <HorizontalLine />}
    </div>
  );
};
