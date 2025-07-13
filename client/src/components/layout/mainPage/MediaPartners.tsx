import { Marquee } from "@/components/ui/Marquee";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { fetchMediaPartners } from "@/lib/fetchMediaPartners";
import styles from "@/styles/sections/mainPage/mediaPartners.module.scss";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useTranslations } from "next-intl";

export const MediaPartners = () => {
  const t = useTranslations();
  const isMobile = useMediaQuery("(max-width: 576px)");

  const {
    data: mediaPartners,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["mediaPartners"],
    queryFn: fetchMediaPartners,
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!mediaPartners || mediaPartners.length === 0) {
    return <div>You dont have media partners to show</div>;
  }

  const modifiedMediaPartners = Array.from(
    { length: 3 },
    () => mediaPartners
  ).flat();

  return (
    <section className={styles.mediaPartners}>
      <h2 className="visually-hidden">{t("media_partners_title")}</h2>
      <Marquee>
        {modifiedMediaPartners.map((mediaPartner, index) => (
          <div key={mediaPartner.id + index}>
            <Image
              src={mediaPartner.iconUrl}
              alt={mediaPartner.name}
              width={isMobile ? 65 : 100}
              height={isMobile ? 65 : 100}
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
};
