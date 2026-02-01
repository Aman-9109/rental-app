import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Phone } from "lucide-react";
import { Listing } from "@/app/types/listings";
import { OwnerInfo } from "@/app/types/ownerInfo";

export default function PropertyDetailsCard({ listing , ownerInfo }:{listing:Listing;ownerInfo:OwnerInfo}) {
  return (
    <Card className="w-full rounded-2xl">
      <CardContent className="p-6 space-y-6">
        {/* Price */}
        <div>
          <div className="text-2xl font-semibold">₹{listing.rent.toLocaleString()}</div>
          <p className="text-sm text-muted-foreground">per month</p>
        </div>

        <Separator />

        {/* Meta */}
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Deposit</span>
            <span>₹{listing.deposit.toLocaleString()}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted-foreground">Available From</span>
            <span>{String(listing.availableFrom).split("T")[0]}</span>


          </div>
        </div>

        <Separator />

        {/* Owner */}
        <div className="space-y-2">
          <h3 className="font-semibold">Owner Details</h3>
          <p className="text-sm">Name: {ownerInfo.name}</p>
          <p className="text-sm">Contact: {ownerInfo.phone}</p>
        </div>

        {/* Actions */}
        <Button className="w-full">
          <Phone className="mr-2 h-4 w-4" />
          Contact Owner
        </Button>
      </CardContent>
    </Card>
  );
}
