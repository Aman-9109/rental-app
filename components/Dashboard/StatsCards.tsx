import { Card } from "@/components/ui/card";
import { Stats } from "@/app/(main)/owner/dashboard/page";

export default function StatsCards( {value}:{value:Stats}) {
  const statsNumeric = value
  
  const stats = [
    { label: "Total Listings", value :statsNumeric.totalListings },
    { label: "Active Listings", value: statsNumeric.activeListings },
    { label: "Total Views", value: statsNumeric.totalViews },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {stats.map(stat => (
        <Card key={stat.label} className="p-6">
          <p className="text-sm text-foreground">{stat.label}</p>
          <p className="text-2xl font-semibold text-black mt-2">{stat.value}</p>
        </Card>
      ))}
    </div>
  );
}
