/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import PlusIcon from "@/assets/icons/plus.svg";
import styles from "@/styles/ui/faqBlock.module.scss";
import { HorizontalLine } from "./HorizontalLine";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import parse, { domToReact, HTMLReactParserOptions } from "html-react-parser";
import { useLocale } from "next-intl";
import { LINKS } from "@/constants/links";

interface FAQBlockProps {
  title: string;
  text: string;
  text2?: string;
  searchValue?: string;
}

export const FAQBlock = ({
  title,
  text,
  text2,
  searchValue,
}: FAQBlockProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale() as "en" | "ru";

  useEffect(() => {
    if (searchValue && searchValue.length >= 3) {
      const lowerSearch = searchValue.toLowerCase();
      if (
        text.toLowerCase().includes(lowerSearch) ||
        (text2 && text2.toLowerCase().includes(lowerSearch))
      ) {
        setIsOpen(true);
      }
    }
  }, [searchValue, text, text2]);

  const highlightText = (input: string) => {
    if (!searchValue) return input;

    const regex = new RegExp(`(${searchValue})`, "gi");
    return input.replace(
      regex,
      `<span class="${styles.highlighted}">$1</span>`
    );
  };

  const options: HTMLReactParserOptions = {
    replace: (domNode) => {
      if (domNode.type === "tag" && LINKS[domNode.name as keyof typeof LINKS]) {
        const tag = domNode.name as keyof typeof LINKS;
        const href = LINKS[tag][locale] || LINKS[tag].en;
        const isExternalLink =
          href.startsWith("http://") || href.startsWith("https://");

        return (
          <a
            href={href}
            {...(isExternalLink && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            className={styles.link}
          >
            {domToReact(domNode.children as any, options)}
          </a>
        );
      }
      return undefined;
    },
  };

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
          style={{ y: "-50%" }}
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
              <p className={styles.text}>
                {parse(highlightText(text), options)}
              </p>
              {text2 && (
                <p className={styles.text2}>
                  {parse(highlightText(text2), options)}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <div className={styles.horizontalLine}>
          <HorizontalLine />
        </div>
      )}
    </div>
  );
};
