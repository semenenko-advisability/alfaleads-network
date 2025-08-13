export const formatDate = (date: string) => {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  const englishDate = new Date(date).toLocaleDateString("en-US", options);

  const russianDate = new Date(date)
    .toLocaleDateString("ru-RU", options)
    .replace(/\s*г\.?\s*$/, "");

  return {
    en: englishDate,
    ru: russianDate,
  };
};
