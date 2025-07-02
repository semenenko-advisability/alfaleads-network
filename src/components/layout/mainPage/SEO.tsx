import { ActionButton } from "@/components/ui/ActionButton";
import { SEOCard } from "@/components/ui/SEOCard";
import styles from "@/styles/sections/mainPage/seo.module.scss";

export const SEO = () => {
  return (
    <section className={styles.seo}>
      <h2 className={styles.seoTitle}>Taking SEO to the next level</h2>

      <div className={styles.contentContainer}>
        <div className={styles.cardsContainer}>
          <SEOCard
            text={`We select the highest-\nconverting offers for cross-\nbrand traffic — in any GEO.`}
          />

          <SEOCard
            text={`Finding your perfect\ntraffic monetization\nmodel (CPA, RevShare,\nHybrid, Flat Fee, etc.).`}
          />

          <SEOCard
            text={`Quickly build out review\nwebsites targeting\nbroad keywords with\nadvertisers, offer\nlistings and profitable\ndeals for webmasters.`}
          />

          <SEOCard
            text={`We have deep expertise\nin both product metrics\n(NGR, sumdep, retention,\nin-out) and analytics\ntools (Ahrefs, Google\nTrends, Semrush,\nSimilarweb, and others).`}
          />
        </div>

        <div>
          <div
            style={{
              width: "100%",
              height: "100%",
              position: "relative",
              overflow: "visible",
            }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              style={{
                position: "absolute",
                width: "955px",
                height: "537px",
                objectFit: "cover",
                overflow: "visible",
                top: -180,
                left: -210,
                zIndex: -1,
              }}
            >
              <source src="/videos/loop.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>

      <div className={styles.actionContainer}>
        <h3 className={styles.actionText}>One step to profit</h3>
        <div className={styles.actionButtonContainer}>
          <ActionButton text="Affiliates" onClick={() => {}} />
        </div>
      </div>
    </section>
  );
};
