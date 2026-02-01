"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export default function RoomTypeFilter({
  value = "all",
  onChange,
}: {
  value?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium">Room Type</h3>

      <RadioGroup
        value={value}
        onValueChange={onChange}
        className="space-y-2"
      >
        {[
          { value: "all", label: "All Types" },
          { value: "single", label: "Single Room" },
          { value: "shared", label: "Shared Room" },
          { value: "1bhk", label: "1 BHK" },
          { value: "2bhk", label: "2 BHK" },
        ].map((item) => (
          <div key={item.value} className="flex items-center gap-2">
            <RadioGroupItem value={item.value} id={item.value} />
            <Label htmlFor={item.value}>{item.label}</Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
