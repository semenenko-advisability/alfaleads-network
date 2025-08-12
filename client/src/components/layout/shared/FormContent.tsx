"use client";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";
import { stepStore } from "@/store/stepStore";
import { observer } from "mobx-react-lite";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import styles from "@/styles/sections/shared/formContent.module.scss";

interface FormContentProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export const FormContent = observer(
  ({ title, description, children }: FormContentProps) => {
    const t = useTranslations();
    const locale = useLocale();

    const pathname = usePathname();

    const { isFormSubmitted } = stepStore;

    return (
      <>
        <div
          className={`${styles.bgVideoContainer} ${
            isFormSubmitted ? styles.submitted : ""
          }`}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className={`${styles.bgVideo} ${
              isFormSubmitted ? styles.submitted : ""
            }`}
            preload="auto"
            poster="/images/mainVideo.png"
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
          >
            <source src="/videos/wave_form.webm" type="video/webm" />
            <source src="/videos/wave_form.mp4" type="video/mp4" />
            {t("video_not_supported")}
          </video>
        </div>
        <section
          className={`${styles.formContent} ${
            isFormSubmitted ? styles.submitted : ""
          }`}
        >
          <div
            className={`${styles.leftSide} ${
              isFormSubmitted ? styles.submitted : ""
            }`}
          >
            <div
              className={`${styles.formInfoContainer} ${
                isFormSubmitted ? styles.submitted : ""
              }`}
            >
              {isFormSubmitted ? (
                <>
                  <h1 className={styles.formTitle}>
                    <span>{t("form_success_title")}</span>
                  </h1>
                  <p className={styles.formDescription}>
                    {t("form_success_description")}
                  </p>
                  <p
                    className={styles.formDescription}
                    style={{ display: "block" }}
                  >
                    {t("form_success_social_text")}
                  </p>
                </>
              ) : (
                <>
                  <h1 className={styles.formTitle}>
                    <span>{title}</span>
                    <span style={{ display: "block" }}>
                      {t("form_application_form")}
                    </span>
                  </h1>

                  <p className={styles.formDescription}>{description}</p>
                </>
              )}

              {isFormSubmitted && (
                <div className={styles.socialMediaButtonsContainer}>
                  <SocialMediaButton variant="instagram" />
                  <SocialMediaButton variant="linkedIn" />
                  <SocialMediaButton variant="telegram36" />
                </div>
              )}

              {!isFormSubmitted && pathname.includes("/affiliates/form") && (
                <p className={styles.loginText}>
                  <a
                    href="https://my.alfaleads.net/signin"
                    target="_blank"
                    className={styles.loginLink}
                  >
                    {t("form_login_link")} {""}
                  </a>
                  {t("form_login_text")}
                </p>
              )}

              <p className={styles.supportText}>
                <span>{t("form_support_text")}</span>
                <span style={{ display: "block" }}>
                  {t("form_support_help")}
                </span>
              </p>

              <div className={styles.linksContainer}>
                <div className={styles.socialWrapper}>
                  <SocialMediaButton variant="email24" />

                  <a
                    className={styles.link}
                    href="mailto:support@alfaleads.net"
                    target="_blank"
                  >
                    {t("form_support_email")}
                  </a>
                </div>

                <div className={styles.socialWrapper}>
                  <SocialMediaButton variant="telegram24" />

                  <a
                    className={styles.link}
                    href="https://t.me/alfa_support24"
                    target="_blank"
                  >
                    {t("form_support_telegram")}
                  </a>
                </div>
              </div>
            </div>
          </div>
          {!isFormSubmitted && (
            <div className={styles.formStepsContainer}>{children}</div>
          )}

          <div className={styles.mobileFormFooter}>
            <p className={styles.supportText_Mobile}>
              <span>{t("form_support_text")}</span>
              <span style={{ display: "block" }}>{t("form_support_help")}</span>
            </p>

            <div className={styles.linksContainer_Mobile}>
              <div className={styles.socialWrapper}>
                <SocialMediaButton variant="email" />

                <a
                  className={styles.link}
                  href="mailto:support@alfaleads.net"
                  target="_blank"
                >
                  {t("form_support_email")}
                </a>
              </div>

              {locale === "ru" && (
                <div className={styles.socialWrapper}>
                  <SocialMediaButton variant="telegram" />

                  <a
                    className={styles.link}
                    href="https://t.me/alfa_support24"
                    target="_blank"
                  >
                    {t("form_support_telegram")}
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      </>
    );
  }
);
