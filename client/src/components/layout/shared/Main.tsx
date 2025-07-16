"use client";
import ArrowRight from "@/assets/icons/arrow-right.svg";
import ArrowRightSmall from "@/assets/icons/arrow-right-16.svg";
import { ActionButton } from "@/components/ui/ActionButton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import styles from "@/styles/sections/shared/main.module.scss";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import React from "react";

interface MainProps {
  title: string;
  actionTextHighlight: string;
  actionText: string;
  readyText?: string;
  buttonText?: string;
}

export const Main = ({
  title,
  actionTextHighlight,
  actionText,
  readyText,
  buttonText,
}: MainProps) => {
  const isMobile = useMediaQuery("(max-width: 576px)");
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations();

  const handleActionClick = () => {
    if (pathname.includes("/affiliates")) {
      router.push("/affiliates/form");
    } else {
      router.push("/advertisers/form");
    }
  };

  return (
    <section className={styles.affiliatesPage}>
      <div className={styles.contentContainer}>
        <h1 className={styles.title}>
          {title.split("\n").map((line, idx) => (
            <React.Fragment key={idx}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </h1>

        <div className={styles.actionTextContainer}>
          <p className={styles.actionText}>
            {isMobile ? (
              <ArrowRightSmall width={16} height={16} />
            ) : (
              <ArrowRight width={24} height={24} />
            )}
            <span className={styles.opacity100}>{actionTextHighlight}</span>{" "}
            <span style={{ display: "block", width: "100%" }}>
              {actionText}
            </span>
          </p>
        </div>

        {readyText && (
          <>
            <div className={styles.readyTextContainer}>
              <p className={styles.readyText}>{readyText}</p>
            </div>

            <div className={styles.buttonContainer}>
              <ActionButton
                text={buttonText || t("affiliates_main_button")}
                width="100%"
                onClick={handleActionClick}
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
};
