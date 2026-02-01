import { Card } from "@/components/ui/card";
import ListingRow from "./ListingRow";

 import { Listing } from "@/app/types/listings";

import { useEffect } from "react";



export default function ListingsTable({value}:{value:Listing[]}) {
     const Listings = value
    useEffect(() => {
  console.log(" listing table:", value);
}, [value]);
  return (
    <Card className="p-4 overflow-x-auto">
      <h2 className="font-semibold mb-4">Your Listings</h2>

      <table className="w-full text-sm">
        <thead className="text-muted-foreground border-b">
          <tr>
            <th className="text-left py-2">Property</th>
            <th className="text-left py-2">Location</th>
            <th className="text-left py-2">Rent</th>
            <th className="text-left py-2">Type</th>
            <th className="text-left py-2">Status</th>
            <th className="text-right py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {Listings.map(listing => (
            <ListingRow  key={listing._id} listing={listing} />
          ))}
        </tbody>
      </table>
    </Card>
  );
}
