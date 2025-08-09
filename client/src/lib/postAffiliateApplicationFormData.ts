import { AffiliateApplicationFormSchema } from "@/features/forms/AffiliateApplicationForm/schema";
import axios from "axios";

export const postAffiliateApplicationFormData = async (
  data: AffiliateApplicationFormSchema,
  locale: string
) => {
  //stats
  let statsUrls: string[] = [];

  //stats converter to url
  if (data.documents && data.documents.length > 0) {
    for (const doc of data.documents) {
      const formData = new FormData();
      formData.append("type", "image");
      formData.append("file", doc);

      try {
        const docConvertResponse = await axios.post(
          "https://staff.alfaleads.tech/upload/file/heap/",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        console.log("docConvertResponse.data:", docConvertResponse.data);

        const path = docConvertResponse.data?.url as string | undefined;
        if (path) {
          statsUrls.push(
            path.replace("%host%", "https://staff.alfaleads.tech/storage")
          );
        }
      } catch (error) {
        console.error("Error uploading documents:", error);
        statsUrls = ["none"];
      }
    }
  } else {
    statsUrls = ["none"];
  }

  //messengers
  const messengers = [] as Array<Record<string, string>>;

  if (data.messengers && data.username) {
    const formattedUsername =
      data.messengers === "telegram" && !data.username.startsWith("@")
        ? `@${data.username}`
        : data.username;

    messengers.push({
      [data.messengers]: formattedUsername,
    });
  }

  //refferedByPartner
  const ref = data.refferedByPartner === "Yes" ? true : false;

  const payload = {
    // Keep the shape simple and flat; server route will map it
    locale,
    statsUrls,
    first_name: data.first_name,
    last_name: data.last_name,
    email: data.email,
    password: data.password,
    experience: data.experience || "",
    CPA: data.CPA || "",
    trafficSources: data.trafficSources || "",
    messengers: data.messengers,
    username: data.username,
    refferedByPartner: data.refferedByPartner,
    verticals: Array.isArray(data.verticals) ? data.verticals : [],
    targetRegions: Array.isArray(data.targetRegions) ? data.targetRegions : [],
    subscribeToNewsletter: data.subscribeToNewsletter ?? false,
    howDidYouHearAboutUs: data.howDidYouHearAboutUs || "",
    ref,
  };

  try {
    const response = await axios.post(`/api/form/affiliates`, payload, {
      headers: { "Content-Type": "application/json" },
    });
    console.log("response.data:", response.data);
    return response.data;
  } catch (error) {
    console.log("error:", error);
    console.error("Error posting affiliate application form data:", error);
    throw error;
  }
};
