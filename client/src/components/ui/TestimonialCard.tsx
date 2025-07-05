import styles from "@/styles/ui/testimonialCard.module.scss";
import { TestimonialTypes } from "@/types/TestimonialsTypes";
import Image from "next/image";

interface TestimonialCardProps extends TestimonialTypes {
  showingCard?: () => void;
}

export const TestimonialCard = ({
  id,
  text,
  organization_name,
  logoUrl,
}: TestimonialCardProps) => {
  return (
    <div className={styles.testimonialCard} key={id}>
      <p className={styles.text}>{text}</p>

      <div className={styles.fromOrganizationContainer}>
        <div className={styles.image} />
        <Image
          className={styles.image}
          src={logoUrl}
          alt="logo"
          width={52}
          height={52}
          priority
        />
        <h3 className={styles.fromOrganization}>[ {organization_name} ]</h3>
      </div>
    </div>
  );
};
