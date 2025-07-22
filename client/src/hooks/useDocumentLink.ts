import { useLocale } from "next-intl";

export const useDocumentLink = () => {
  const locale = useLocale();
  const isEn = locale === "en";

  const getDocumentLink = (documentType: "terms" | "privacy" | "cookies") => {
    const baseUrl = "/documents";
    const language = isEn ? "en" : "ru";

    const documentMapping = {
      terms: `${language}-TERMS-AND-CONDITIONS-ALFALEADS-NETWORK-AFFILIATE-PROGRAM.pdf`,
      privacy: `${language}-Privacy-Policy-Alfaleads-Network.pdf`,
      cookies: isEn
        ? `${language}-COOKIE-POLICY-ALFALEADS-NETWORK.docx.pdf`
        : `${language}-COOKIE-POLICY-ALFALEADS-NETWORK.pdf`,
    };

    return `${baseUrl}/${language}/${documentMapping[documentType]}`;
  };

  return { getDocumentLink };
};
