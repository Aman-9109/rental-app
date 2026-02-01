import { cities } from "@/app/mockData/mockData";



type CityCardProps = {
  name: string;
  image: string;
  properties: number;
};

export  function CityCard({ name, image, properties }: CityCardProps) {
  return (
    <div className="relative h-[220px] w-full overflow-hidden rounded-2xl cursor-pointer group">
      
      {/* Background Image */}
      <img
        src={image}
        alt={name}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Text Content */}
      <div className="absolute bottom-4 left-4">
        <div className="text-xl font-semibold text-white">
          {name}
        </div>
        <div className="text-sm text-white/80">
          {properties}+ properties
        </div>
      </div>
    </div>
  );
}

export default function CityGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cities.map((city:CityCardProps) => (
        <CityCard
          key={city.name}
          name={city.name}
          image={city.image}
          properties={city.properties}
        />
      ))}
    </div>
  );
}
