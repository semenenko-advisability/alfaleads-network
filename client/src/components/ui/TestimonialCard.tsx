"use client";
import styles from "@/styles/ui/testimonialCard.module.scss";
import { TestimonialTypes } from "@/types/TestimonialTypes";
import Image from "next/image";
// import { useMediaQuery } from "@/hooks/useMediaQuery";
// import { useEffect, useState } from "react";

interface TestimonialCardProps extends TestimonialTypes {
  showingCard?: () => void;
  isMobile?: boolean;
}

export const TestimonialCard = ({
  id,
  text,
  organization_name,
  logoUrl,
  isMobile,
}: TestimonialCardProps) => {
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

  return (
    <div className={styles.testimonialCard} key={id}>
      <p
        className={`${styles.testimonialCardText} ${
          isMobile ? styles.mobile : ""
        }`}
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
