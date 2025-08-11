/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import axios from "axios";
import FormData from "form-data";

const affiseUrl = process.env.AFFISE_URL;
const affiseToken = process.env.AFFISE_TOKEN;
const xAlfaSecret = process.env.AFFISE_X_ALFA_SECRET;

async function uploadDocument(doc: File): Promise<string> {
  try {
    const formData = new FormData();
    formData.append("type", "image");

    // Convert File to Buffer for Node.js FormData
    const arrayBuffer = await doc.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    formData.append("file", buffer, doc.name);

    console.log("Uploading document:", doc.name, "size:", doc.size);

    const res = await axios.post(
      "https://staff.alfaleads.tech/upload/file/heap/",
      formData,
      {
        headers: {
          ...formData.getHeaders(),
          Authorization: `Bearer ${affiseToken}`,
        },
        timeout: 30000,
      }
    );

    console.log("Upload response:", res.data);

    const path = res.data?.url as string | undefined;
    if (!path) {
      console.error("No URL in upload response:", res.data);
      throw new Error("No URL received from upload server");
    }

    const fullUrl = path.replace(
      "%host%",
      "https://staff.alfaleads.tech/storage"
    );
    console.log("Generated full URL:", fullUrl);
    return fullUrl;
  } catch (error) {
    console.error("Error in uploadDocument:", error);
    throw error;
  }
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
          Origin:
            "https://alfaleads-network-mirror-git-develop-alfaleads-network.vercel.app",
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
            Origin:
              "https://alfaleads-network-mirror-git-develop-alfaleads-network.vercel.app",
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
    const about = formData.get("about") as string;
    const networks = formData.get("networks") as string;
    const traffic_sources = formData.get("traffic_sources") as string;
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
    let stats: string[] = [];

    console.log("Received documents:", docs.length);
    docs.forEach((doc, index) => {
      console.log(`Document ${index}:`, {
        name: doc.name,
        size: doc.size,
        type: doc.type,
        lastModified: doc.lastModified,
      });
    });

    if (docs.length > 0) {
      console.log(`Processing ${docs.length} documents`);

      for (const doc of docs) {
        try {
          console.log(`Uploading document: ${doc.name}`);
          const uploadedUrl = await uploadDocument(doc);
          if (uploadedUrl && uploadedUrl !== "none") {
            stats.push(uploadedUrl);
            console.log(`Successfully uploaded: ${uploadedUrl}`);
          } else {
            console.warn(
              `Document upload returned invalid URL: ${uploadedUrl}`
            );
          }
        } catch (error) {
          console.error(`Error uploading document ${doc.name}:`, error);
          // Don't add "none" to stats, just log the error
        }
      }

      // If no documents were successfully uploaded, set stats to ["none"]
      if (stats.length === 0) {
        stats = ["none"];
        console.log(
          "No documents were successfully uploaded, setting stats to ['none']"
        );
      }
    } else {
      stats = ["none"];
      console.log("No documents provided, setting stats to ['none']");
    }

    console.log("Final stats array:", stats);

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
      about,
      networks,
      traffic_sources,
      messengers: messengersArr,
      ref,
      stats,
      categories,
      target_countries,
      newsletter,
      discovery_info,
    };

    console.log("[Affise payload]", JSON.stringify(payload, null, 2));
    console.log("[Stats array type]", typeof stats, "length:", stats.length);
    console.log("[Stats content]", stats);

    // Validate payload before sending
    if (!lang || !first_name || !last_name || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Send to Affise
    const affiseResponse = await sendToAffise(payload);
    return NextResponse.json(affiseResponse.data);
  } catch (error) {
    console.error("Error in affiliate POST:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
