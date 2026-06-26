import { Schema, model } from "mongoose";
import type { User } from "../../../shared/types/user";

// MongoDB supplies its own `_id`, so the schema covers every shared User
// field except the numeric `id` from the shared type.
type UserDocument = Omit<User, "id">;

const userSchema = new Schema<UserDocument>(
  {
    username: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String },
    subscriptionType: {
      type: String,
      enum: ["Free", "Admin"],
      default: "Free",
    },
    subscriptionStatus: { type: String },
  },
  { timestamps: true },
);

export const UserModel = model<UserDocument>("User", userSchema);
export default UserModel;
