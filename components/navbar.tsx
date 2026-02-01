"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { Building, PlusIcon } from "lucide-react";
import ProfileMenu from "./user/ProfileMenu";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();

  function handleListProperty() {
    if (!session) {
      alert("Please login to list a property");
      router.push("/login");
      return;
    }

    if (session.user.role !== "owner") {
      alert("Only owners can list properties");
      return;
    }

    // Owner
    router.push("/owner/list-property/new");
  }
  function handleForOwners() {
    if (!session) {
      alert("Please login to list a property");
      router.push("/login");
      return;
    }

    if (session.user.role !== "owner") {
      alert("Only owners can have their dashboards");
      return;
    }

    router.push("/owner/dashboard");
  }

  return (
   <nav className="border-b border-border">
  <div className="max-w-7xl mx-auto px-6">
    <div className="flex items-center justify-between py-3">
      {/* Logo */}
      
      <div
        onClick={() => router.push("/")}
        className="flex cursor-pointer text-2xl items-center  font-semibold"
      >
        <Building className=" size-9 mx-2 font-semibold text-blue-600"/>
        RoomFinder
      </div>

      {/* Right side */}
      <div className="flex items-center gap-6 text-sm">
        <Link
          href="/browseRooms"
          className="hover:text-primary font-normal text-lg text-gray-700"
        >
          Browse Rooms
        </Link>

        <Button
          onClick={handleForOwners}
          variant="ghost"
          className="font-normal text-lg hover:bg-transparent cursor-pointer  text-gray-700"
        >
          For owners
        </Button>

        {!session && (
          <Link
            href="/login"
            className="hover:text-primary font-normal text-lg text-gray-700"
          >
            Login
          </Link>
        )}

        <Button onClick={handleListProperty} className="bg-primary text-white ">
          <PlusIcon className="mr-1" />
          List Property
        </Button>

        <ProfileMenu />
      </div>
    </div>
  </div>
</nav>

  );
}
