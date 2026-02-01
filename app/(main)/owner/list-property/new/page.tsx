"use client";

import ListingForm from "@/components/Dashboard/ListingForm";
import { uploadImages } from "@/lib/uploadImages";
import { useRouter } from "next/navigation";

export default function CreateListingPage() {
  const router = useRouter();

  async function handleCreate(data: any) {
    const imageUrls = await uploadImages(
      data.frontendImages ?? []
    );

    const payload = {
      ...data,
      images: imageUrls,
    };

    delete payload.frontendImages;

    const res = await fetch("/api/post-listings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("Failed to create listing");
    }

    router.push("/owner/dashboard");
  }

  return (
    <div className="flex flex-col items-center ">
      <h1 className="text-4xl mt-12 mb-2 font-medium">List Your Property</h1>
      <h3 className="text-lg text-gray-600 mb-6">Connect with thousands of potential renters. No commission, no brokers.</h3>

    <ListingForm
      onSubmit={handleCreate}
      submitLabel="List Property"
    />
    </div>
  );
}
