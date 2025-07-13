"use client";
import styles from "@/styles/sections/footer.module.scss";
import Image from "next/image";
import { NavButton } from "../ui/NavButton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Link from "next/link";

export const Footer = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <footer className={styles.footer}>
      {isMobile ? (
        <>
          <div className={styles.mobileLinksContainer}>
            <nav className={styles.rowContainer} aria-label="Join us links">
              <h3 className={styles.columnTitle}>[ Join us ]</h3>
              <ul className={styles.columnContent}>
                <li>
                  <NavButton text="Affiliates" position="footer" link="#" />
                </li>
                <li>
                  <NavButton text="Advertisers" position="footer" link="#" />
                </li>
              </ul>
            </nav>

            <nav className={styles.rowContainer} aria-label="Navigation links">
              <h3 className={styles.columnTitle}>[ Navigation ]</h3>
              <ul className={styles.columnContent}>
                <li>
                  <NavButton text="FAQ" position="footer" link="#" />
                </li>
                <li>
                  <NavButton text="Blog" position="footer" link="#" />
                </li>
                <li>
                  <NavButton text="Careers" position="footer" link="#" />
                </li>
              </ul>
            </nav>

            <nav
              className={styles.rowContainer}
              aria-label="Social media links"
            >
              <h3 className={styles.columnTitle}>[ Social ]</h3>
              <ul className={styles.columnContent}>
                <li>
                  <NavButton text="Instagram" position="footer" link="#" />
                </li>
                <li>
                  <NavButton text="LinkedIn" position="footer" link="#" />
                </li>
              </ul>
            </nav>

            <div className={styles.rowContainer} style={{ marginTop: "22px" }}>
              <div className={styles.columnContent}>
                <p className={styles.columnTitle}>[ General inquiries ]</p>
                <NavButton
                  text="support@alfaleads.net"
                  position="footer"
                  link=""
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
                  © Alfaleads Network 2025
                </small>
              </div>

              <nav className={styles.columnContent} aria-label="Legal links">
                <ul>
                  <li>
                    <NavButton
                      text="Manage cookies"
                      position="footer"
                      link="#"
                      dark
                    />
                  </li>
                  <li>
                    <NavButton
                      text="Privacy policy"
                      position="footer"
                      link="#"
                      dark
                    />
                  </li>
                  <li>
                    <NavButton
                      text="Terms of use"
                      position="footer"
                      link="#"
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
                <h3 className={styles.columnTitle}>[ Join us ]</h3>
                <ul className={styles.columnContent}>
                  <li>
                    <NavButton text="Affiliates" position="footer" link="#" />
                  </li>
                  <li>
                    <NavButton text="Advertisers" position="footer" link="#" />
                  </li>
                </ul>

                <div className={styles.columnExtraContent}>
                  <p className={styles.columnTitle}>[ General inquiries ]</p>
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
                <h3 className={styles.columnTitle}>[ Navigation ]</h3>
                <ul className={styles.columnContent}>
                  <li>
                    <NavButton text="FAQ" position="footer" link="#" />
                  </li>
                  <li>
                    <NavButton text="Blog" position="footer" link="#" />
                  </li>
                  <li>
                    <NavButton text="Careers" position="footer" link="#" />
                  </li>
                  <li>
                    <NavButton text="Contact PR" position="footer" link="#" />
                  </li>
                </ul>

                <div
                  className={styles.columnExtraContent}
                  style={{ marginTop: "76px" }}
                >
                  <ul>
                    <li>
                      <NavButton
                        text="Terms of use"
                        position="footer"
                        link="#"
                        dark
                      />
                    </li>
                    <li>
                      <NavButton
                        text="Manage cookies"
                        position="footer"
                        link="#"
                        dark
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
                <h3 className={styles.columnTitle}>[ Social ]</h3>
                <ul className={styles.columnContent}>
                  <li>
                    <NavButton text="Instagram" position="footer" link="#" />
                  </li>
                  <li>
                    <NavButton text="LinkedIn" position="footer" link="#" />
                  </li>
                </ul>
                <div className={styles.columnExtraContent}>
                  <ul>
                    <li>
                      <NavButton
                        text="Privacy policy"
                        position="footer"
                        link="#"
                        dark
                      />
                    </li>
                  </ul>
                  <small className={styles.columnTitle}>
                    © Alfaleads Network 2025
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
