"use client";

import { Users } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import FormSection from "./FormSection";
import { Control, Controller } from "react-hook-form";

const tenants = [
  "students",
  "professionals",
  "couples",
  "families",
];

type Props = {
  control: Control<any>;
};

export default function TenantPreferences({ control }: Props) {
  return (
    <FormSection
      icon={<Users className="h-5 w-5 text-primary" />}
      title="Tenant Preferences"
      description="Who can rent this property?"
    >
      {/* Preferred Tenants */}
      <Controller
        name="preferredTenants"
        control={control}
        render={({ field }) => (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {tenants.map((item) => {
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
                            (t: string) => t !== item
                          )
                        );
                      }
                    }}
                  />
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </label>
              );
            })}
          </div>
        )}
      />

      {/* House Rules */}
      <Controller
        name="houseRules"
        control={control}
        render={({ field }) => (
          <Textarea
            placeholder="House rules (comma separated)"
            value={(field.value ?? []).join(",")}
            onChange={(e) =>
              field.onChange(
                e.target.value
                  .split(",")
                  
                 .filter(Boolean)
              )
            }
          />
        )}
      />
    </FormSection>
  );
}
