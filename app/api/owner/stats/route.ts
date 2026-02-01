export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import dbConnect from "@/lib/dbConnect";
import Listings from "@/app/model/listings";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function GET() {
  try {
    
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.id) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 },
      );
    }

    
    if (session.user.role !== "owner") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    await dbConnect();

    
    const listings = await Listings.find(
      { ownerId: session.user.id },
      { views: 1, status: 1 },
    );

    
    const totalListings = listings.length;

    const activeListings = listings.filter(
      (listing) => listing.status === "available",
    ).length;

    const totalViews = listings.reduce(
      (sum, listing) => sum + (listing.views ?? 0),
      0,
    );


    return NextResponse.json({
      success: true,
      data: {
        totalListings,
        activeListings,
        totalViews,
      },
    });
  } catch (error) {
    console.error("STATS API ERROR:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch stats" },
      { status: 500 },
    );
  }
}
