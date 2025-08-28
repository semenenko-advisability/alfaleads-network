export const formatDate = (date: string) => {
  // Проверяем, что дата передана и не пустая
  if (!date) {
    console.warn("formatDate: No date provided");
    return {
      en: "Invalid date",
      ru: "Неверная дата",
    };
  }

  const dateObj = new Date(date);

  // Проверяем, что дата валидна
  if (isNaN(dateObj.getTime())) {
    console.warn("formatDate: Invalid date provided:", date);
    return {
      en: "Invalid date",
      ru: "Неверная дата",
    };
  }

  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  try {
    const englishDate = dateObj.toLocaleDateString("en-US", options);
    const russianDate = dateObj
      .toLocaleDateString("ru-RU", options)
      .replace(/\s*г\.?\s*$/, "");

    return {
      en: englishDate,
      ru: russianDate,
    };
  } catch (error) {
    console.error("formatDate: Error formatting date:", error);
    return {
      en: "Invalid date",
      ru: "Неверная дата",
    };
  }
};
