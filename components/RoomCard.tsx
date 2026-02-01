"use client";

import Image from "next/image";
import { Heart, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { Listing } from "@/app/types/listings";
import { useRouter } from "next/navigation";

export default function RoomCard({ listing }: { listing: Listing }) {
  const router = useRouter();

  return (
    <Card
      onClick={() => router.push(`/room/${listing._id}`)}
      className="overflow-hidden relative group p-0 hover:shadow-lg"
    >
      <div className="relative aspect-video w-full overflow-hidden">
        <Image 
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {listing.furnished && (
          <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded">
            Furnished
          </span>
        )}

        {/* Wishlist */}
        <button className="absolute top-3 right-3 bg-white rounded-full p-2 shadow">
          <Heart size={16} className="text-gray-600" />
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-4 space-y-2">
        {/* Title */}
        <h3 className="text-lg font-semibold leading-snug line-clamp-1">
          {listing.title}
        </h3>

        {/* Location */}
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin size={14} />
          {listing.area}, {listing.city}
        </p>

        {/* Price */}
        <div>
          <span className="text-xl font-semibold">₹{listing.rent}</span>
          <span className="text-sm text-muted-foreground"> / month</span>
        </div>

        {/* Allowed For */}
        <div className="flex flex-wrap gap-2 pt-1">
          {listing.preferredTenants.map((item) => (
            <Badge key={item} variant="secondary">
              {item}
            </Badge>
          ))}
        </div>
      </div>

      {/* ROOM TYPE CHIP */}
      <span className="absolute bottom-3 right-3 bg-white border text-xs px-2 py-1 rounded capitalize">
        {listing.propertyType}
      </span>
    </Card>
  );
}
