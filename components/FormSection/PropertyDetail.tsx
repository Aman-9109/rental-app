import { Home } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Control, Controller } from "react-hook-form";
import FormSection from "./FormSection";
import { Item } from "@radix-ui/react-select";

const PROPERTY_TYPES = [
  { label: "Single Room", value: "single" },
  { label: "Shared Room", value: "shared" },
  { label: "1 BHK", value: "1bhk" },
  
  { label: "2 BHK", value: "2bhk" },
  
];


export default function PropertyDetails({
  control,
}: {
  control: Control<any>;
}) {
  return (
    <FormSection
      icon={<Home className="h-5 w-5 text-primary" />}
      title="Property Details"
      description="Basic information about your property"
    >
      {/* Title */}
      <Controller
        control={control}
        name="title"
        render={({ field }) => (
          <Input {...field} placeholder="Property Title" />
        )}
      />

      {/* Property Type */}
      <Controller
        control={control}
        name="propertyType"
        render={({ field }) => (
          <RadioGroup
            value={field.value}
            onValueChange={field.onChange}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {PROPERTY_TYPES.map((item) => (
              <label
                key={item.value}
                className="flex items-center gap-2 border rounded-lg px-4 py-3 cursor-pointer"
              >
                <RadioGroupItem value={item.value} />
                {item.label}
              </label>
            ))}
          </RadioGroup>
        )}
      />

      {/* Furnished */}
      <Controller
        control={control}
        name="furnished"
        render={({ field }) => (
          <label className="flex items-center gap-2">
            <Checkbox
              checked={field.value}
              onCheckedChange={field.onChange}
            />
            Furnished Property
          </label>
        )}
      />

      {/* Description */}
      <Controller
        control={control}
        name="description"
        render={({ field }) => (
          <Textarea
            {...field}
            placeholder="Describe your property..."
            className="min-h-32"
          />
        )}
      />
    </FormSection>
  );
}
