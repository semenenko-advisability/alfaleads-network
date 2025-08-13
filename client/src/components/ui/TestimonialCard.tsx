"use client";
import styles from "@/styles/ui/testimonialCard.module.scss";
import { TestimonialTypes } from "@/types/TestimonialTypes";
import Image from "next/image";
// import { useMediaQuery } from "@/hooks/useMediaQuery";
// import { useEffect, useState } from "react";

interface TestimonialCardProps extends TestimonialTypes {
  showingCard?: () => void;
}

export const TestimonialCard = ({
  id,
  text,
  organization_name,
  logoUrl,
}: TestimonialCardProps) => {
  // const [isClient, setIsClient] = useState(false);
  // useEffect(() => setIsClient(true), []);

  // const isMobile = useMediaQuery("(max-width: 768px)");

  const modifyText = (text: string) => {
    const splited = text.split(" ");
    const firtWord = splited[0];
    const otherPart = splited.slice(1).join(" ");
    return {
      firtWord,
      otherPart,
    };
  };

  const { firtWord, otherPart } = modifyText(text);

  // if (!isClient) return null;

  return (
    <div className={styles.testimonialCard} key={id}>
      <p
        className={styles.testimonialCardText}
        // style={{ fontSize: isMobile ? "16px" : "20px" }}
      >
        <span style={{ marginLeft: "55px" }}>{firtWord} </span>
        {otherPart}
      </p>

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
