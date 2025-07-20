"use client";
import styles from "@/styles/sections/footer.module.scss";
import Image from "next/image";
import { NavButton } from "../ui/NavButton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

export const Footer = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const t = useTranslations();

  const locale = useLocale();
  const isEn = locale === "en";

  const getDocumentLink = (documentType: "terms" | "privacy" | "cookies") => {
    const baseUrl = "/documents";
    const language = isEn ? "en" : "ru";

    const documentMapping = {
      terms: `${language}-TERMS-AND-CONDITIONS-ALFALEADS-NETWORK-AFFILIATE-PROGRAM.pdf`,
      privacy: `${language}-Privacy-Policy-Alfaleads-Network.pdf`,
      cookies: isEn
        ? `${language}-COOKIE-POLICY-ALFALEADS-NETWORK.docx.pdf`
        : `${language}-COOKIE-POLICY-ALFALEADS-NETWORK.pdf`,
    };

    return `${baseUrl}/${language}/${documentMapping[documentType]}`;
  };

  return (
    <footer className={styles.footer}>
      {isMobile ? (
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
              <h3 className={styles.columnTitle}>
                [ {t("footer_navigation")} ]
              </h3>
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
              </ul>
            </nav>

            <nav
              className={styles.rowContainer}
              aria-label="Social media links"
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
                <li>
                  <NavButton
                    text="Telegram"
                    position="footer"
                    link="https://t.me/alfaleads_updates "
                  />
                </li>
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

            <div className={styles.rowContainer} style={{ marginTop: "39px" }}>
              <div
                className={styles.columnContent}
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <Image
                  src="/icons/logo.svg"
                  alt="Alfaleads Network"
                  width={70}
                  height={32}
                  priority
                />
                <small className={styles.columnTitle}>
                  {t("footer_copyright")}
                  {!isEn && (
                    <span style={{ display: "flex", justifyContent: "end" }}>
                      2025
                    </span>
                  )}
                </small>
              </div>

              <nav className={styles.columnContent} aria-label="Legal links">
                <ul>
                  <li>
                    <NavButton
                      text={t("manage_cookies")}
                      position="footer"
                      link={getDocumentLink("cookies")}
                      dark
                      manageCookies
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
      ) : (
        <>
          <div>
            <Link href="/">
              <Image
                src="/icons/logo.svg"
                alt="Alfaleads Network"
                width={100}
                height={50}
                priority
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
                <h3 className={styles.columnTitle}>
                  [ {t("footer_join_us")} ]
                </h3>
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

                <div className={styles.columnExtraContent}>
                  <p className={styles.columnTitle}>
                    [ {t("footer_general_inquiries")} ]
                  </p>
                  <NavButton
                    text="support@alfaleads.net"
                    position="footer"
                    link="mailto:support@alfaleads.net"
                  />
                </div>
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
                <h3 className={styles.columnTitle}>
                  [ {t("footer_navigation")} ]
                </h3>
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
                        manageCookies
                      />
                    </li>
                  </ul>
                </div>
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
                  <li>
                    <NavButton
                      text="Telegram"
                      position="footer"
                      link="https://t.me/alfaleads_updates "
                    />
                  </li>
                </ul>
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
        </>
      )}
    </footer>
  );
};
