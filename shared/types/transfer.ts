export type transferStatus = "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";

export interface Transfer {
  id: string;

  fromAccountId: string;
  toAccountId: string;
  amount: number;
  currency: string;
  status: transferStatus;

  //meta data
  date: string;
  ref: string;

  initiatedAt?: Date;
  completedAt?: Date;
  cancelledAt?: Date;

  createdAt: Date;
  updatedAt: Date;
}
