export const getVerticals = (t: (key: string) => string) => [
  { value: "betting", label: t("vertical_betting") },
  { value: "gambling", label: t("vertical_gambling") },
];

// Fallback for components that don't use translations yet
export const VERTICALS = [
  { value: "betting", label: "Betting" },
  { value: "gambling", label: "Gambling" },
];
