import listings from "@/app/model/listings"
import dbConnect from "@/lib/dbConnect"
import { NextResponse } from "next/server"
import { ParamsInterface } from "../../get-listings-byId/[id]/route"
export async function GET(
  req: Request,
   { params }: ParamsInterface) {
  await dbConnect()

  const { id } =  await params
  console.log("the id is ",id)
  const room = await listings
    .findById(id)
    .populate("ownerId", "name phone")

  if (!room) {
    return NextResponse.json(
      { error: "Room not found" },
      { status: 404 }
    )
  }

  return NextResponse.json(room)
}
