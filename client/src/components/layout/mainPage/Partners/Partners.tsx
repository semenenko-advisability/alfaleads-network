import { fetchPartners } from "@/lib/fetchPartners";
import { PartnersClient } from "./PartnersClient";
import { Suspense } from "react";
import styles from "@/styles/sections/mainPage/partners.module.scss";

export const Partners = async () => {
  try {
    const partners = await fetchPartners();

    if (!partners || partners.length === 0) {
      return (
        <div className={styles.partners}>You dont have partners to show</div>
      );
    }

    return (
      <Suspense fallback={<div className={styles.partnersLoading} />}>
        <PartnersClient initialPartners={partners} />
      </Suspense>
    );
  } catch (error) {
    console.error("Error fetching partners:", error);
    // null to prevent the entire page from crashing
    return null;
  }
};
