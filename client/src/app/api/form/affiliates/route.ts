/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import axios from "axios";
import FormData from "form-data";

const affiseUrl = process.env.AFFISE_URL;
const affiseToken = process.env.AFFISE_TOKEN;
const xAlfaSecret = process.env.AFFISE_X_ALFA_SECRET;

async function uploadDocument(doc: File): Promise<string> {
  const formData = new FormData();
  formData.append("type", "image");
  formData.append("file", doc as any);

  const res = await axios.post(
    "https://staff.alfaleads.tech/upload/file/heap/",
    formData,
    {
      headers: {
        ...formData.getHeaders(),
      },
    }
  );

  const path = res.data?.url as string | undefined;
  if (!path) {
    return "none";
  }
  return path.replace("%host%", "https://staff.alfaleads.tech/storage");
}

async function sendToAffise(payload: any) {
  try {
    return await axios.post(
      `${affiseUrl}/api/alfaleads/affiliate/register`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${affiseToken}`,
          "x-alfa-secret": `${xAlfaSecret}`,
        },
        timeout: 30000,
      }
    );
  } catch (err) {
    if (axios.isAxiosError(err) && err.response?.status === 429) {
      console.warn("Rate limit hit, retrying in 2000ms...");
      await new Promise((res) => setTimeout(res, 2000));
      return axios.post(
        `${affiseUrl}/api/alfaleads/affiliate/register`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${affiseToken}`,
            "x-alfa-secret": `${xAlfaSecret}`,
          },
          timeout: 30000,
        }
      );
    }
    throw err;
  }
}

export async function POST(request: Request) {
  try {
    if (!affiseUrl || !affiseToken || !xAlfaSecret) {
      return NextResponse.json(
        { error: "AFFISE credentials are not set in environment variables" },
        { status: 500 }
      );
    }

    const formData = await request.formData();

    // Parse regular fields
    const lang = formData.get("lang") as string;
    const first_name = formData.get("first_name") as string;
    const last_name = formData.get("last_name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const experience = formData.get("experience") as string;
    const networks = formData.get("networks") as string;
    const trafficSources = formData.get("trafficSources") as string;
    const messengers = formData.get("messengers") as string;
    const username = formData.get("username") as string;
    const ref = formData.get("ref") === "true";
    const categories = JSON.parse(
      (formData.get("categories") as string) || "[]"
    );
    const target_countries = JSON.parse(
      (formData.get("target_countries") as string) || "[]"
    );
    const newsletter = formData.get("newsletter") === "true";
    const discovery_info = formData.get("discovery_info") as string;

    // Upload documents
    const docs = formData.getAll("documents") as File[];
    let stats: string[] = ["none"];

    if (docs.length > 0) {
      stats = [];
      for (const doc of docs) {
        try {
          const uploadedUrl = await uploadDocument(doc);
          stats.push(uploadedUrl);
        } catch (error) {
          console.error("Error uploading document:", error);
          stats.push("none");
        }
      }
    }

    // Form messengers
    const messengersArr: Array<Record<string, string>> = [];
    if (messengers && username) {
      const formattedUsername =
        messengers === "telegram" && !username.startsWith("@")
          ? `@${username}`
          : username;
      messengersArr.push({ [messengers]: formattedUsername });
    }

    // Payload for Affise
    const payload = {
      lang,
      first_name,
      last_name,
      email,
      password,
      experience,
      networks,
      trafficSources,
      messengers: messengersArr,
      ref,
      stats,
      categories,
      target_countries,
      newsletter,
      discovery_info,
    };

    console.log("[Affise payload]", payload);

    // Send to Affise
    const affiseResponse = await sendToAffise(payload);
    return NextResponse.json(affiseResponse.data);
  } catch (error) {
    console.error("Error in affiliate POST:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
