// import mongoose, { Schema, models } from "mongoose";
import mongoose from "mongoose";

const { Schema, models } = mongoose;
export const ListingSchema = new Schema(
  {
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    views: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["available", "unavailable"],
      default: "available",
    },
    title: { type: String, required: true },
    propertyType: {
      type: String,
      enum: ["single", "shared", "1bhk", "2bhk"],
      required: true,
    },
    furnished: { type: Boolean, default: false },
    description: { type: String, required: true },
    images: {
      type: [String],
      required: true,
      default: [],
    },

    city: { type: String, required: true },
    area: { type: String, required: true },
    address: { type: String, required: true },

    rent: { type: Number, required: true },
    deposit: { type: Number, required: true },
    availableFrom: { type: Date, required: true },

    amenities: { type: [String], default: [] },

    preferredTenants: {
      type: [String],
      enum: ["students", "professionals", "couples", "families"],
      default: [],
    },

    houseRules: { type: [String], default: [] },

    contact: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String, required: true },
    },

    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

export default models.Listing || mongoose.model("Listing", ListingSchema);
