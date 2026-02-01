"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Listing } from "@/app/types/listings";

import { ApiResponse } from "@/app/types/api";
import { getListingById } from "@/lib/getlistingbyid";
import { getOwnerInfo } from "@/lib/getOwnerInfo";
import { OwnerInfo } from "@/app/types/ownerInfo";

import PropertyDetailsPage from "@/components/RoomInfo/page";

export default function Page() {
  const { id } = useParams() as { id: string };

  const [room, setRoom] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [owner, setOwner] = useState<OwnerInfo | null>(null);

  useEffect(() => {
    async function fetchRoom() {
      try {
        const response: ApiResponse<Listing> = await getListingById(id);

        if (!response.success || !response.data) {
          setError(response.message ?? "Failed to fetch listing");
          return;
        }

        setRoom(response.data);
        if (response.data.ownerId) {
          const ownerResponse: ApiResponse<OwnerInfo> = await getOwnerInfo(
            response.data.ownerId,
          );
          console.log("the owners info is :", ownerResponse);

          if (ownerResponse.success && ownerResponse.data) {
            setOwner(ownerResponse.data);
          }
        } else {
          console.log("the owners info is is not successful  ");
        }
      } catch {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchRoom();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!room) return <div>No data</div>;

  return <div >  <PropertyDetailsPage listing={room} ownerInfo={owner!} />; </div>
}
