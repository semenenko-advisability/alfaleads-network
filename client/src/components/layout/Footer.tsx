"use client";
import styles from "@/styles/sections/footer.module.scss";
import Image from "next/image";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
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
            <button className={styles.footerButton} onClick={() => {}}>
              Affiliates
            </button>
            <button className={styles.footerButton} onClick={() => {}}>
              Advertisers
            </button>
          </div>

          <div className={styles.columnExtraContent}>
            <p className={styles.columnTitle}>[ General inquiries ]</p>
            <button className={styles.footerButton} onClick={() => {}}>
              support@alfaleads.net
            </button>
          </div>
        </div>

        <div className={styles.columnContainer}>
          <p className={styles.columnTitle}>[ Navigation ]</p>

          <div className={styles.columnContent}>
            <button className={styles.footerButton} onClick={() => {}}>
              FAQ
            </button>
            <button className={styles.footerButton} onClick={() => {}}>
              Blog
            </button>
            <button className={styles.footerButton} onClick={() => {}}>
              Careers
            </button>
            <button className={styles.footerButton} onClick={() => {}}>
              Contact PR
            </button>
          </div>

          <div
            className={styles.columnExtraContent}
            style={{ marginTop: "76px" }}
          >
            <button className={styles.footerDarkButton} onClick={() => {}}>
              Terms of use
            </button>
            <button className={styles.footerDarkButton} onClick={() => {}}>
              Manage cookies
            </button>
          </div>
        </div>

        <div className={styles.columnContainer}>
          <p className={styles.columnTitle}>[ Social ]</p>

          <div className={styles.columnContent}>
            <button className={styles.footerButton} onClick={() => {}}>
              Instagram
            </button>
            <button className={styles.footerButton} onClick={() => {}}>
              LinkedIn
            </button>
          </div>

          <div className={styles.columnExtraContent}>
            <button className={styles.footerDarkButton} onClick={() => {}}>
              Privacy policy
            </button>
            <p className={styles.columnTitle}>© Alfaleads Network 2025 </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
