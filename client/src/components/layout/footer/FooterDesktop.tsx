import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { NavButton } from "@/components/ui/NavButton";
import { useDocumentLink } from "@/hooks/useDocumentLink";
import styles from "@/styles/sections/footer.module.scss";

export const FooterDesktop = () => {
  const locale = useLocale();
  const isEn = locale === "en";

  const t = useTranslations();

  const { getDocumentLink } = useDocumentLink();

  return (
    <div className={styles.footerDesktop}>
      <div>
        <Link href="/">
          <Image
            src="/icons/logo.svg"
            alt="Alfaleads Network"
            width={100}
            height={50}
            loading="lazy"
          />
        </Link>
      </div>

      <div className={styles.linksContainer}>
        <div className={styles.columnContainer}>
          <nav
            aria-label="Join us and inquiries"
            style={{
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
            }}
          >
            <h3 className={styles.columnTitle}>[ {t("footer_join_us")} ]</h3>
            <ul className={styles.columnContent}>
              <li>
                <NavButton
                  text={t("affiliates")}
                  position="footer"
                  link="/affiliates"
                />
              </li>
              <li>
                <NavButton
                  text={t("advertisers")}
                  position="footer"
                  link="/advertisers"
                />
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.columnContainer}>
          <nav
            aria-label="Primary navigation and legal"
            style={{
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
            }}
          >
            <h3 className={styles.columnTitle}>[ {t("footer_navigation")} ]</h3>
            <ul className={styles.columnContent}>
              <li>
                <NavButton text="FAQ" position="footer" link="/faq" />
              </li>
              <li>
                <NavButton
                  text={t("footer_blog")}
                  position="footer"
                  link="/blog"
                />
              </li>
              <li>
                <NavButton
                  text={t("footer_careers")}
                  position="footer"
                  link="https://alfaleadsgroup.com/career/"
                />
              </li>
              <li>
                <NavButton
                  text={t("footer_contact_pr")}
                  position="footer"
                  link="mailto:pr@alfaleads.net"
                />
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.columnContainer}>
          <nav
            aria-label="Social media and legal"
            style={{
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
            }}
          >
            <h3 className={styles.columnTitle}>[ {t("footer_social")} ]</h3>
            <ul className={styles.columnContent}>
              <li>
                <NavButton
                  text="Instagram"
                  position="footer"
                  link={
                    isEn
                      ? "https://www.instagram.com/alfaleads_ww?igsh=Y3VmbW4ycXdseWZz"
                      : "https://www.instagram.com/alfaleads_cis?igsh=MXg4emNyMzVlazN5dA=="
                  }
                />
              </li>
              <li>
                <NavButton
                  text="LinkedIn"
                  position="footer"
                  link="https://www.linkedin.com/company/alfaleads/"
                />
              </li>

              {locale === "ru" && (
                <li>
                  <NavButton
                    text="Telegram"
                    position="footer"
                    link="https://t.me/alfaleads_updates "
                  />
                </li>
              )}
            </ul>

            <div style={{ marginTop: "76px" }}>
              <ul className={styles.columnExtraContent}>
                <li>
                  <NavButton
                    text={t("terms_of_use")}
                    position="footer"
                    link={getDocumentLink("terms")}
                    dark
                  />
                </li>
                <li>
                  <NavButton
                    text={t("manage_cookies")}
                    position="footer"
                    link={getDocumentLink("cookies")}
                    dark
                  />
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className={styles.columnContainer}>
          <nav
            aria-label="General inquiries"
            style={{
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
            }}
          >
            <p className={styles.columnTitle}>
              [ {t("footer_general_inquiries")} ]
            </p>
            <div className={styles.columnContent}>
              <NavButton
                text="support@alfaleads.net"
                position="footer"
                link="mailto:support@alfaleads.net"
              />
            </div>

            <div className={styles.columnExtraContent}>
              <ul>
                <li>
                  <NavButton
                    text={t("privacy_policy")}
                    position="footer"
                    link={getDocumentLink("privacy")}
                    dark
                  />
                </li>
              </ul>
              <small className={styles.columnTitle}>
                {t("footer_copyright")} 2025
              </small>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};
