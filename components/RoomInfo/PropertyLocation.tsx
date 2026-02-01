import { Card, CardContent } from "@/components/ui/card";

interface LocationSectionProps {
  address: string;
}

export default function LocationSection({ address }: LocationSectionProps) {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    address
  )}&output=embed`;

  return (
    <Card className="rounded-2xl">
      <CardContent className="p-6 space-y-1">
        <h2 className="text-lg font-semibold">Location</h2>

        <iframe
          src={mapSrc}
          className="w-full min-h-full rounded-xl border"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        <p className="text-sm text-muted-foreground">{address}</p>
      </CardContent>
    </Card>
  );
}
