export type Transaction = {
  id: number;
  amount: number;
  type: "INCOME" | "EXPENSE";
  createdAt: string;
  description?: string | null;

  categoryId: number;
  accountId: number;

  category?: {
    id: number;
    name: string;
    type: "INCOME" | "EXPENSE";
  };

  account?: {
    id: number;
    name: string;
  };
};
