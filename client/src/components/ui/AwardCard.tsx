import Image from "next/image";
import styles from "@/styles/ui/awardCard.module.scss";

interface AwardCardProps {
  place: string;
  title: string;
  year: string;
  video?: string;
  photo?: string;
}

export const AwardCard = ({
  place,
  title,
  year,
  video,
  photo,
}: AwardCardProps) => {
  const words = place.split(" ");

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

      {video && (
        <div className={styles.videoContainer}>
          <video autoPlay muted loop playsInline className={styles.video}>
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      {photo && (
        <div className={styles.photoContainer}>
          <Image src={photo} alt="award" fill />
        </div>
      )}
    </div>
  );
};
