export const useDateFormat = (date: string) => {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return {
    en: new Date(date).toLocaleDateString("en-US", options),
    ru: new Date(date).toLocaleDateString("ru-RU", options),
  };
};
