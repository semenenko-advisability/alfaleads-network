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
  const messengers = [];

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
    lang: locale,
    first_name: data.first_name,
    last_name: data.last_name,
    email: data.email,
    password: data.password,
    about: data.experience || "",
    networks: data.CPA || "",
    traffic_sources: data.trafficSources || "",
    messengers: messengers.length > 0 ? messengers : undefined,
    ref,
    stats: statsUrls,
    categories: Array.isArray(data.verticals) ? data.verticals : [],
    target_countries: Array.isArray(data.targetRegions)
      ? data.targetRegions
      : [],
    newsletter: data.subscribeToNewsletter ?? false,
    discovery_info: data.howDidYouHearAboutUs || "",
  };

  const affiseUrl = process.env.NEXT_PUBLIC_AFFISE_URL;
  const affiseToken = process.env.NEXT_PUBLIC_AFFISE_TOKEN;
  const xAlfaSecret = process.env.NEXT_PUBLIC_AFFISE_X_ALFA_SECRET;

  if (!affiseUrl || !affiseToken) {
    throw new Error("Missing AFFISE environment variables");
  }

  try {
    const response = await axios.post(
      `${affiseUrl}/api/alfaleads/affiliate/register`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${affiseToken}`,
          "x-alfa-secret": `${xAlfaSecret}`,
        },
      }
    );

    return response;
  } catch (error) {
    console.error("Error posting data:", error);
    throw new Error("Failed to send form.");
  }
};
