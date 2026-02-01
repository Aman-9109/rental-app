"use client";
import DashboardHeader from "@/components/Dashboard/DashboardHeader";
import StatsCards from "@/components/Dashboard/StatsCards";
import ListingsTable from "@/components/Dashboard/ListingsTable";
import { useEffect, useState } from "react";
 import { Listing } from "@/app/types/listings";


// export interface Listing {
//   _id: string;
//   title: string;
//   propertyType: string;
//   views: number;
//   status: string;
// }

export interface Stats {
  totalListings: number;
  activeListings: number;
  totalViews: number;
}
export default function OwnerDashboardPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalListings: 0,
    activeListings: 0,
    totalViews: 0,
  });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const [listingsRes, statsRes] = await Promise.all([
          fetch("/api/owner/listings"),
          fetch("/api/owner/stats"),
        ]);

        const listingsJson = await listingsRes.json();
        const statsJson = await statsRes.json();

        setListings(listingsJson.data || []);
        setStats(statsJson.data || {});
        console.log(listings);
      } catch (error) {
        console.error("Failed to load dashboard", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboardData();
  }, []);
    useEffect(() => {
  console.log("Listings updated:", listings);
}, [listings]);



  return (
    <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <DashboardHeader />
      <StatsCards value={stats} />
      <ListingsTable value={listings} />
    </main>
  );
}
