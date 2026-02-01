import { ShieldCheck, UserCheck, TrendingUp } from "lucide-react";

export default function CustomerTrustComponents() {
  return (
    <div className="w-full flex justify-between gap-8">
      {/* Card 1 */}
      <div className="h-[236px] w-[228px] rounded-xl bg-white p-6 flex flex-col justify-between items-center text-center">
        <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
          <ShieldCheck className="h-8 w-8 text-primary" />
        </div>
        <div className="space-y-2">
          <div className="text-lg font-semibold">Zero Brokerage</div>
          <div className="text-sm text-gray-600">
            Connect directly with owners. No middlemen, no commission fees.
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="h-[236px] w-[228px] rounded-xl bg-white p-6 flex flex-col justify-between items-center text-center">
        <div className="h-16 w-16 rounded-full bg-green-500/20 flex items-center justify-center">
          <UserCheck className="h-8 w-8 text-green-500" />
        </div>
        <div className="space-y-2">
          <div className="text-lg font-semibold">Verified Owners</div>
          <div className="text-sm text-gray-600">
            All property owners are verified for your safety and peace of mind.
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="h-[236px] w-[228px] rounded-xl bg-white p-6 flex flex-col justify-between items-center text-center">
        <div className="h-16 w-16 rounded-full bg-purple-100 flex items-center justify-center">
          <TrendingUp className="h-8 w-8 text-purple-700" />
        </div>
        <div className="space-y-2">
          <div className="text-lg font-semibold">Direct Contact</div>
          <div className="text-sm text-gray-600">
            Get owner contact details instantly. Schedule visits on your terms.
          </div>
        </div>
      </div>
    </div>
  );
}
