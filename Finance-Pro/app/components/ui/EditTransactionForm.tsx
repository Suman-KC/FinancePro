"use client";

import { useEffect, useState } from "react";

type Tx = {
  id: number;
  amount: number;
  type: "INCOME" | "EXPENSE";
  createdAt: string;
  categoryId: number;
  accountId: number;
  description?: string | null;
};

type Props = {
  transaction: Tx;
  onSuccess?: () => void;
};

export default function EditTransactionForm({ transaction, onSuccess }: Props) {
  const [amount, setAmount] = useState(String(transaction.amount));
  const [type, setType] = useState(transaction.type);
  const [categoryId, setCategoryId] = useState(String(transaction.categoryId));
  const [accountId, setAccountId] = useState(String(transaction.accountId));
  const [description, setDescription] = useState(transaction.description || "");
  const [date, setDate] = useState("");

  const [categories, setCategories] = useState<any[]>([]);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  /* =======================
     Prefill date
  ======================= */
useEffect(() => {
  if (!transaction?.createdAt) return;

  const d = new Date(transaction.createdAt);
  setDate(d.toISOString().slice(0, 10));
}, [transaction]);

  /* =======================
     Load data
  ======================= */
  useEffect(() => {
    const loadData = async () => {
      const [catRes, accRes] = await Promise.all([
        fetch("/api/categories", { credentials: "include" }),
        fetch("/api/accounts", { credentials: "include" }),
      ]);

      setCategories(await catRes.json());
      setAccounts(await accRes.json());
    };

    loadData();
  }, []);

  /* =======================
     Submit
  ======================= */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/transactions", {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: transaction.id,
        amount: Number(amount),
        type,
        categoryId: Number(categoryId),
        accountId: Number(accountId),
        description,
        date,
      }),
    });

    setLoading(false);

    if (res.ok) {
      onSuccess?.();
    } else {
      alert("Failed to update transaction ❌");
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold">Edit Transaction</h2>

      {/* Date */}
      <div>
        <label className="block text-sm font-semibold mb-1">Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border rounded-xl px-3 py-2"
        />
      </div>

      {/* Type */}
      <select
        value={type}
        onChange={(e) => setType(e.target.value as any)}
        className="w-full border rounded-xl px-3 py-2"
      >
        <option value="INCOME">Income</option>
        <option value="EXPENSE">Expense</option>
      </select>

      {/* Amount */}
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full border rounded-xl px-3 py-2"
      />

      {/* Account */}
      <select
        value={accountId}
        onChange={(e) => setAccountId(e.target.value)}
        className="w-full border rounded-xl px-3 py-2"
      >
        {accounts.map((a) => (
          <option key={a.id} value={a.id}>
            {a.name}
          </option>
        ))}
      </select>

      {/* Category */}
      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        className="w-full border rounded-xl px-3 py-2"
      >
        {categories
          .filter((c) => c.type === type)
          .map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
      </select>

      {/* Description */}
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border rounded-xl px-3 py-2"
      />


      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-indigo-600 text-white py-2 font-semibold"
      >
        {loading ? "Saving..." : "Update Transaction"}
      </button>
    </form>
  );
}
