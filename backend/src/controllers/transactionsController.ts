import type { Request, Response } from "express";
import { Transaction } from "../models/Transaction";

export const getAllTransactions = async (req: Request, res: Response) => {
  try {
    const transactions = await Transaction.find({}).sort({ date: -1 }).lean();

    // Map Mongo _id to id and convert dates to ISO strings for the frontend
    const mapped = transactions.map((t) => ({
      id: t._id.toString(),
      accountId: t.accountId,
      amount: t.amount,
      currency: t.currency,
      type: t.type,
      status: t.status,
      merchant: t.merchant,
      transactionId: t.transactionId,
      logo: t.logo,
      description: t.description,
      counterpartyName: t.counterpartyName,
      category: t.category,
      tags: t.tags,
      date: t.date.toISOString(),
      notes: t.notes,
      paymentMethod: t.paymentMethod,
      paymentLast4: t.paymentLast4,
      createdAt: t.createdAt.toISOString(),
    }));

    return res.status(200).json({
      success: true,
      data: mapped,
    });
  } catch (err: any) {
    console.error(err.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const topTransactions = async (req: Request, res: Response) => {
  try {
    const transactions = await Transaction.find({})
      .sort({ amount: -1 })
      .limit(10);
    return res.status(200).json({
      success: true,
      data: transactions,
    });
  } catch (err: any) {
    console.log(err.message);
  }
};
