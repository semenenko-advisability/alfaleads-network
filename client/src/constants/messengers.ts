export const getMessengers = (t: (key: string) => string) => [
  { value: "telegram", label: t("messenger_telegram") },
  { value: "whatsapp", label: t("messenger_whatsapp") },
  { value: "viber", label: t("messenger_viber") },
];

// Fallback for components that don't use translations yet
export const MESSENGERS = [
  { value: "telegram", label: "Telegram" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "viber", label: "Viber" },
];
