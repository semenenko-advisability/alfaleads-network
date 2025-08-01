import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();

    console.log("Received payload:", JSON.stringify(payload, null, 2));

    const url = process.env.AFFISE_URL;
    const token = process.env.AFFISE_TOKEN;

    if (!url || !token) {
      console.error("Missing env variables");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }
    console.log("Outgoing payload to Alfaleads:", payload);

    const { data: responseData, status } = await axios.post(
      `${url}/api/alfaleads/affiliate/register`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return NextResponse.json(responseData, { status });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios error response:", error.response?.data);
      return NextResponse.json(
        { error: error.response?.data || "Internal Server Error" },
        { status: error.response?.status || 500 }
      );
    }

    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Unexpected Server Error" },
      { status: 500 }
    );
  }
}
