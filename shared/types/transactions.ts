export type TransactionStatus = "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";
export type TransactionType = "DEBIT" | "CREDIT";

export interface FullTransaction {
  id: string;
  accountId: string;
  transferId?: string; // Links this transaction back to its parent transfer, if applicable

  // Amounts
  amount: number;
  currency: string;

  // Types & Status
  type: TransactionType;
  status: TransactionStatus;
  merchant: string;
  transactionId: string;
  logo?: string;
  // Context
  description: string;
  counterpartyName: string;
  category: string;
  tags?: string[];

  // Metadata
  date: string; // Transaction date
  notes?: string;

  // Payment Info
  paymentMethod: string;
  paymentLast4?: string;

  createdAt: string;
}
