import Image from "next/image";
import { Eye, Pencil, Trash } from "lucide-react";
import { Badge } from "@/components/ui/badge";
 import { Listing } from "@/app/types/listings";
import { useRouter } from "next/navigation";
import { deleteListingAction } from "@/app/actions/deletelistings";

export default function ListingRow({ listing }: { listing: Listing }) {

  const router = useRouter()
  async function handleDelete() {
    const confirmed = confirm(
      "Are you sure you want to delete this listing?"
    );

    if (!confirmed) return;

    try {
      await deleteListingAction(listing._id);
      alert("Listing deleted successfully");
    } catch (error: any) {
      alert(error.message || "Failed to delete listing");
    }

  }



  return (
    <tr className="border-b last:border-none">
      {/* Property */}
      <td className="py-4">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded overflow-hidden">
            <Image
              src={listing.images[0]}
              alt={listing.title}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className=" line-clamp-1 font-normal text-black text-base">{listing.title}</p>
            <p className="text-sm text-muted-foreground">
              {listing.description}
            </p>
          </div>
        </div>
      </td>

      {/* Location */}
      <td>{listing.city}</td>

      {/* Rent */}
      <td>₹{listing.rent}</td>

      {/* Type */}
      <td>
        <Badge variant="outline" className="capitalize">
          {listing.propertyType}
        </Badge>
      </td>

      {/* Status */}
      <td>
        <Badge className="bg-green-600 hover:bg-green-600">
          Available
        </Badge>
      </td>

      {/* Actions */}
      <td className="text-right">
        <div className="flex justify-end gap-3">
         
          <Pencil onClick={() => router.push(`/owner/list-property/${listing._id}/edit`)} size={16} className="cursor-pointer" />
          <Trash onClick={handleDelete} size={16} className="cursor-pointer text-red-600" />
        </div>
      </td>
    </tr>
  );
}
