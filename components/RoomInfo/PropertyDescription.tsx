import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Check, MapPin } from "lucide-react";

interface ListingDetailsProps {
  title: string;
  location: string;
  propertyType: string;
  tags: string[];
  description: string;
  amenities: string[];
  houseRules: string[];
}

export default function ListingDetails({
  title,
  location,
  propertyType,
  tags,
  description,
  amenities,
  houseRules,
}: ListingDetailsProps) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-6 space-y-6">
        {/* Title + Property Type */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">{title.toUpperCase()}</h1>

            <div className="mt-2 flex items-center text-sm text-muted-foreground gap-2">
              <MapPin className="h-4 w-4" />
              <span>{location.toLocaleUpperCase()}</span>
            </div>
          </div>

          <Badge variant="outline" className="h-fit">
            {propertyType}
          </Badge>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} className="rounded-full px-3">
              {tag}
            </Badge>
          ))}
        </div>

        <Separator />

        {/* Description */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold">Description</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>

        <Separator />

        {/* Amenities */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Amenities</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-6">
            {amenities.map((amenity) => (
              <div key={amenity} className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-lg">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* House Rules */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">House Rules</h2>

          <ul className="list-disc list-inside space-y-1 text-lg text-muted-foreground">
            {houseRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
