import styles from "@/styles/ui/futureEventCard.module.scss";
import { FutureEventTypes } from "@/types/FutureEventTypes";
import { useLocale } from "next-intl";

export const FutureEventCard = ({
  name,
  event_start,
  event_end,
  bg_image,
}: FutureEventTypes) => {
  const locale = useLocale();
  const formatTitle = (title: string) => {
    const words = title.trim().split(/\s+/).filter(Boolean);

    if (words.length === 1) {
      return { first: words[0], second: "", isTwoWords: false };
    }

    const first = words.slice(0, words.length - 1).join(" ");
    const second = words[words.length - 1].trim();

    return { first, second, isTwoWords: words.length === 2 };
  };

  const { first, second, isTwoWords } = formatTitle(name);

  const formatEventDateRange = (
    event_start: string,
    event_end: string,
    locale: string
  ) => {
    const start = new Date(event_start);
    const end = new Date(event_end);

    if (locale === "ru") {
      const getMonthGenitive = (date: Date) => {
        return date
          .toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "long",
          })
          .split(" ")[1];
      };

      const startDay = start.getDate();
      const endDay = end.getDate();
      const startMonth = getMonthGenitive(start);
      const endMonth = getMonthGenitive(end);
      const startYear = start.getFullYear();
      const endYear = end.getFullYear();

      const sameMonth = start.getMonth() === end.getMonth();
      const sameYear = startYear === endYear;

      if (sameMonth && sameYear) {
        return `${startDay}–${endDay} ${startMonth} ${startYear}`;
      }

      if (!sameMonth && sameYear) {
        return `${startDay} ${startMonth} – ${endDay} ${endMonth} ${startYear} г.`;
      }

      return `${startDay} ${startMonth} ${startYear} – ${endDay} ${endMonth} ${endYear}`;
    }

    const sameMonth = start.getMonth() === end.getMonth();
    const sameYear = start.getFullYear() === end.getFullYear();

    //if same month and same year
    if (sameMonth && sameYear) {
      const month = start.toLocaleString("en-US", { month: "long" });
      const startDay = start.getDate();
      const endDay = end.getDate();
      const year = start.getFullYear();

      return `${month} ${startDay}–${endDay}, ${year}`;
    }

    //if different year
    if (!sameMonth && sameYear) {
      const startStrFormatted = start.toLocaleString("en-US", {
        month: "long",
        day: "numeric",
      });
      const endStrFormatted = end.toLocaleString("en-US", {
        month: "long",
        day: "numeric",
      });
      const year = start.getFullYear();

      return `${startStrFormatted} – ${endStrFormatted}, ${year}`;
    }

    //if different month or year
    const startStrFull = start.toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    const endStrFull = end.toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    return `${startStrFull} – ${endStrFull}`;
  };

  return (
    <div
      className={`${styles.futureEventCard} ${
        !bg_image ? styles.noBgImage : ""
      }`}
      style={{
        backgroundImage: bg_image ? `url(${bg_image})` : "none",
      }}
    >
      <h2 className={styles.eventName}>
        {first}
        {second &&
          (isTwoWords ? (
            <span style={{ display: "block" }}>{second}</span>
          ) : (
            <span> {second}</span>
          ))}
      </h2>
      <p
        className={styles.eventDate}
        style={{ color: bg_image ? "#fff" : "#9d9d9d" }}
      >
        {formatEventDateRange(event_start, event_end, locale)}
      </p>
    </div>
  );
};
