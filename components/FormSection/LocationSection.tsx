"use client";

import { MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import FormSection from "./FormSection";
import { Control, Controller } from "react-hook-form";

type Props = {
  control: Control<any>;
};

export default function LocationSection({ control }: Props) {
  return (
    <FormSection
      icon={<MapPin className="h-5 w-5 text-primary" />}
      title="Location"
      description="Where is your property located?"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* City */}
        <Controller
          name="city"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Select City"
            />
          )}
        />

        {/* Area / Locality */}
        <Controller
          name="area"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Area / Locality"
            />
          )}
        />
      </div>

      {/* Complete Address */}
      <Controller
        name="address"
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            placeholder="Complete Address"
          />
        )}
      />
    </FormSection>
  );
}
