export const runtime = "nodejs";

import cloudinary from "@/lib/cloudinary";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
   if (!session) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }
  
    if (session.user.role !== "owner") {
      return Response.json(
        { error: "Only owners can list property" },
        { status: 403 }
      );
    }
  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];

    if (!files.length) {
      return NextResponse.json(
        { error: "No files provided" },
        { status: 400 }
      );
    }

    const urls: string[] = [];

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const result = await cloudinary.uploader.upload(
        `data:${file.type};base64,${buffer.toString("base64")}`,
        { folder: "rental_listings" }
      );

      urls.push(result.secure_url);
    }

    return NextResponse.json({ urls }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Image upload failed" },
      { status: 500 }
    );
  }
}
