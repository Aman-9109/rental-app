import { ApiResponse } from "@/app/types/api";
import { clsx, type ClassValue } from "clsx";
import { NextResponse } from "next/server";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Pagination {
  page:number;
  limit:number;
  totalItems:number;
  totalPages:number;
  hasNextPage:boolean;
  hasPrevPage:boolean
}

export function successResponse<T>(data: T, message = "success", status = 200,pagination? :Pagination) {
  const body: ApiResponse<T> = {
    success: true,
    message,
    data,
    pagination
  };
  return NextResponse.json(body, { status });
}

export function errorResponse<T>(
  message = "Something went wrong",
  status = 500
) {
  const body: ApiResponse<T> = {
    success: false,
    message,
  };
  return NextResponse.json(body, { status });
}
