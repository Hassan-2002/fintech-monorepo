import mongoose, { Schema, Document } from "mongoose";
import type { Account } from "../../../shared/types/accounts";

interface IAccount
  extends Omit<Account, "id" | "createdAt" | "updatedAt">, Document {
  createdAt: Date;
  updatedAt: Date;
}

const AccountSchema = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["SAVING", "CURRENT", "CREDIT", "LOAN"],
      required: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "ACTIVE", "FROZEN", "CLOSED"],
      default: "PENDING",
      required: true,
    },
    accountHolderName: {
      type: String,
      required: true,
    },
    bankName: {
      type: String,
      required: true,
    },
    bankId: {
      type: String,
      required: true,
    },
    bankLogo: {
      type: String,
      required: false,
    },
    accountNumber: {
      type: String,
      required: true,
    },
    balance: {
      type: Number,
      required: true,
      default: 0,
    },
    currency: {
      type: String,
      required: true,
      default: "USD",
    },
  },
  {
    timestamps: true,
  }
);

const Account = mongoose.model<IAccount>("Account", AccountSchema);

export default Account;
