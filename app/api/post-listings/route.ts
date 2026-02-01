export const runtime = "nodejs";

import Listings from "@/app/model/listings";
import dbConnect from "@/lib/dbConnect";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { listingSchema } from "@/app/validators/listing.schema";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    console.log("SESSION 👉", session);

    if (!session || !session.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (session.user.role !== "owner") {
      return NextResponse.json(
        { success: false, error: "Only owners can list property" },
        { status: 403 }
      );
    }

    await dbConnect();
    console.log("DB connected");

    const body = await req.json();

    const dataWithOwner = {
      ...body,
      ownerId: session.user.id,
    };


    const validatedData = listingSchema.parse(dataWithOwner);

    const listing = await Listings.create(validatedData);

    return NextResponse.json(
      { success: true, data: listing },
      { status: 201 }
    );
  } catch (err) {

    if (err instanceof ZodError) {
      return NextResponse.json(
        { success: false, errors: err.flatten().fieldErrors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Failed to create listing" },
      { status: 500 }
    );
  }
}
