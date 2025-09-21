/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import axios from "axios";
import FormData from "form-data";

const affiseUrl = process.env.AFFISE_URL;
const affiseToken = process.env.AFFISE_TOKEN;
const xAlfaSecret = process.env.AFFISE_X_ALFA_SECRET;
const originUrl = process.env.ORIGIN_URL;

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

    // Log detailed error information for document uploads
    if (axios.isAxiosError(error)) {
      console.error("Document upload error details:", {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message,
        config: {
          url: error.config?.url,
          method: error.config?.method,
        },
      });
    }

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
          Origin: `${originUrl}`,
        },
        timeout: 30000,
      }
    );
  } catch (err) {
    if (axios.isAxiosError(err)) {
      console.error("Affise API error details:", {
        status: err.response?.status,
        statusText: err.response?.statusText,
        data: err.response?.data,
        headers: err.response?.headers,
        config: {
          url: err.config?.url,
          method: err.config?.method,
          headers: err.config?.headers,
        },
      });

      if (err.response?.status === 429) {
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
              Origin: `${originUrl}`,
            },
            timeout: 30000,
          }
        );
      }
    }
    throw err;
  }
}

export async function POST(request: Request) {
  try {
    console.log("Environment variables check:", {
      affiseUrl: !!affiseUrl,
      affiseToken: !!affiseToken,
      xAlfaSecret: !!xAlfaSecret,
      originUrl: !!originUrl,
      affiseUrlLength: affiseUrl?.length || 0,
      affiseTokenLength: affiseToken?.length || 0,
      xAlfaSecretLength: xAlfaSecret?.length || 0,
      originUrlValue: originUrl,
    });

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

    // Parse UTM and attribution fields
    const utm_source = formData.get("utm_source") as string;
    const utm_medium = formData.get("utm_medium") as string;
    const utm_campaign = formData.get("utm_campaign") as string;
    const utm_term = formData.get("utm_term") as string;
    const utm_content = formData.get("utm_content") as string;
    const initial_referrer = formData.get("initial_referrer") as string;
    const initial_landing_page = formData.get("initial_landing_page") as string;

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
      // UTM and attribution data
      utm_source,
      utm_medium,
      utm_campaign,
      utm_term,
      utm_content,
      initial_referrer,
      initial_landing_page,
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

    // Handle Axios errors specifically
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const statusText = error.response?.statusText;
      const errorData = error.response?.data;

      console.error("Detailed error info:", {
        status,
        statusText,
        errorData,
        message: error.message,
        code: error.code,
      });

      // Return appropriate error based on the underlying issue
      if (status === 403) {
        return NextResponse.json(
          {
            error:
              "Authentication failed with Affise API. Please check credentials.",
            details: errorData || error.message,
          },
          { status: 403 }
        );
      } else if (status === 400) {
        return NextResponse.json(
          {
            error: "Invalid request data sent to Affise API.",
            details: errorData || error.message,
          },
          { status: 400 }
        );
      } else if (status && status >= 500) {
        const specificError =
          (errorData && typeof errorData === "object" && "error" in errorData
            ? (errorData as any).error
            : undefined) || undefined;

        // Convert known business error to 409 to prevent Cloudflare from masking body
        const statusCode =
          specificError === "This email is already registered" ? 409 : 502;

        return NextResponse.json(
          {
            error:
              specificError ||
              "Affise API server error. Please try again later.",
            details: errorData || error.message,
          },
          { status: statusCode }
        );
      } else {
        return NextResponse.json(
          {
            error: `Affise API error: ${status || "Unknown"} ${
              statusText || ""
            }`,
            details: errorData || error.message,
          },
          { status: status || 500 }
        );
      }
    }

    // Handle other types of errors
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
