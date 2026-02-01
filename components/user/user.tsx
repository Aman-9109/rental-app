"use client";

import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function UserInfo() {
  const { data: session, status } = useSession();

  // ⛔ Not logged in or still loading → render nothing
  if (status !== "authenticated") return null;

  const { name, email, role } = session.user;

  return (
    <div className="rounded-lg border p-4 space-y-2 bg-white">
      <p className="text-lg font-semibold">
        Welcome, {name ?? "User"} 👋
      </p>

      <div className="text-sm text-gray-600 space-y-1">
        <p>
          <span className="font-medium">Email:</span>{" "}
          {email}
        </p>

        <p>
          <span className="font-medium">Role:</span>{" "}
          {role}
        </p>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={() => signOut()}
      >
        Sign out
      </Button>
    </div>
  );
}
