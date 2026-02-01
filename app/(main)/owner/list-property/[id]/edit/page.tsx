"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ListingForm from "@/components/Dashboard/ListingForm";
import { uploadImages } from "@/lib/uploadImages";

export default function EditListingPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : null;
  const router = useRouter();

  const [initialData, setInitialData] = useState<any>(null);

  useEffect(() => {
    if (!id) return;

    async function fetchListing() {
      const res = await fetch(`/api/get-listings-byId/${id}`);
      if (!res.ok) throw new Error("Failed to fetch listing");

      const json = await res.json();

      setInitialData({
        ...json.data,
        images: json.data.images ?? [],
        frontendImages: [],
      });
    }

    fetchListing();
  }, [id]);

  async function handleUpdate(data: any) {
  let newImageUrls: string[] = [];

  if (data.frontendImages && data.frontendImages.length > 0) {
    newImageUrls = await uploadImages(data.frontendImages);
  }

  const finalImages = [
    ...(data.images ?? []),
    ...newImageUrls,
  ];

  const payload = {
    ...data,
    images: finalImages,
  };

  delete payload.frontendImages;

  const res = await fetch(`/api/updateListings/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Update failed");
  }

  router.push("/owner/dashboard");
}


  if (!initialData) return <p>Loading...</p>;

  return (
    <ListingForm
      initialData={initialData}
      onSubmit={handleUpdate}
      submitLabel="Update Property"
    />
  );
}
