import { DEFAULT_FILTERS } from "@/app/(main)/browseRooms/page";
import listings from "@/app/model/listings";
import dbConnect from "@/lib/dbConnect";
import { errorResponse, successResponse } from "@/lib/utils";

export async function GET(req: Request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 6;
    const skip = (page - 1) * limit;

    const propertyType = searchParams.get("roomType");
    const furnished = searchParams.get("furnished");
    const maxPrice = searchParams.get("maxPrice");
    const allowedFor = searchParams.get("allowedFor");
    

    const filter: any = {DEFAULT_FILTERS};
   

    const isAllRoomTypes = !propertyType || propertyType === "all";

  

    if (!isAllRoomTypes) {
      // Room type filter
      filter.propertyType = propertyType;

      // Furnished filter
      if (furnished !== null) {
        filter.furnished = furnished === "true";
      }

      // Price filter
      if (maxPrice) {
        filter.rent = { $lte: Number(maxPrice) };
      }

      // Allowed for filter
      if (allowedFor) {
        filter.preferredTenants = { $in: [allowedFor] };
      }
    }


    const totalItems = await listings.countDocuments(filter);

    const listing = await listings
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(totalItems / limit);
    console.log("the applied filters are",filter)

    return successResponse(
      listing,
      "Listings fetched successfully",
      200,
      {
        page,
        limit,
        totalItems,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      }
    );
  } catch (error) {
    console.error("GET ALL LISTINGS ERROR:", error);
    return errorResponse("Internal server error", 500);
  }
}
