"use client";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";
import { stepStore } from "@/store/stepStore";
import styles from "@/styles/sections/shared/formContent.module.scss";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

interface FormContentProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export const FormContent = observer(
  ({ title, description, children }: FormContentProps) => {
    const t = useTranslations();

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
          >
            <source src="/videos/wave_form.webm" type="video/webm" />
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
                    <span>Success!</span>
                  </h1>
                  <p className={styles.formDescription}>
                    Our team is already processing your application.
                  </p>
                  <p
                    className={styles.formDescription}
                    style={{ display: "block" }}
                  >
                    Be the first to see what we&apos;re up to and learn the
                    latest iGaming trends.
                  </p>
                </>
              ) : (
                <>
                  <h1 className={styles.formTitle}>
                    <span>{title}</span>
                    <span style={{ display: "block" }}>application form</span>
                  </h1>

                  <p className={styles.formDescription}>{description}</p>
                </>
              )}

              {isFormSubmitted && (
                <div className={styles.socialMediaButtonsContainer}>
                  <SocialMediaButton variant="instagram" link="" smallIcon />
                  <SocialMediaButton variant="linkedIn" link="" smallIcon />
                </div>
              )}

              {!isFormSubmitted && pathname.includes("/affiliates/form") && (
                <p className={styles.loginText}>
                  <a href="login" className={styles.loginLink}>
                    Log in {""}
                  </a>
                  if you have an account.
                </p>
              )}

              <p className={styles.supportText}>
                <span>Got questions or need a hand with registration?</span>
                <span style={{ display: "block" }}>{`We're always here
              to help.`}</span>
              </p>

              <div className={styles.linksContainer}>
                <div className={styles.socialWrapper}>
                  <SocialMediaButton variant="email" link="" smallIcon />

                  <a
                    className={styles.link}
                    href="https://t.me/alfaleads_support"
                    target="_blank"
                  >
                    support@alfaleads.net
                  </a>
                </div>

                <div className={styles.socialWrapper}>
                  <SocialMediaButton variant="telegram" link="" smallIcon />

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
          </div>
          {!isFormSubmitted && (
            <div className={styles.formStepsContainer}>{children}</div>
          )}
        
          <div className={styles.mobileFormFooter}>
            <p className={styles.supportText_Mobile}>
              <span>Got questions or need a hand with registration?</span>
              <span style={{ display: "block" }}>{`We're always here
              to help.`}</span>
            </p>

            <div className={styles.linksContainer_Mobile}>
              <div className={styles.socialWrapper}>
                <SocialMediaButton variant="email" link="" smallIcon />

                <a
                  className={styles.link}
                  href="https://t.me/alfaleads_support"
                  target="_blank"
                >
                  support@alfaleads.net
                </a>
              </div>

              <div className={styles.socialWrapper}>
                <SocialMediaButton variant="telegram" link="" smallIcon />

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
      </>
    );
  }
);
