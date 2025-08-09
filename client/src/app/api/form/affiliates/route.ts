import { NextResponse } from "next/server";
import axios from "axios";

const affiseUrl = process.env.AFFISE_URL;
const affiseToken = process.env.AFFISE_TOKEN;
const xAlfaSecret = process.env.AFFISE_X_ALFA_SECRET;

export async function POST(request: Request) {
  try {
    if (!affiseUrl || !affiseToken || !xAlfaSecret) {
      return NextResponse.json(
        { error: "AFFISE credentials are not set in environment variables" },
        { status: 500 }
      );
    }

    const rawBody = await request.json();

    // Support both { data, locale } and flat payload
    const data = rawBody?.data ?? rawBody;

    const locale = rawBody?.locale ?? data?.locale;
    const statsUrls = rawBody?.statsUrls ?? data?.statsUrls;

    const {
      messengers,
      username,
      refferedByPartner,
      first_name,
      last_name,
      email,
      password,
      experience,
      CPA,
      trafficSources,
      verticals,
      targetRegions,
      subscribeToNewsletter,
      howDidYouHearAboutUs,
    } = data ?? {};

    // messengers
    const messengersArr: Array<Record<string, string>> = [];
    if (messengers && username) {
      const formattedUsername =
        messengers === "telegram" && !String(username).startsWith("@")
          ? `@${username}`
          : String(username);
      messengersArr.push({ [messengers]: formattedUsername });
    }

    const hasValidStatsArray = Array.isArray(statsUrls) && statsUrls.length > 0;
    const isNoneOnly =
      hasValidStatsArray && statsUrls.length === 1 && statsUrls[0] === "none";

    const payload = {
      lang: typeof locale === "string" ? locale : undefined,
      first_name,
      last_name,
      email,
      password,
      about: experience || "",
      networks: CPA || "",
      traffic_sources: trafficSources || "",
      messengers: messengersArr.length > 0 ? messengersArr : undefined,
      ref: refferedByPartner === "Yes",
      stats: hasValidStatsArray && !isNoneOnly ? statsUrls : undefined,
      categories: Array.isArray(verticals) ? verticals : [],
      target_countries: Array.isArray(targetRegions) ? targetRegions : [],
      newsletter: subscribeToNewsletter ?? false,
      discovery_info: howDidYouHearAboutUs || "",
    };

    try {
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
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status ?? 500;
        const data = err.response?.data ?? err.message;
        return NextResponse.json(
          {
            error:
              typeof data === "string"
                ? `Failed to fetch affiliates: ${data}`
                : `Failed to fetch affiliates: ${JSON.stringify(data)}`,
          },
          { status }
        );
      }
      return NextResponse.json(
        { error: `Failed to fetch affiliates: ${String(err)}` },
        { status: 500 }
      );
    }
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
