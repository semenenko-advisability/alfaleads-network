import { Marquee } from "@/components/ui/Marquee";
import { fetchMediaPartners } from "@/lib/fetchMediaPartners";
import styles from "@/styles/sections/mainPage/mediaPartners.module.scss";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";

export const MediaPartners = () => {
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
      <Marquee>
        {modifiedMediaPartners.map((mediaPartner, index) => (
          <div key={mediaPartner.id + index}>
            <Image
              src={mediaPartner.iconUrl}
              alt={mediaPartner.name}
              width={100}
              height={100}
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
};
