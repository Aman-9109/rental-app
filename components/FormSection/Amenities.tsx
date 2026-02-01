"use client";

import { CheckCircle } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import FormSection from "./FormSection";
import { Control, Controller } from "react-hook-form";

const amenities = [
  "WiFi",
  "AC",
  "Washing Machine",
  "Parking",
  "Security",
  "Kitchen",
  "Gym",
  "Power Backup",
  "Cooler",
  "Study Table",
];

type Props = {
  control: Control<any>;
};

export default function AmenitiesSection({ control }: Props) {
  return (
    <FormSection
      icon={<CheckCircle className="h-5 w-5 text-primary" />}
      title="Amenities"
      description="Select all amenities available"
    >
      <Controller
        name="amenities"
        control={control}
        render={({ field }) => (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {amenities.map((item) => {
              const checked = field.value?.includes(item);

              return (
                <label
                  key={item}
                  className="flex items-center gap-2 border rounded-lg px-4 py-3 cursor-pointer"
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={(value) => {
                      if (value) {
                        field.onChange([...(field.value ?? []), item]);
                      } else {
                        field.onChange(
                          field.value?.filter(
                            (a: string) => a !== item
                          )
                        );
                      }
                    }}
                  />
                  {item}
                </label>
              );
            })}
          </div>
        )}
      />
    </FormSection>
  );
}
