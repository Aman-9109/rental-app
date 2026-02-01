// app/actions/deleteListing.ts
"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { deleteListingById } from "@/lib/deleteListing";
import { revalidatePath } from "next/cache";


export async function deleteListingAction(listingId: string) {
  const session = await getServerSession(authOptions);

  if (!session) {
    throw new Error("Unauthorized");
  }

  if (session.user.role !== "owner") {
    throw new Error("Only owners can delete listings");
  }
  

  await deleteListingById(listingId, session.user.id);
     revalidatePath("/owner/dashboard");

}
