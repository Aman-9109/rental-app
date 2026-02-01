// lib/listingActions.ts
import listings from "@/app/model/listings";
import dbConnect from "@/lib/dbConnect";

export async function deleteListingById(listingId: string, ownerId: string) {
  await dbConnect();

  const listing = await listings.findById(listingId);
  console.log(`ownerId::${listing.ownerId},listing.owner.id:${ownerId}`);

  if (!listing) {
    throw new Error("Listing not found");
  }

  if (String(listing.ownerId) !== String(ownerId)) {
    throw new Error("Not owner of this listing");
  }

  await listings.findByIdAndDelete(listingId);

  return true;
}
