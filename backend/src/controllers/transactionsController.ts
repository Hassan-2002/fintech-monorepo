import type { Request, Response } from "express";
import { Transaction } from "../models/Transaction";
import Account from "../models/Account";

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
export const createTransactions = async (req : Request , res : Response) => {
  try {
       const {fromAccountId , toAccountId, amount, currency , type, merchant, description, counterpartyName, category, tags, date, notes, paymentMethod} = req.body as {fromAccountId : string , toAccountId : string , amount : number , currency : string , type : string , merchant : string , transactionId : string  , description? : string , counterpartyName : string , category : string , tags : string[] , date : string , notes : string , paymentMethod : string};
       const fromaccount = await Account.findById(fromAccountId);
       const toaccount = await Account.findById(toAccountId);
       if(!fromaccount || !toaccount){
        return res.status(404).json({success : false , message : "Account not found"});
       }
       

  }catch{

  }
}

export const getPaginatedTransactions = async (req: Request, res: Response) => {
  try {
    const { page, pageSize } = req.params;

    const numPage = Math.max(parseInt(page as string, 10) || 1, 1);
    const numPageSize = Math.max(parseInt(pageSize as string, 10) || 10, 1);

    const transactions = await Transaction.find({})
      .sort({ date: -1 })
      .skip((numPage - 1) * numPageSize)
      .limit(numPageSize)
      .lean();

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

    const totalTransactions = await Transaction.countDocuments({});

    return res.status(200).json({
      success: true,
      data: mapped,
      metadata: {
        totalRecords: totalTransactions,
        currentPage: numPage,
        totalPages: Math.ceil(totalTransactions / numPageSize),
        hasNextPage:
          (numPage - 1) * numPageSize + transactions.length < totalTransactions,
      },
    });
  } catch (err: any) {
    console.error(err.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
