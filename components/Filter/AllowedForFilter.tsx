"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function AllowedForFilter({value,onChange}:{value?:string,onChange:(value:string)=>void}) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium">Allowed For</h3>

      { ["students", "professionals", "couples", "families"].map(
        item => (
          <div key={item} className="flex items-center gap-2">
            <Checkbox checked={value === item} id={item} onCheckedChange={()=>onChange(item)}/>
            <Label htmlFor={item}>{item}</Label>
          </div>
        )
      )}
    </div>
  );
}
