import Listings from "@/app/model/listings";
import dbConnect from "@/lib/dbConnect";
import { errorResponse, successResponse } from "@/lib/utils";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export interface ParamsInterface {
  params: {
    id: string;
  };
}
export async function GET(req: Request, { params }: ParamsInterface) {
  try {
    await dbConnect();

    const { id } =  await params;

    console.log("RAW ID FROM PARAMS:", id);
    console.log("ID LENGTH:", id?.length);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse("Invalid listing id", 400);
    }

    
    const listing = await Listings.findById(id);
    if (!listing) {
      return errorResponse("Listing not found", 404);
    }

    
    const session = await getServerSession(authOptions);

    
    const isOwner =
      session?.user?.id && listing.ownerId.toString() === session.user.id;

    if (!isOwner) {
      await Listings.findByIdAndUpdate(id, {
        $inc: { views: 1 },
      });
    }

    return successResponse(listing, "Listing fetched successfully");
  } catch (error) {
    console.error(error);
    return errorResponse("Internal server error", 500);
  }
}
