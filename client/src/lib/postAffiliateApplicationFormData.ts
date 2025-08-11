import axios from "axios";
import { AffiliateApplicationFormSchema } from "@/features/forms/AffiliateApplicationForm/schema";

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
  formData.append("experience", data.experience || "");
  formData.append("networks", data.CPA || "");
  formData.append("trafficSources", data.trafficSources || "");
  formData.append("messengers", data.messengers || "");
  formData.append("username", data.username || "");
  formData.append("ref", data.refferedByPartner === "Yes" ? "true" : "false");
  formData.append("categories", JSON.stringify(data.verticals || []));
  formData.append("target_countries", JSON.stringify(data.targetRegions || []));
  formData.append("newsletter", data.subscribeToNewsletter ? "true" : "false");
  formData.append("discovery_info", data.howDidYouHearAboutUs || "");

  // Add documents
  if (data.documents && data.documents.length > 0) {
    data.documents.forEach((file) => {
      formData.append("documents", file);
    });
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

