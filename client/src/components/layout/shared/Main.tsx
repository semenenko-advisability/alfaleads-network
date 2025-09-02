"use client";
import ArrowRight from "@/assets/icons/arrow-right.svg";
import ArrowRightSmall from "@/assets/icons/arrow-right-16.svg";
import { ActionButton } from "@/components/ui/ActionButton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import styles from "@/styles/sections/shared/main.module.scss";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import React from "react";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";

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
  const pathname = usePathname();
  const t = useTranslations();
  const locale = useLocale();

  const formLink = pathname.includes("/affiliates")
    ? "/affiliates/form"
    : "/advertisers/form";

  return (
    <section>
      {!pathname.includes("/blog") && (
        <div className={styles.bgVideoContainer}>
          <video
            autoPlay
            muted
            loop
            playsInline
            className={` ${
              pathname.includes("/advertisers")
                ? styles.bgVideoAdvertisers
                : styles.bgVideo
            }`}
            preload="auto"
            poster={
              pathname.includes("/advertisers")
                ? "/images/wave_black.png"
                : "/images/mainVideo.png"
            }
          >
            {pathname.includes("/advertisers") ? (
              <>
                <source src="/videos/wave_black.webm" type="video/webm" />
                <source src="/videos/wave_black.mp4" type="video/mp4" />
              </>
            ) : (
              <>
                <source src="/videos/waves.webm" type="video/webm" />
                <source src="/videos/waves.mp4" type="video/mp4" />
              </>
            )}

            {t("video_not_supported")}
          </video>
        </div>
      )}

      <div
        className={`${styles.affiliatesPage} ${
          pathname.includes("/blog") ? styles.blogPage : ""
        }`}
        style={{
          position: pathname.includes("/blog") ? "inherit" : "absolute",
        }}
      >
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
              <span className={styles.opacity100}> {actionTextHighlight}</span>{" "}
              <span style={{ display: "block", width: "100%" }}>
                {actionText}
              </span>
            </p>
          </div>

          {readyText && (
            <div className={styles.readyToJoinContainer}>
              <div className={styles.readyTextContainer}>
                <p className={styles.readyText}>{readyText}</p>
              </div>

              <div className={styles.buttonContainer}>
                <ActionButton
                  href={formLink}
                  text={buttonText || t("affiliates_main_button")}
                  width="100%"
                />
              </div>

              <div
                className={`${styles.followUsContainer} ${
                  locale === "ru"
                    ? styles.ruFollowUsContainer
                    : styles.enFollowUsContainer
                }`}
              >
                <p className={styles.followUsText}>
                  {t("follow_us")}
                  <br />
                  {t("on_social_media")}
                </p>

                <SocialMediaButton variant="instagram" white />

                <SocialMediaButton variant="linkedIn" white />

                {locale === "ru" && (
                  <SocialMediaButton variant="telegram36" white />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
