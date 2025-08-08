"use client";
import Marquee from "react-fast-marquee";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { fetchMediaPartners } from "@/lib/fetchMediaPartners";
import styles from "@/styles/sections/mainPage/mediaPartners.module.scss";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { MediaPartnerTypes } from "@/types/MediaPartnerTypes";

interface MediaPartnersClientProps {
  initialMediaPartners: MediaPartnerTypes[];
}

export const MediaPartnersClient = ({
  initialMediaPartners,
}: MediaPartnersClientProps) => {
  const t = useTranslations();
  const isMobile = useMediaQuery("(max-width: 576px)");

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

  const modifiedMediaPartners = Array.from(
    { length: 5 },
    () => mediaPartners
  ).flat();

  return (
    <section className={styles.mediaPartners}>
      <h2 className="visually-hidden">{t("media_partners_title")}</h2>
      <Marquee speed={40} gradient={false} pauseOnHover={false}>
        {modifiedMediaPartners.map((mediaPartner, index) => (
          <div
            key={mediaPartner.id + index}
            className={styles.mediaPartnerLogo}
          >
            <Image
              src={mediaPartner.iconUrl || ""}
              alt={mediaPartner.name}
              width={isMobile ? 120 : 170}
              height={isMobile ? 60 : 60}
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
};
