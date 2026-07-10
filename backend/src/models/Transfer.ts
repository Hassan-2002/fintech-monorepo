import mongoose, { Schema, Document } from "mongoose";
import type { Transfer, transferStatus } from "../../../shared/types/transfer";

interface ITransfer
  extends Omit<Transfer, "id" | "createdAt" | "date">, Document {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
  date: Date;
}

const TransferType = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fromAccountId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: true,
    },
    toAccountId: {
      type: mongoose.Schema.Types.ObjectId || String,
      ref: "Account",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "COMPLETED", "FAILED", "REFUNDED"],
      default: "PENDING",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    ref: {
      type: String,
      required: true,
    },
    initiatedAt: {
      type: Date,
    },
    completedAt: {
      type: Date,
    },
    cancelledAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

export const TransferModel = mongoose.model<ITransfer>(
  "Transfer",
  TransferType,
);
