import { fetchMediaPartners } from "@/lib/fetchMediaPartners";
import { MediaPartnersClient } from "./MediaPartnersClient";
import { Suspense } from "react";
import styles from "@/styles/sections/mainPage/mediaPartners.module.scss";

export const MediaPartners = async () => {
  try {
    const mediaPartners = await fetchMediaPartners();

    if (!mediaPartners || mediaPartners.length === 0) {
      return <div>You dont have media partners to show</div>;
    }

    return (
      <Suspense fallback={<div className={styles.mediaPartnersLoading} />}>
        <MediaPartnersClient initialMediaPartners={mediaPartners} />
      </Suspense>
    );
  } catch (error) {
    console.error("Error fetching media partners:", error);
    // null to prevent the entire page from crashing
    return null;
  }
};
