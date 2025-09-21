import axios from "axios";
import { AffiliateApplicationFormSchema } from "@/features/forms/AffiliateApplicationForm/schema";
import { getInitialAttributionFromCookies } from "@/lib/utm";

export const postAffiliateApplicationFormData = async (
  data: AffiliateApplicationFormSchema,
  locale: string
) => {
  const formData = new FormData();

  // Add regular fields
  formData.append("lang", locale);
  formData.append("first_name", data.first_name);
  formData.append("last_name", data.last_name);
  formData.append("email", data.email);
  formData.append("password", data.password);
  formData.append("about", data.experience || "");
  formData.append("networks", data.CPA || "");
  formData.append("traffic_sources", data.trafficSources || "");
  formData.append("messengers", data.messengers || "");
  formData.append("username", data.username || "");
  formData.append("ref", data.refferedByPartner === "Yes" ? "true" : "false");
  formData.append("categories", JSON.stringify(data.verticals || []));
  formData.append("target_countries", JSON.stringify(data.targetRegions || []));
  formData.append("newsletter", data.subscribeToNewsletter ? "true" : "false");
  formData.append("discovery_info", data.howDidYouHearAboutUs || "");

  // Attach attribution
  const attribution = getInitialAttributionFromCookies();
  if (attribution.utm_source)
    formData.append("utm_source", attribution.utm_source);
  if (attribution.utm_medium)
    formData.append("utm_medium", attribution.utm_medium);
  if (attribution.utm_campaign)
    formData.append("utm_campaign", attribution.utm_campaign);
  if (attribution.utm_term) formData.append("utm_term", attribution.utm_term);
  if (attribution.utm_content)
    formData.append("utm_content", attribution.utm_content);
  if (attribution.initial_referrer)
    formData.append("initial_referrer", attribution.initial_referrer);
  if (attribution.initial_landing_page)
    formData.append("initial_landing_page", attribution.initial_landing_page);

  // Add documents
  if (data.documents && data.documents.length > 0) {
    console.log("Adding documents to FormData:", data.documents.length);
    data.documents.forEach((file, index) => {
      console.log(`Document ${index}:`, {
        name: file.name,
        size: file.size,
        type: file.type,
      });
      formData.append("documents", file);
    });
  } else {
    console.log("No documents to add");
  }

  console.log("FormData contents:");
  for (const [key, value] of formData.entries()) {
    if (key === "documents") {
      console.log(
        `${key}:`,
        value instanceof File ? `File: ${value.name}` : value
      );
    } else {
      console.log(`${key}:`, value);
    }
  }

  try {
    const response = await axios.post("/api/form/affiliates", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    console.log("Server response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error posting affiliate application form data:", error);
    throw error;
  }
};
