"use client";
import { Marquee } from "@/components/ui/Marquee";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { fetchPartners } from "@/lib/fetchPartners";
import styles from "@/styles/sections/mainPage/partners.module.scss";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { PartnerTypes } from "@/types/PartnerTypes";

interface PartnersClientProps {
  initialPartners: PartnerTypes[];
}

export const PartnersClient = ({ initialPartners }: PartnersClientProps) => {
  const t = useTranslations();
  const isMobile = useMediaQuery("(max-width: 576px)");

  const {
    data: partners,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["partners"],
    queryFn: fetchPartners,
    initialData: initialPartners,
    staleTime: 30 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });

  if (isLoading) {
    return <div className={styles.partnersLoading} />;
  }

  if (error) {
    return null;
  }

  if (!partners || partners.length === 0) {
    return (
      <div className={styles.partners}>You dont have partners to show</div>
    );
  }

  const firstHalf = partners.slice(0, Math.ceil(partners.length / 2));
  const secondHalf = partners.slice(Math.ceil(partners.length / 2));

  const repeat = 3;
  const firstHalfLogos = Array.from({ length: repeat }, () => firstHalf).flat();
  const secondHalfLogos = Array.from(
    { length: repeat },
    () => secondHalf
  ).flat();

  const duplicatedFirstHalf = [...firstHalfLogos, ...firstHalfLogos];
  const duplicatedSecondHalf = [...secondHalfLogos, ...secondHalfLogos];

  return (
    <section className={styles.partners}>
      <h2 className="visually-hidden">{t("partners_title")}</h2>
      <Marquee>
        {duplicatedFirstHalf.map((partner, idx) => (
          <div className={styles.partnerLogo} key={partner.id + "-" + idx}>
            <Image
              src={partner.logoUrl}
              alt={partner.name}
              width={isMobile ? 65 : 130}
              height={isMobile ? 65 : 130}
            />
          </div>
        ))}
      </Marquee>

      <Marquee style={{ marginTop: "25px" }}>
        {duplicatedSecondHalf.map((partner, idx) => (
          <div className={styles.partnerLogo} key={partner.id + "-" + idx}>
            <Image
              src={partner.logoUrl}
              alt={partner.name}
              width={isMobile ? 65 : 130}
              height={isMobile ? 65 : 130}
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
};
