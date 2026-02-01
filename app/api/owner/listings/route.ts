import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import listings from "@/app/model/listings";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.id) {
    return NextResponse.json({ error: "Not Authenticated" }, { status: 401 });
  }
  if (session?.user.role !== "owner") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await dbConnect();

  const Listings = await listings
    .find({
      ownerId: session.user.id,
    })
    .sort({ createdAt: -1 });

  return NextResponse.json({ success: true, data: Listings });
}
