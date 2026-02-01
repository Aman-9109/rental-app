export default function Footer() {
  return (
    <footer className="w-full border-t bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">


          <div className="space-y-4">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <span className="text-blue-600">🏢</span>
              <span>RoomFinder</span>
            </div>

            <p className="text-sm text-gray-600 max-w-xs">
              Find your perfect rental room without brokers.
              Direct contact with verified owners.
            </p>
          </div>

          
          <div className="space-y-3">
            <div className="font-semibold text-gray-900">For Renters</div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-blue-600 cursor-pointer">
                Browse Listings
              </li>
              <li className="hover:text-blue-600 cursor-pointer">
                Search by City
              </li>
              <li className="hover:text-blue-600 cursor-pointer">
                How It Works
              </li>
            </ul>
          </div>

          
          <div className="space-y-3">
            <div className="font-semibold text-gray-900">For Owners</div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-blue-600 cursor-pointer">
                Owner Dashboard
              </li>
              <li className="hover:text-blue-600 cursor-pointer">
                Post Property
              </li>
              <li className="hover:text-blue-600 cursor-pointer">
                Pricing
              </li>
            </ul>
          </div>

          
          <div className="space-y-3">
            <div className="font-semibold text-gray-900">Company</div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-blue-600 cursor-pointer">
                About Us
              </li>
              <li className="hover:text-blue-600 cursor-pointer">
                Contact
              </li>
              <li className="hover:text-blue-600 cursor-pointer">
                Terms of Service
              </li>
              <li className="hover:text-blue-600 cursor-pointer">
                Privacy Policy
              </li>
            </ul>
          </div>

        </div>

        
        <div className="border-t"></div>

        
        <div className="py-6 text-center text-sm text-gray-500">
          © 2026 RoomFinder. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
