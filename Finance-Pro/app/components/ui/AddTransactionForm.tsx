"use client";

import { use, useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";

type Tx = {
  id: number;
  amount: number;
  type: "INCOME" | "EXPENSE";
  createdAt: string;
  categoryId: number;
  accountId: number;
  description?: string | null;
};

export default function AddTransactionForm({
  transaction,
  onSuccess,
}: {
  transaction?: Tx | null;
  onSuccess?: () => void;
}) {
const isEdit = Boolean(transaction);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"INCOME" | "EXPENSE">("EXPENSE");
  const [categoryId, setCategoryId] = useState("");
  const [accountId, setAccountId] = useState("");
  const [description, setDescription] = useState("");

  const [categories, setCategories] = useState<any[]>([]);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
const { data: session, status } = useSession();
const userId = session?.user?.id;

console.log("status:", status);
console.log("user ID:", userId);
console.log("session:", session);
  // Fetch categories & accounts
 
  useEffect(() => {

    if ( !userId) return;

    const loadData = async () => {
       const [catRes, accRes] = await Promise.all([
      fetch("/api/categories", { credentials: "include" }),
      fetch("/api/accounts", { credentials: "include" }),
    ]);
  const cats = await catRes.json();
    const accs = await accRes.json();
      setCategories(cats);
      setAccounts(accs);
    };
      console.log("CATEGORIES API:", categories);
  console.log("accounts API:", accounts);
    loadData();
  }, [userId]);
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: Number(amount),
        type,
        userId,
        categoryId: Number(categoryId),
        accountId: Number(accountId),
        description,
      }),
    });

    setLoading(false);

    if (res.ok) {
      setAmount("");
      setDescription("");
      onSuccess?.();
      alert("Transaction added successfully ✅");
    } else {
      alert("Failed to add transaction ❌");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border bg-white p-6 shadow-xl space-y-4"
    >
      <h2 className="text-xl font-bold">Add Transaction</h2>

      <div>
        <label className="block text-sm font-semibold mb-1">Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as any)}
          className="w-full border rounded-xl px-3 py-2"
        >
          <option value="INCOME">Income</option>
          <option value="EXPENSE">Expense</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Amount</label>
        <input
          type="number"
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border rounded-xl px-3 py-2"
        />
      </div>

  <div>
  {accounts.length === 0 ? (
    <label className="block text-sm text-red-500 mb-1">
      Please add an account first before adding a transaction
    </label>
  ) : (
    <>
      <label className="block text-sm font-semibold mb-1">
        Account
      </label>

      <select
        required
        value={accountId}
        onChange={(e) => setAccountId(e.target.value)}
        className="w-full border rounded-xl px-3 py-2"
      >
        <option value="">Select account</option>
        {accounts.map((a) => (
          <option key={a.id} value={a.id}>
            {a.name}
          </option>
        ))}
      </select>
    </>
  )}
</div>


      <div>
        <label className="block text-sm font-semibold mb-1">Category</label>
        <select
          required
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full border rounded-xl px-3 py-2"
        >
          <option value="">Select category</option>
          {categories
            .filter((c) => c.type === type)
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Description</label>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded-xl px-3 py-2"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-indigo-600 text-white py-2 font-semibold hover:bg-indigo-700"
      >
        {loading ? "Saving..." : "Add Transaction"}
      </button>
    </form>
  );
}
