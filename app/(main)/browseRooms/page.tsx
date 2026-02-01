"use client";

import Filters from "@/components/Filter/Filters";
import RoomCard from "@/components/RoomCard";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Listing } from "@/app/types/listings";

 export const DEFAULT_FILTERS = {
  maxPrice: 50000,
  propertyType: "all",
  furnished: false,
  allowedFor: "Students",
};

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState<{
    maxPrice?: number;
    propertyType?: string;
    furnished?: boolean;
    allowedFor?: string;
  }>(DEFAULT_FILTERS);

  useEffect(() => {
    async function fetchListings() {
      setLoading(true);
      const params = new URLSearchParams({ page: String(page), limit: "6" });
      if (filters.maxPrice !== undefined)
        params.append("maxPrice", String(filters.maxPrice));

      if (filters.propertyType) params.append("roomType", filters.propertyType);

      if (filters.furnished !== undefined)
        params.append("furnished", String(filters.furnished));

      if (filters.allowedFor) params.append("allowedFor", filters.allowedFor);
      console.log("FILTERS:", filters);
      console.log("PAGE:", page);

      const res = await fetch(`/api/get-listings?${params.toString()}`);
      const json = await res.json();

      setListings(json.data);
      setTotalPages(json.pagination.totalPages);
      setLoading(false);
    }

    fetchListings();
  }, [page, filters]);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Available Rooms</h1>
        <p className="text-sm text-muted-foreground">
          {loading ? "Loading..." : `${listings.length} properties found`}
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Filters
          maxPrice={filters.maxPrice}
          propertyType={filters.propertyType}
          furnished={filters.furnished}
          allowedFor={filters.allowedFor}
          onBudgetChange={(max) => {
            setPage(1);
            setFilters((prev) => ({
              ...prev,
              maxPrice: max,
            }));
          }}
          onRoomTypeChange={(value) => {
            setPage(1);
            setFilters((prev) => ({
              ...prev,
              propertyType: value === "all" ? undefined : value,
            }));
          }}
          onFurnishedChange={(value) => {
            setPage(1);
            setFilters((prev) => ({
              ...prev,
              furnished: value,
            }));
          }}
          onAllowedForChange={(value) => {
            setPage(1);
            setFilters((prev) => ({
              ...prev,
              allowedFor: value,
            }));
          }}
          onClear={() => {
            setPage(1);
            setFilters(DEFAULT_FILTERS);
          }}
        />

        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {loading ? (
            <p>Loading listings...</p>
          ) : (
            listings.map((listing) => (
              <RoomCard key={listing._id} listing={listing} />
            ))
          )}
        </div>
      </div>
      <div className="flex justify-center items-center gap-2 mt-10">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Previous
        </Button>

        <span className="px-4">
          Page {page} of {totalPages}
        </span>

        <Button
          variant="outline"
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </Button>
      </div>
    </main>
  );
}
