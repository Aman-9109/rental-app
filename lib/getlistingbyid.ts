import { ApiResponse } from "@/app/types/api"

import { Listing } from "@/app/types/listings"


export async function getListingById(
  id: string
): Promise<ApiResponse<Listing>> {
  const res = await fetch(`/api/get-listings-byId/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })

  if (!res.ok) {
    throw new Error("Failed to fetch listing")
  }

  const response: ApiResponse<Listing> = await res.json()

  return response
}
