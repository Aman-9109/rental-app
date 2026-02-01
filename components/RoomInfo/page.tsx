import Navbar from "@/components/navbar";
import ListingDetails from "@/components/RoomInfo/PropertyDescription";
import PropertyDetailsCard from "@/components/RoomInfo/PropertyDetailsCard";
import PropertyImageSlider from "@/components/RoomInfo/PropertyImageSlider";
import LocationSection from "@/components/RoomInfo/PropertyLocation";
import { Button } from "@/components/ui/button";
import { Listing } from "../../app/types/listings";
import { OwnerInfo } from "../../app/types/ownerInfo";
import Link from "next/link";

export default function PropertyDetailsPage({
  listing,
  ownerInfo,
}: {
  listing: Listing;
  ownerInfo: OwnerInfo;
}) {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4  space-y-6">
        <Button
          asChild
          className="bg-transparent text-black hover:bg-transparent text-base cursor-pointer my-5"
        >
          <Link href={"/browseRooms"}>{"<-"} Back to Listings</Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <PropertyImageSlider images={listing.images} />

            <ListingDetails
              title={listing.title}
              location={listing.city}
              propertyType={listing.propertyType}
              tags={listing.preferredTenants}
              description={listing.description}
              amenities={listing.amenities}
              houseRules={listing.houseRules}
            />

            <LocationSection address={listing.address} />
          </div>

          <div className="lg:sticky lg:top-24 h-fit">
            <PropertyDetailsCard listing={listing} ownerInfo={ownerInfo} />
          </div>
        </div>
      </div>
    </div>
  );
}
