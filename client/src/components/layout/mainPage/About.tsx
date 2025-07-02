import ZAP from "@/assets/icons/zap.svg";
import { ActionButton } from "@/components/ui/ActionButton";
import styles from "@/styles/sections/mainPage/about.module.scss";

export const About = () => {
  return (
    <section className={styles.about}>
      <button className={styles.poweredByButton}>
        <ZAP />
        Powered by Alfaleads Group
      </button>

      <h2 className={styles.aboutText}>
        <span className={styles.translatedText}>Alfaleads Network</span> is the
        only iGaming affiliate network with{" "}
        <span className={styles.newLineText}>
          in-depth SEO expertise on a global scale and years of hands-on
          experience in all other traffic sources.
        </span>
      </h2>

      <div className={styles.aboutContainer}>
        <div className={styles.actionButtonsContainer}>
          <ActionButton text="Affiliates" onClick={() => {}} />
          <ActionButton text="Advertisers" onClick={() => {}} secondaryColor />
        </div>

        <span className={styles.aboutSourcesContainer}>
          <p className={styles.sourcesTitle}>{`[ Sources we work with ]`}</p>
          <h3 className={styles.sources}>
            SEO, ASO, PPC, UAC, In-App, Social, Influence, Email etc.
          </h3>
        </span>
      </div>
    </section>
  );
};
