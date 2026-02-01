import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardHeader() {
  const router  =useRouter()
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Owner Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Manage your property listings
        </p>
      </div>

      <Button onClick={()=>router.push("./list-property/new")} className="flex gap-2 w-fit">
        <Plus size={16} />
        Add New Property
      </Button>
    </div>
  );
}
