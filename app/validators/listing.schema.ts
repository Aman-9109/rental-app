import { z } from "zod";


export const listingSchema = z.object({
  title: z.string().min(1, "Title is required"),
  ownerId: z.string().optional(),

  propertyType: z.enum(["single", "shared", "1bhk", "2bhk"]),

  furnished: z.boolean().default(false),

  description: z.string().min(1, "Description is required"),

  // for back end
  images: z.array(z.string().url()).min(1, "At least one image is required"),

  // for frontend 
   frontendImages: z
    .array(z.instanceof(File))
    .min(3)
    .max(10)
    .optional(),

  city: z.string().min(1),
  area: z.string().min(1),
  address: z.string().min(1),

  rent: z.number().positive(),
  deposit: z.number().nonnegative(),

  availableFrom: z.coerce.date(),

  amenities: z.array(z.string()).default([]),

  preferredTenants: z
    .array(z.enum(["students", "professionals", "couples", "families"]))
    .default([]),

  houseRules: z.array(z.string()).default([]),

  contact: z.object({
    name: z.string().min(1),
    phone: z.string().min(1),
    email: z.string().email(),
  }),

  createdBy: z.string().optional(),
});
