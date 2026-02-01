import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";

import dbConnect from "@/lib/dbConnect";
import Listings from "@/app/model/listings";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } },
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (session.user.role !== "owner") {
    return Response.json(
      { error: "Only owners can list property" },
      { status: 403 },
    );
  }
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "owner") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid listing id" },
        { status: 400 },
      );
    }

    await dbConnect();

    const body = await req.json();

    const { _id, ownerId, views, createdAt, updatedAt, ...safeData } = body;

    const updatedListing = await Listings.findOneAndUpdate(
      {
        _id: id,
        ownerId: session.user.id,
      },
      safeData,
      { new: true },
    );

    if (!updatedListing) {
      return NextResponse.json(
        { error: "Listing not found or not owner" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedListing,
    });
  } catch (error) {
    console.error("UPDATE LISTING ERROR:", error);
    return NextResponse.json(
      { error: "Failed to update listing" },
      { status: 500 },
    );
  }
}
