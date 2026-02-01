import HomeSearch from "@/components/cardDrawer";
import CustomerTrustComponents from "@/components/CustomerTrustComponents";
import PopularCities from "@/components/popularCities";
import PostPropertyCTA from "@/components/PostPropertyCTA";

export default function LandingPage() {
  return (
    <div>
      <section className="min-h-fit flex flex-col items-center justify-center  px-4 pt-16 pb-16">
        <h1 className="text-6xl font-medium mb-4">Find Your Perfect Room</h1>

        <p className="text-xl text-gray-600">
          Direct contact with verified owners. No brokers, no hidden fees.
        </p>
        <p className="text-xl text-gray-600 mb-8">
          Transparent and hassle-free
        </p>

        <div className="w-full max-w-4xl">
          <HomeSearch />
        </div>
      </section>

      <section className="flex flex-col bg-background   py-16 ">
        <div className="items-center text-center">
          <h2 className="text-4xl font-semibold">Why Choose RoomFinder?</h2>
          <p className="text-lg text-gray-600 text-center mt-2">
            We connect you directly with property owners, ensuring transparency
            and saving you money.
          </p>
        </div>

        <div className="pt-16  ">
          <div className="max-w-7xl mx-auto px-6">
            <CustomerTrustComponents />
          </div>
        </div>
      </section>

      <PopularCities />
      <PostPropertyCTA />
    </div>
  );
}
