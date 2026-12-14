export type TransactionType = "INCOME" | "EXPENSE";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: string;
  category: string;
  description: string | null;
  date: string;
  created_at: string;
  updated_at: string;
}

export interface CreateTransactionRequest {
  type: TransactionType;
  amount: string;
  category: string;
  description?: string | null;
  date?: string;
}

export interface UpdateTransactionRequest {
  type: TransactionType;
  amount: string;
  category: string;
  description: string | null;
  date: string;
}

export interface TransactionPage {
  items: Transaction[];
  next_cursor?: string;
  has_more: boolean;
}
