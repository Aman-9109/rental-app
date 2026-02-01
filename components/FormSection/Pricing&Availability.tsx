"use client";

import { IndianRupee } from "lucide-react";
import { Input } from "@/components/ui/input";
import FormSection from "./FormSection";
import { Control, Controller } from "react-hook-form";

type Props = {
  control: Control<any>;
};

export default function PricingSection({ control }: Props) {
  return (
    <FormSection
      icon={<IndianRupee className="h-5 w-5 text-primary" />}
      title="Pricing & Availability"
      description="Set your rent and deposit"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Monthly Rent */}
        <Controller
          name="rent"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              type="number"
              placeholder="Monthly Rent (₹)"
              onChange={(e) =>
                field.onChange(
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
            />
          )}
        />

        {/* Security Deposit */}
        <Controller
          name="deposit"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              type="number"
              placeholder="Security Deposit (₹)"
              onChange={(e) =>
                field.onChange(
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
            />
          )}
        />
      </div>

      {/* Available From */}
      <Controller
  name="availableFrom"
  control={control}
  render={({ field }) => (
    <Input
      type="date"
      value={
        field.value instanceof Date
          ? field.value.toISOString().split("T")[0]
          : ""
      }
      onChange={(e) => {
        const value = e.target.value;
        field.onChange(value ? new Date(value) : null);
      }}
    />
  )}
/>
    </FormSection>
  );
}
