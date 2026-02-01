import Listings from "@/app/model/listings";
import dbConnect from "@/lib/dbConnect";
import { errorResponse, successResponse } from "@/lib/utils";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import User from "@/app/model/User";

export interface ParamsInterface {
  params: {
    id: string;
  };
}
export async function GET(req: Request, { params }: ParamsInterface) {
  try {
    await dbConnect();

    const { id } = await params;

    console.log("RAW ID FROM PARAMS:", id);
    console.log("ID LENGTH:", id?.length);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return errorResponse("Invalid owner id", 400);
    }

   
    const ownerDetails = await User.findById(id).select("-password").lean();
    if (!ownerDetails) {
      return errorResponse("owner not found", 404);
    }

    return successResponse(ownerDetails, "owner fetched successfully");
  } catch (error) {
    console.error(error);
    return errorResponse("Internal server error", 500);
  }
}
