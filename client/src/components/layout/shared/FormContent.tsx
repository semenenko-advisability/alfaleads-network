"use client";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";
import styles from "@/styles/sections/shared/formContent.module.scss";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

interface FormContentProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export const FormContent = ({
  title,
  description,
  children,
}: FormContentProps) => {
  const t = useTranslations();

  const pathname = usePathname();

  return (
    <>
      <div className={styles.bgVideoContainer}>
        <video autoPlay muted loop playsInline className={styles.bgVideo}>
          <source src="/videos/wave_form.webm" type="video/webm" />
          {t("video_not_supported")}
        </video>
      </div>
      <section className={styles.formContent}>
        <div className={styles.leftSide}>
          <div className={styles.formInfoContainer}>
            <h1 className={styles.formTitle}>
              <span>{title}</span>
              <span style={{ display: "block" }}>application form</span>
            </h1>
            <p className={styles.formDescription}>{description}</p>

            {pathname.includes("/affiliates/form") && (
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
        <div className={styles.formStepsContainer}>{children}</div>
      </section>
    </>
  );
};
