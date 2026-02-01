"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function FurnishedFilter({value =false,onChange}:{value?:boolean ,onChange:(item:boolean)=>void}) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox checked={value}  id="furnished" onCheckedChange={(value) =>onChange(value=== true)} />
      <Label htmlFor="furnished">Furnished Only</Label>
    </div>
  );
}
