import CityGrid from "./citycard";

export default function PopularCities() {
  return (
    <div className="bg-backgroundSecondary">
      <div className="flex flex-col items-center pt-15">
        <div className="text-3xl font-medium pb-3">Popular Cities</div>
        <div>Find rental rooms in indias's top cities</div>
      </div>
      {/* <div></div> */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <CityGrid/>
      </div>
    </div>
  );
}
