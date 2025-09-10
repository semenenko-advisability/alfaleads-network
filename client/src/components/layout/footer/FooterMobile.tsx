import styles from "@/styles/sections/footer.module.scss";
import { useLocale, useTranslations } from "next-intl";
import { NavButton } from "@/components/ui/NavButton";
import Image from "next/image";
import { useDocumentLink } from "@/hooks/useDocumentLink";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export const FooterMobile = () => {
  const isSmallScreen = useMediaQuery("(max-width: 576px)");
  const t = useTranslations();

  const locale = useLocale();
  const isEn = locale === "en";

  const { getDocumentLink } = useDocumentLink();

  return (
    <>
      <div className={styles.mobileLinksContainer}>
        <nav className={styles.rowContainer} aria-label="Join us links">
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

        <nav className={styles.rowContainer} aria-label="Navigation links">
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

        <nav className={styles.rowContainer} aria-label="Social media links">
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
        </nav>

        <div className={styles.rowContainer} style={{ marginTop: "22px" }}>
          <div className={styles.columnContent}>
            <p className={styles.columnTitle}>
              [ {t("footer_general_inquiries")} ]
            </p>
            <NavButton
              text="support@alfaleads.net"
              position="footer"
              link="mailto:support@alfaleads.net"
            />
          </div>
        </div>

        <div
          className={styles.rowContainer}
          style={{ marginTop: "39px", minHeight: "121px" }}
        >
          <div
            className={styles.columnContent}
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            <Image
              src="/icons/logo.svg"
              alt="Alfaleads Network"
              width={70}
              height={32}
              loading="lazy"
            />
            <small className={styles.columnTitle}>
              {t("footer_copyright")} {!isSmallScreen && "2025"}
              {isSmallScreen && (
                <span
                  style={{
                    display: "flex",
                    justifyContent: "start",
                  }}
                >
                  2025
                </span>
              )}
            </small>
          </div>

          <nav
            className={styles.columnContent}
            aria-label="Legal links"
            style={{ marginTop: "auto" }}
          >
            <ul>
              <li>
                <NavButton
                  text={t("manage_cookies")}
                  position="footer"
                  link={getDocumentLink("cookies")}
                  dark
                />
              </li>
              <li>
                <NavButton
                  text={t("privacy_policy")}
                  position="footer"
                  link={getDocumentLink("privacy")}
                  dark
                />
              </li>
              <li>
                <NavButton
                  text={t("terms_of_use")}
                  position="footer"
                  link={getDocumentLink("terms")}
                  dark
                />
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};
