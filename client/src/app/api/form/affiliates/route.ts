import { NextResponse } from "next/server";
import axios from "axios";

const affiseUrl = process.env.AFFISE_URL;
const affiseToken = process.env.AFFISE_TOKEN;
const xAlfaSecret = process.env.AFFISE_X_ALFA_SECRET;

export async function POST(request: Request) {
  try {
    // Check environment variables
    if (!affiseUrl || !affiseToken || !xAlfaSecret) {
      return NextResponse.json(
        { error: "AFFISE credentials are not set in environment variables" },
        { status: 500 }
      );
    }

    // Get request body
    const rawBody = await request.json();
    const data = rawBody?.data ?? rawBody;

    const {
      lang,
      first_name,
      last_name,
      email,
      password,
      experience,
      CPA,
      trafficSources,
      messengers,
      username,
      ref,
      stats,
      categories,
      target_countries,
      newsletter,
      discovery_info,
    } = data ?? {};

    // Process messengers
    const messengersArr: Array<Record<string, string>> = [];
    if (messengers && username) {
      const formattedUsername =
        messengers === "telegram" && !String(username).startsWith("@")
          ? `@${username}`
          : String(username);
      messengersArr.push({ [messengers]: formattedUsername });
    }

    // stats
    const normalizedStats: string[] =
      Array.isArray(stats) && stats.length > 0 ? stats : ["none"];

    // payload
    const payload = {
      lang,
      first_name,
      last_name,
      email,
      password,
      experience,
      CPA,
      trafficSources,
      messengers: messengersArr, // send as array of objects
      ref: Boolean(ref),
      stats: normalizedStats,
      categories: Array.isArray(categories) ? categories : [],
      target_countries: Array.isArray(target_countries)
        ? target_countries
        : [],
      newsletter: Boolean(newsletter),
      discovery_info: discovery_info || "",
    };

    console.log("[Affise payload]", payload);

    // Send to Affise
    const axiosResponse = await axios.post(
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

    return NextResponse.json(axiosResponse.data);
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const status = err.response?.status ?? 500;
      const data = err.response?.data ?? err.message;
      return NextResponse.json(
        {
          error:
            typeof data === "string"
              ? `Failed to register affiliate: ${data}`
              : `Failed to register affiliate: ${JSON.stringify(data)}`,
        },
        { status }
      );
    }
    return NextResponse.json(
      { error: `Failed to register affiliate: ${String(err)}` },
      { status: 500 }
    );
  }
}
