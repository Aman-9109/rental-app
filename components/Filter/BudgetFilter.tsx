"use client";

import { Slider } from "@/components/ui/slider";

export default function BudgetFilter({
  value,
  onChange,
}: {
  value?: number;
  onChange: (max: number) => void;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium">Budget (Max)</h3>

      <Slider
        className="h-6
    **:data-[orientation=horizontal]:h-2
    **:[[role=slider]]:h-6
    **:[[role=slider]]:w-6"
        value={[value ?? 100000]}
        max={50000}
        step={1000}
        onValueChange={(price) => {
          onChange(price[0]);
        }}
      />

      <div className="flex justify-between text-sm text-muted-foreground">
        <span>₹0</span>
        <span>₹{value ?? 100000}</span>
      </div>
    </div>
  );
}
