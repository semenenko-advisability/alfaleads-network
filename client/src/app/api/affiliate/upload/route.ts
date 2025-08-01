import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import FormData from "form-data";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const incomingForm = await req.formData();

    const file = incomingForm.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "File is missing" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadForm = new FormData();
    uploadForm.append("type", "image");
    uploadForm.append("file", buffer, file.name);

    const { data } = await axios.post(
      "https://staff.alfaleads.tech/upload/file/heap/",
      uploadForm,
      {
        headers: {
          ...uploadForm.getHeaders(),
        },
      }
    );

    const path = data?.url as string | undefined;
    if (!path) {
      return NextResponse.json(
        { error: "Upload succeeded but no URL was returned" },
        { status: 500 }
      );
    }

    const fullUrl = path.replace(
      "%host%",
      "https://staff.alfaleads.tech/storage"
    );

    return NextResponse.json({ url: fullUrl });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload statistics screenshot" },
      { status: 500 }
    );
  }
}
