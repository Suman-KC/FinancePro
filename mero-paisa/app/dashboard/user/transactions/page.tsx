"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import Modal from "../../../components/ui/Modal";
import FilterBar from "../../../components/ui/FilterBar";
import AddTransactionForm from "../../../components/ui/AddTransactionForm";
import { formatCurrency, toNumber } from "@/lib/money";
import { monthsList } from "@/lib/date";
import EditTransactionForm from "@/app/components/ui/EditTransactionForm";
import type { Transaction } from "@/types/transaction";



import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

/* =======================
   Types
======================= */
type Category = {
  id: number;
  name: string;
  type: "INCOME" | "EXPENSE";
};


 

/* =======================
   Helpers
======================= */
function dayKeyUTC(d: Date) {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(
    2,
    "0"
  )}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

/* =======================
   Page
======================= */
export default function TransactionsPage() {
  const { status } = useSession();

  /* -----------------------
     UI State
  ----------------------- */
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState<number | "ALL">("ALL");
  const [month, setMonth] = useState<number | "ALL">("ALL");
  const [categoryId, setCategoryId] = useState("ALL");
  const [type, setType] = useState<"ALL" | "INCOME" | "EXPENSE">("ALL");
  const [q, setQ] = useState("");

  /* -----------------------
     Data State
  ----------------------- */
 

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
const [transactions, setTransactions] = useState<Transaction[]>([]);
const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  /* =======================
     Loaders
  ======================= */
  const loadTransactions = async () => {
    const res = await fetch("/api/transactions", {
      credentials: "include",
      cache: "no-store",
    });
    const data = await res.json();
    console.log("TRANSACTIONS:", data);
    setTransactions(data);
  };

  const updateTransaction = async (payload: {
  id: number;
  amount: number;
  type: "INCOME" | "EXPENSE";
  accountId: number;
  categoryId: number;
  description?: string;
  date: string; // yyyy-mm-dd
}) => {
  const res = await fetch("/api/transactions", {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    await loadTransactions();
  }
};


const deleteTransaction = async (id: number) => {
  if (!confirm("Are you sure you want to delete this transaction?")) return;

  const res = await fetch(`/api/transactions?id=${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (res.ok) {
    await loadTransactions(); // refresh UI
  }
};


  const loadCategories = async () => {
    const res = await fetch("/api/categories", {
      credentials: "include",
      cache: "no-store",
    });
    const data = await res.json();
    setCategories(data);
  };

  /* =======================
     Initial Load
  ======================= */
  useEffect(() => {
    if (status !== "authenticated") return;

    const run = async () => {
      setLoading(true);
      try {
        await Promise.all([loadTransactions(), loadCategories()]);
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [status]);

  /* =======================
     Filter Options
  ======================= */
  const categoryOptions = useMemo(
    () => categories.map((c) => ({ value: String(c.id), label: c.name })),
    [categories]
  );

  /* =======================
     Filtered Transactions
  ======================= */
  console.log("transactions:", transactions);
  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();

    return transactions.filter((t) => {
      const d = new Date(t.createdAt);
      const txYear = d.getUTCFullYear();
      const txMonth = d.getUTCMonth();

      if (year !== "ALL" && txYear !== year) return false;
      if (month !== "ALL" && txMonth !== month) return false;
      if (type !== "ALL" && t.type !== type) return false;
      if (categoryId !== "ALL" && String(t.categoryId) !== categoryId)
        return false;

      if (!query) return true;

      const text = [
        t.description,
        t.category?.name,
        t.account?.name,
        t.type,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return text.includes(query);
    });
  }, [transactions, year, month, type, categoryId, q]);
console.log("filtered:", filtered);
  /* =======================
     Totals (Dynamic)
  ======================= */
  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;

    for (const t of filtered) {
      const amt = toNumber(t.amount);
      if (t.type === "INCOME") income += amt;
      else expense += amt;
    }

    return {
      income,
      expense,
      net: income - expense,
    };
  }, [filtered]);

  /* =======================
     Chart Data (Dynamic)
  ======================= */
  const dailyTrend = useMemo(() => {
    const map = new Map<
      string,
      { day: string; income: number; expense: number; net: number }
    >();

    for (const t of filtered) {
      const d = new Date(t.createdAt);
      const key = dayKeyUTC(d);

      if (!map.has(key)) {
        map.set(key, { day: key, income: 0, expense: 0, net: 0 });
      }

      const row = map.get(key)!;
      const amt = toNumber(t.amount);

      if (t.type === "INCOME") row.income += amt;
      else row.expense += amt;

      row.net = row.income - row.expense;
    }

    return Array.from(map.values()).sort((a, b) =>
      a.day.localeCompare(b.day)
    );
  }, [filtered]);

  const subtitle =
    month === "ALL" && year === "ALL"
      ? "All time"
      : month === "ALL"
      ? `${year}`
      : `${monthsList()[month]} ${year}`;

  const typeOptions = [
    { value: "INCOME", label: "Income" },
    { value: "EXPENSE", label: "Expense" },
  ];

  /* =======================
     UI
  ======================= */
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
        <FilterBar
          title="Transactions"
          year={year}
          setYear={setYear}
          month={month}
          setMonth={setMonth}
          categories={categoryOptions}
          categoryId={categoryId}
          setCategoryId={setCategoryId}
          typeOptions={typeOptions}
          type={type}
          setType={setType}
          rightSlot={
            <div className="flex items-center gap-2">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search transactions…"
                className="w-56 rounded-xl border px-3 py-2 text-sm"
              />
              <span className="text-xs text-slate-600">
                {loading ? "Loading…" : subtitle}
              </span>
            </div>
          }
        />

        {/* Summary */}
        <div className="grid gap-4 lg:grid-cols-3">
          <SummaryCard label="Income" value={totals.income} />
          <SummaryCard label="Expense" value={totals.expense} />
          <SummaryCard label="Net" value={totals.net} />
        </div>

        {/* Chart */}
        <div className="rounded-3xl bg-white p-6 shadow">
          <h3 className="font-bold mb-4">Daily Net Trend</h3>
          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={dailyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" tickFormatter={(v) => v.slice(5)} />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="net" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Transactions */}
        <div className="rounded-3xl bg-white p-6 shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Transactions</h2>
            <button
              onClick={() => setOpen(true)}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-white font-semibold"
            >
              + Add Transaction
            </button>
                    {/* Modal */}
        <Modal open={open} onClose={() => setOpen(false)} title="Add Transaction">
          <AddTransactionForm
            onSuccess={async () => {
              setOpen(false);
              await loadTransactions();
            }}
          />
        </Modal>
          </div>

          {filtered.length === 0 && !loading ? (
            <p className="py-10 text-center text-slate-500">
              No transactions found.
            </p>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase text-slate-500">
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th className="text-right">Amount</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map((t) => (
                  <tr key={t.id}>
                    <td>
                      {new Date(t.createdAt).toLocaleDateString("en-CA")}
                    </td>
                    <td>{t.description || "—"}</td>
                    <td>{t.category?.name || "—"}</td>
                    <td>{t.type}</td>
                    <td className="text-right font-bold">
                      {formatCurrency(toNumber(t.amount))}
                    </td>
                    <td>
                        <button
  onClick={() => {
    setEditingTx(t); // store tx in state
    setOpen(true);
  }}
  className="text-blue-600 hover:underline text-sm font-semibold"
>
  Edit
</button>
<Modal open={!!editingTx} onClose={() => setEditingTx(null)} title="Edit Transaction">
{editingTx && (
  <EditTransactionForm
    transaction={editingTx}
    onSuccess={async () => {
      setEditingTx(null);
      await loadTransactions();
    }}
  />
)}

</Modal>



                      <button
                        onClick={() => deleteTransaction(t.id)}
                        className="text-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>


      </div>
    </div>
  );
}

/* =======================
   Summary Card
======================= */
function SummaryCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-black">
        {formatCurrency(value)}
      </p>
    </div>
  );
}
function setDate(arg0: string) {
    throw new Error("Function not implemented.");
}

