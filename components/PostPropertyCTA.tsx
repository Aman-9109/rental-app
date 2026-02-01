import React from 'react'
import { Button } from './ui/button'
import Link from "next/link"

function PostPropertyCTA() {
  
  return (
   <section className="w-full bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 sm:py-20 text-center text-white space-y-6">
          <h2 className="text-3xl sm:text-4xl  font-bold">
            Have a Property to Rent?
          </h2>

          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto">
            List your property for free and connect with thousands of potential
            tenants.
          </p>

          <Button asChild className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-gray-100 transition">
            <Link href={"/owner/list-property/new"}>
            Post Your Property Free

             </Link>
          </Button>
       
        </div>
      </div>
    </section>
  )
}

export default PostPropertyCTA