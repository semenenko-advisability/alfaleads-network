import { AwardCard } from "@/components/ui/AwardCard";
import { HorizontalLine } from "@/components/ui/HorizontalLine";
import styles from "@/styles/sections/mainPage/ourAwards.module.scss";

export const OurAwards = () => {
  return (
    <section className={styles.ourAwards}>
      <div className={styles.awardCardsContainer}>
        <AwardCard
          place="AffPapa Awards"
          title="Marketing of the Year"
          year="2025"
          video="/videos/award.mp4"
        />
      </div>

      <div className={styles.horizontalLine}>
        <HorizontalLine />
      </div>
    </section>
  );
};
