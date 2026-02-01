import { Card, CardContent } from "@/components/ui/card";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function HomeSearch() {
  return (
    <Card className="w-full max-w-4xl rounded-2xl shadow-lg border-white">
      <CardContent className="p-4 space-y-5">
        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* City */}
          <div>
            <label className="text-sm font-medium mb-1 block">City</label>
            <Select>
              <SelectTrigger className="h-10 w-full">
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bangalore">Bangalore</SelectItem>
                <SelectItem value="mumbai">Mumbai</SelectItem>
                <SelectItem value="delhi">Delhi NCR</SelectItem>
                <SelectItem value="pune">Pune</SelectItem>
                <SelectItem value="hyderabad">Hyderabad</SelectItem>
                <SelectItem value="chennai">Chennai</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Budget */}
          <div>
            <label className="text-sm font-medium mb-1 block">Budget</label>
            <Select>
              <SelectTrigger className="h-10 w-full">
                <SelectValue placeholder="Select Budget" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0-5000">₹0 – ₹5,000</SelectItem>
                <SelectItem value="5000-10000">₹5,000 – ₹10,000</SelectItem>
                <SelectItem value="10000-20000">₹10,000 – ₹20,000</SelectItem>
                <SelectItem value="20000-30000">₹20,000 – ₹30,000</SelectItem>
                <SelectItem value="30000+">₹30,000+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Type */}
          <div>
            <label className="text-sm font-medium mb-1 block">Type</label>
            <Select>
              <SelectTrigger className="h-10 w-full">
                <SelectValue placeholder="Select Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Single Room">Single Room</SelectItem>
                <SelectItem value="Shared Room">Shared Room</SelectItem>
                <SelectItem value="1 BHK">1 BHK</SelectItem>
                <SelectItem value="2 BHK">2 BHK</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Button */}
        <Button className="w-full h-12 rounded-xl flex items-center justify-center gap-2">
          <Search className="w-4 h-4" />
          Search Rooms
        </Button>
      </CardContent>
    </Card>
  );
}
