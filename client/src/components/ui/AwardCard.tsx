import { useMediaQuery } from "@/hooks/useMediaQuery";
import styles from "@/styles/ui/awardCard.module.scss";

interface AwardCardProps {
  from: string;
  title: string;
  year: string;
  media?: string;
}

export const AwardCard = ({ from, title, year, media }: AwardCardProps) => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  const words = from.split(" ");

  const firstPart = year.slice(0, 2);
  const secondPart = year.slice(2);

  return (
    <div className={styles.awardCardContainer}>
      <div className={styles.awardCard}>
        <h2 className={styles.place}>
          {words.map((word, idx) => (
            <span key={idx} className={styles.word}>
              {word}
            </span>
          ))}
        </h2>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.yearContainer}>
          <p className={styles.year}>{firstPart}</p>
          <p className={styles.year}>{secondPart}</p>
        </div>
      </div>

      {!isMobile && media && (
        <div className={styles.videoContainer}>
          <video
            autoPlay
            muted
            loop
            playsInline
            className={styles.video}
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            onContextMenu={(e) => e.preventDefault()}
          >
            <source src={media} type="video/webm" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}
    </div>
  );
};
