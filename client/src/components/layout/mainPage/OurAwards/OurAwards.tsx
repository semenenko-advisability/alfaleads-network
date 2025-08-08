import { fetchAwards } from "@/lib/fetchAwards";
import styles from "@/styles/sections/mainPage/ourAwards.module.scss";
import { Suspense } from "react";
import { OurAwardsClient } from "./OurAwardsClient";

export const OurAwards = async () => {
  try {
    const awards = await fetchAwards();

    if (!awards || awards.length === 0) {
      return (
        <div className={styles.ourAwards}>You dont have awards to show</div>
      );
    }

    return (
      <Suspense
        fallback={
          <div className={styles.ourAwardsLoading}>
            <div className={styles.ourAwardsLoading_item} />
          </div>
        }
      >
        <OurAwardsClient initialAwards={awards} />
      </Suspense>
    );
  } catch (error) {
    console.error("Error fetching awards:", error);
    // null to prevent the entire page from crashing
    return null;
  }
};
