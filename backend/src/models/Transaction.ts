import mongoose, { Schema, Document } from "mongoose";
import type { FullTransaction } from "../../../shared/types/transactions";

// Omit 'id' and 'createdAt' from the Document interface as Mongoose handles _id and timestamps automatically
export interface ITransaction
  extends Omit<FullTransaction, "id" | "date" | "createdAt">, Document {
  date: Date;
  createdAt: Date;
}

const TransactionSchema = new Schema(
  {
    accountId: {
      type: String,
      required: true,
      index: true, // Indexed for faster queries per-account
    },
    amount: {
      type: Number,
      required: true,
    },
    transferId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transfer",
    },
    currency: {
      type: String,
      required: true,
      default: "USD",
    },
    type: {
      type: String,
      enum: ["DEBIT", "CREDIT"],
      required: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "COMPLETED", "FAILED", "REFUNDED"],
      required: true,
      default: "PENDING",
    },
    merchant: {
      type: String,
      required: true,
    },
    transactionId: {
      type: String,
      required: true,
      unique: true,
    },
    logo: {
      type: String,
    },
    description: {
      type: String,
      required: true,
    },
    counterpartyName: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    date: {
      type: Date,
      required: true,
    },
    notes: {
      type: String,
    },
    paymentMethod: {
      type: String,
      required: true,
    },
    paymentLast4: {
      type: String,
    },
  },

  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  },
);

export const Transaction = mongoose.model<ITransaction>(
  "Transaction",
  TransactionSchema,
);
