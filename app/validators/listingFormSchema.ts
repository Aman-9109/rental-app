// lib/validators/listing-form.ts
import { z } from "zod";

export const listingFormSchema = z.object({
  title: z.string(),
  propertyType: z.enum(["single", "shared", "1bhk", "2bhk"]),
  furnished: z.boolean(), 
  description: z.string(),

  frontendImages: z.array(z.instanceof(File)).optional(),
  images: z.array(z.string()).optional(),     

  city: z.string(),
  area: z.string(),
  address: z.string(),

  rent: z.number(),
  deposit: z.number(),
  availableFrom: z.date().nullable() ,

  amenities: z.array(z.string()),
  preferredTenants: z.array(z.string()),
  houseRules: z.array(z.string()),

  contact: z.object({
    name: z.string(),
    phone: z.string(),
    email: z.string().email(),
  }),
});
