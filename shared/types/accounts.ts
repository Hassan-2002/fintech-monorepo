export type AccountType = "SAVING" | "CURRENT" | "CREDIT" | "LOAN";
export type AccountStatus = "PENDING" | "ACTIVE" | "FROZEN" | "CLOSED";

export interface Account {
  id: string;
  userId: string;
  type: AccountType;
  status: AccountStatus;

  accountHolderName: string;

  bankName: string;
  bankId: string;
  bankLogo: string;

  accountNumber: string;
  balance: number;
  currency: string;

  createdAt: string;
  updatedAt: string;
}
