"use client";
import styles from "@/styles/sections/footer.module.scss";
import Image from "next/image";
import { NavButton } from "../ui/NavButton";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export const Footer = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <footer className={styles.footer}>
      {isMobile ? (
        <>
          <div className={styles.mobileLinksContainer}>
            <div className={styles.rowContainer}>
              <p className={styles.columnTitle}>[ Join us ]</p>

              <div className={styles.columnContent}>
                <NavButton text="Affiliates" position="footer" link="" />
                <NavButton text="Advertisers" position="footer" link="" />
              </div>
            </div>

            <div className={styles.rowContainer}>
              <p className={styles.columnTitle}>[ Navigation ]</p>

              <div className={styles.columnContent}>
                <NavButton text="FAQ" position="footer" link="" />
                <NavButton text="Blog" position="footer" link="" />
                <NavButton text="Careers" position="footer" link="" />
              </div>
            </div>

            <div className={styles.rowContainer}>
              <p className={styles.columnTitle}>[ Social ]</p>

              <div className={styles.columnContent}>
                <NavButton text="Instagram" position="footer" link="" />
                <NavButton text="LinkedIn" position="footer" link="" />
              </div>
            </div>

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
                  alt="logo"
                  width={70}
                  height={32}
                  priority
                />
                <p className={styles.columnTitle}>© Alfaleads Network 2025 </p>
              </div>

              <div className={styles.columnContent}>
                <NavButton
                  text="Manage cookies"
                  position="footer"
                  link=""
                  dark
                />

                <NavButton
                  text="Privacy policy"
                  position="footer"
                  link=""
                  dark
                />

                <NavButton text="Terms of use" position="footer" link="" dark />
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div>
            <Image
              src="/icons/logo.svg"
              alt="logo"
              width={100}
              height={50}
              priority
            />
          </div>

          <div className={styles.linksContainer}>
            <div className={styles.columnContainer}>
              <p className={styles.columnTitle}>[ Join us ]</p>

              <div className={styles.columnContent}>
                <NavButton text="Affiliates" position="footer" link="" />
                <NavButton text="Advertisers" position="footer" link="" />
              </div>

              <div className={styles.columnExtraContent}>
                <p className={styles.columnTitle}>[ General inquiries ]</p>
                <NavButton
                  text="support@alfaleads.net"
                  position="footer"
                  link=""
                />
              </div>
            </div>

            <div className={styles.columnContainer}>
              <p className={styles.columnTitle}>[ Navigation ]</p>

              <div className={styles.columnContent}>
                <NavButton text="FAQ" position="footer" link="" />

                <NavButton text="Blog" position="footer" link="" />

                <NavButton text="Careers" position="footer" link="" />

                <NavButton text="Contact PR" position="footer" link="" />
              </div>

              <div
                className={styles.columnExtraContent}
                style={{ marginTop: "76px" }}
              >
                <NavButton text="Terms of use" position="footer" link="" dark />
                <NavButton
                  text="Manage cookies"
                  position="footer"
                  link=""
                  dark
                />
              </div>
            </div>

            <div className={styles.columnContainer}>
              <p className={styles.columnTitle}>[ Social ]</p>

              <div className={styles.columnContent}>
                <NavButton text="Instagram" position="footer" link="" />
                <NavButton text="LinkedIn" position="footer" link="" />
              </div>

              <div className={styles.columnExtraContent}>
                <NavButton
                  text="Privacy policy"
                  position="footer"
                  link=""
                  dark
                />
                <p className={styles.columnTitle}>© Alfaleads Network 2025 </p>
              </div>
            </div>
          </div>
        </>
      )}
    </footer>
  );
};
