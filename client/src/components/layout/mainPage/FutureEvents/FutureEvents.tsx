import { fetchFutureEvents } from "@/lib/fetchFutureEvents";
import { Suspense } from "react";
import { getLocale } from "next-intl/server";
import { FutureEventsClient } from "./FutureEventsClient";
import styles from "@/styles/sections/mainPage/futureEvents.module.scss";

export const FutureEvents = async () => {
  try {
    const locale = await getLocale();
    const futureEvents = await fetchFutureEvents(locale);

    if (!futureEvents || futureEvents.length === 0) {
      return <div>You dont have future events to show</div>;
    }

    return (
      <Suspense
        fallback={
          <div className={styles.futureEventsLoading}>
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className={styles.futureEventsLoading_item} />
            ))}
          </div>
        }
      >
        <FutureEventsClient initialFutureEvents={futureEvents} />
      </Suspense>
    );
  } catch (error) {
    console.error("Error fetching future events:", error);
    // null to prevent the entire page from crashing
    return null;
  }
};
