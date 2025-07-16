export const getSTEPS = (t: (key: string) => string) => [
  {
    title: t("registration_step1_title"),
    step: 1,
    text: t("registration_step1_text"),
    backgroundColor: "#FF3B8B",
  },
  {
    title: t("registration_step2_title"),
    step: 2,
    text: t("registration_step2_text"),
    backgroundColor: "#FF5097",
  },
  {
    title: t("registration_step3_title"),
    step: 3,
    text: t("registration_step3_text"),
    backgroundColor: "#FF6BA8",
  },
];
