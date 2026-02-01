"use client";

import BudgetFilter from "./BudgetFilter";
import RoomTypeFilter from "./RoomTypeFilter";
import FurnishedFilter from "./FurnishedFilter";
import AllowedForFilter from "./AllowedForFilter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Filters({
  maxPrice,
  propertyType,
  furnished,
  allowedFor,
  onBudgetChange,
  onRoomTypeChange,
  onFurnishedChange,
  onAllowedForChange,
  onClear,
}: {
  maxPrice?: number;
  propertyType?: string;
  furnished?: boolean;
  allowedFor?: string;
  onBudgetChange: (max: number) => void;
  onRoomTypeChange: (value: string) => void;
  onFurnishedChange: (value: boolean) => void;
  onAllowedForChange: (value: string) => void;
  onClear: () => void;
}) {
  return (
    <Card className="p-4 space-y-6 h-fit">
      <h2 className="font-semibold text-lg">Filters</h2>

      <BudgetFilter value={maxPrice} onChange={onBudgetChange} />
      <RoomTypeFilter value={propertyType} onChange={onRoomTypeChange} />
      <FurnishedFilter value={furnished}  onChange={onFurnishedChange} />
      <AllowedForFilter value={allowedFor} onChange={onAllowedForChange} />

      <Button
        variant="outline"
        className="w-full"
        onClick={onClear}
      >
        Clear Filters
      </Button>
    </Card>
  );
}
