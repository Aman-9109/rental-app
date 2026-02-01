import mongoose, { Schema, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: String,
    email: {
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "owner"],
      default: "user",
    },
    phone: {
  type: String,
  required: false,
  trim: true,
},

  },
  { timestamps: true }
);

export default models.User || mongoose.model("User", UserSchema);
