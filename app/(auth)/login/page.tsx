"use client";
import AuthCard from "@/components/auth";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Building } from "lucide-react";
import { useState } from "react";

export default function PostProperty() {
  return (
    <div className="w-full items-center justify-center flex flex-col bg-hero-gradient  min-h-screen space-y-1">
      <div className="flex cursor-pointer text-2xl items-center  font-semibold">
        <Building className=" size-9 mx-2 font-semibold text-blue-600" />
        RoomFinder
      </div>
      <div className="text-3xl font-medium">Welcome Back</div>
      <div className="text-gray-700 pb-6">
        Sign in to your account or create a new one
      </div>

      <AuthCard  />

      <div className="max-w-md text-center text-gray-600 text-sm pt-6">
        By continuing, you agree that RoomFinder is not responsible for
        collecting PII or securing sensitive data.
      </div>
    </div>
  );
}
