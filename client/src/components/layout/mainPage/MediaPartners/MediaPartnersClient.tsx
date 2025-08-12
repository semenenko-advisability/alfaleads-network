"use client";
import Marquee from "react-fast-marquee";
import { fetchMediaPartners } from "@/lib/fetchMediaPartners";
import styles from "@/styles/sections/mainPage/mediaPartners.module.scss";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { MediaPartnerTypes } from "@/types/MediaPartnerTypes";

interface MediaPartnersClientProps {
  initialMediaPartners: MediaPartnerTypes[];
}

export const MediaPartnersClient = ({
  initialMediaPartners,
}: MediaPartnersClientProps) => {
  const t = useTranslations();

  const {
    data: mediaPartners,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["mediaPartners"],
    queryFn: () => fetchMediaPartners(),
    initialData: initialMediaPartners,
    staleTime: 15 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });

  if (isLoading) {
    return <div className={styles.mediaPartnersLoading} />;
  }

  if (error) {
    console.error("Error loading media partners:", error);
    return null;
  }

  if (!mediaPartners || mediaPartners.length === 0) {
    return null;
  }

  console.log(mediaPartners.map((mediaPartner) => mediaPartner.name));

  const getMediaPartnerClassName = (mediaPartnerName: string) => {
    const cleanName = mediaPartnerName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .replace(/\s+/g, "");

    const customClass = styles[`mediaPartner${cleanName}`];
    const finalClassName = `${styles.mediaPartnerLogo} ${customClass || ""}`;

    return finalClassName;
  };

  const modifiedMediaPartners = Array.from(
    { length: 5 },
    () => mediaPartners
  ).flat();

  return (
    <section className={styles.mediaPartners}>
      <h2 className="visually-hidden">{t("media_partners_title")}</h2>
      <Marquee
        speed={40}
        gradient={false}
        pauseOnHover={false}
        className={styles.marquee}
      >
        {modifiedMediaPartners.map((mediaPartner, index) => (
          <div
            key={mediaPartner.id + index}
            className={getMediaPartnerClassName(mediaPartner.name)}
          >
            <img src={mediaPartner.iconUrl ?? ""} alt={mediaPartner.name} />
          </div>
        ))}
      </Marquee>
    </section>
  );
};
