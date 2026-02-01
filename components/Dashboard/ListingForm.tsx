"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import AmenitiesSection from "@/components/FormSection/Amenities";
import ContactSection from "@/components/FormSection/ContactInfo";
import LocationSection from "@/components/FormSection/LocationSection";
import PricingSection from "@/components/FormSection/Pricing&Availability";
import PropertyDetails from "@/components/FormSection/PropertyDetail";
import TenantPreferences from "@/components/FormSection/TenantPreference";
import PropertyImageUpload from "@/components/FormSection/PropertyImageUpload";
import { Button } from "@/components/ui/button";

import { listingFormSchema } from "@/app/validators/listingFormSchema";

type ListingForm = z.infer<typeof listingFormSchema>;

interface Props {
  initialData?: Partial<ListingForm>;
  onSubmit: (data: ListingForm) => Promise<void>;
  submitLabel: string;
}

export default function ListingForm({
  initialData,
  onSubmit,
  submitLabel,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<ListingForm>({
    resolver: zodResolver(listingFormSchema),
    defaultValues: {
      title: "",
      propertyType: "single",
      furnished: false,
      description: "",
      city: "",
      area: "",
      address: "",
      rent: 0,
      deposit: 0,
      availableFrom: undefined,
      amenities: [],
      preferredTenants: [],
      houseRules: [],
      images: [], // 🔑 REQUIRED
      frontendImages: [], // 🔑 REQUIRED
      contact: {
        name: "",
        phone: "",
        email: "",
      },
    },
  });

  const { handleSubmit, reset, watch, setValue, formState } = form;

  // 🔁 Populate form for EDIT
  useEffect(() => {
    if (!initialData) return;

    reset({
      ...initialData,
      availableFrom: initialData.availableFrom
        ? new Date(initialData.availableFrom)
        : null,
      images: initialData.images ?? [],
      frontendImages: [],
    });
  }, [initialData, reset]);

  const handleFormSubmit: SubmitHandler<ListingForm> = async (data) => {
    console.log("🚀 SUBMIT FIRED", data);
    try {
      setLoading(true);
      setError(null);
      await onSubmit(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="pb-20">
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        <PropertyDetails control={form.control} />
        <LocationSection control={form.control} />
        <PricingSection control={form.control} />
        <AmenitiesSection control={form.control} />
        <TenantPreferences control={form.control} />
        <ContactSection control={form.control} />

        {/* 🖼 Images */}
        <PropertyImageUpload
          existingImages={watch("images") ?? []}
          newImages={watch("frontendImages") ?? []}
          onExistingImagesChange={(urls) =>
            setValue("images", urls, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
          onNewImagesChange={(files) =>
            setValue("frontendImages", files, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
          min={3}
          max={10}
        />

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white"
        >
          {loading ? "Saving..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
