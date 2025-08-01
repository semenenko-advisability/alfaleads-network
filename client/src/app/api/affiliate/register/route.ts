import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();

    const url = process.env.AFFISE_URL;
    const token = process.env.AFFISE_TOKEN;

    if (!url || !token) {
      console.error("Missing env variables");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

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
    console.error("Error forwarding affiliate registration:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
} 