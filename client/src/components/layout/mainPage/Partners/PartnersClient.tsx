/* eslint-disable @next/next/no-img-element */
"use client";
import Marquee from "react-fast-marquee";
import { fetchPartners } from "@/lib/fetchPartners";
import styles from "@/styles/sections/mainPage/partners.module.scss";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { PartnerTypes } from "@/types/PartnerTypes";

interface PartnersClientProps {
  initialPartners: PartnerTypes[];
}

export const PartnersClient = ({ initialPartners }: PartnersClientProps) => {
  const t = useTranslations();

  const {
    data: partners,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["partners"],
    queryFn: () => fetchPartners(),
    initialData: initialPartners,
    staleTime: 30 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });

  if (isLoading) {
    return <div className={styles.partnersLoading} />;
  }

  if (error) {
    console.error("Error loading partners:", error);
    return null;
  }

  if (!partners || partners.length === 0) {
    return null;
  }

  const getPartnerClassName = (partnerName: string) => {
    const cleanName = partnerName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .replace(/\s+/g, "");

    const customClass = styles[`partner${cleanName}`];
    const finalClassName = `${styles.partnerLogo} ${customClass || ""}`;

    return finalClassName;
  };

  const firstHalf = partners.slice(0, Math.ceil(partners.length / 2));
  const secondHalf = partners.slice(Math.ceil(partners.length / 2));

  const repeat = 3;
  const firstHalfLogos = Array.from({ length: repeat }, () => firstHalf).flat();
  const secondHalfLogos = Array.from(
    { length: repeat },
    () => secondHalf
  ).flat();

  return (
    <section className={styles.partners}>
      <h2 className="visually-hidden">{t("partners_title")}</h2>
      <Marquee
        speed={40}
        gradient={false}
        pauseOnHover={false}
        className={styles.marquee}
      >
        {firstHalfLogos.map((partner, idx) => (
          <div
            className={getPartnerClassName(partner.name)}
            key={partner.id + "-" + idx}
          >
            <img src={partner.logoUrl ?? ""} alt={partner.name} />
          </div>
        ))}
      </Marquee>

      <Marquee
        speed={40}
        gradient={false}
        pauseOnHover={false}
        className={styles.marquee}
      >
        {secondHalfLogos.map((partner, idx) => (
          <div
            className={getPartnerClassName(partner.name)}
            key={partner.id + "-" + idx}
          >
            <img src={partner.logoUrl ?? ""} alt={partner.name} />
          </div>
        ))}
      </Marquee>
    </section>
  );
};
