export const getBoolean = (t: (key: string) => string) => [
  { label: t("boolean_yes"), value: "Yes" },
  { label: t("boolean_no"), value: "No" },
];

// Fallback for components that don't use translations yet
export const BOOLEAN = [
  { label: "Yes", value: "Yes" },
  { label: "No", value: "No" },
];
