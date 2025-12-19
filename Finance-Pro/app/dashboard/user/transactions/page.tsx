"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Modal from "../../../components/ui/Modal";
import AddTransactionForm from "../../../components/ui/AddTransactionForm";
import EditTransactionForm from "../../../components/ui/EditTransactionForm";

import { formatCurrency, toNumber } from "@/lib/money";
import { monthsList } from "@/lib/date";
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
type Category = { id: number; name: string; type: "INCOME" | "EXPENSE" };
type YearFilter = number | "ALL";
type MonthFilter = number | "ALL";
type TxTypeFilter = "ALL" | "INCOME" | "EXPENSE";

/* =======================
   Helpers
======================= */
function dayKeyUTC(d: Date) {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(
    2,
    "0"
  )}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function buildYears(count = 7) {
  const y = new Date().getFullYear();
  return Array.from({ length: count }, (_, i) => y - i);
}

/* =======================
   Page
======================= */
export default function TransactionsPage() {
  const { status } = useSession();

  // Modals
  const [openAdd, setOpenAdd] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  // Filters
  const [year, setYear] = useState<YearFilter>("ALL");
  const [month, setMonth] = useState<MonthFilter>("ALL");
  const [categoryId, setCategoryId] = useState<string>("ALL");
  const [type, setType] = useState<TxTypeFilter>("ALL");
  const [q, setQ] = useState("");

  // Data
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Pagination
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  /* =======================
     Loaders
  ======================= */
  const loadTransactions = async () => {
    const res = await fetch("/api/transactions", {
      credentials: "include",
      cache: "no-store",
    });
    const data = await res.json();
    setTransactions(Array.isArray(data) ? data : []);
  };

  const loadCategories = async () => {
    const res = await fetch("/api/categories", {
      credentials: "include",
      cache: "no-store",
    });
    const data = await res.json();
    setCategories(Array.isArray(data) ? data : []);
  };

  const deleteTransaction = async (id: number) => {
    const ok = confirm("Delete this transaction?");
    if (!ok) return;

    const res = await fetch(`/api/transactions?id=${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (res.ok) {
      await loadTransactions();
    } else {
      alert("Failed to delete ❌");
    }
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
     Options
  ======================= */
  const months = monthsList();
  const years = useMemo(() => buildYears(8), []);

  const categoryOptions = useMemo(() => {
    return categories.map((c) => ({
      value: String(c.id),
      label: c.name,
    }));
  }, [categories]);

  const typeOptions: Array<{ value: TxTypeFilter; label: string }> = [
    { value: "INCOME", label: "Income" },
    { value: "EXPENSE", label: "Expense" },
  ];

  const subtitle = useMemo(() => {
    if (year === "ALL" && month === "ALL") return "All time";
    if (year !== "ALL" && month === "ALL") return `${year} (all months)`;
    if (year !== "ALL" && month !== "ALL") return `${months[month]} ${year}`;
    // year ALL + month specific is weird, but we support it:
    if (year === "ALL" && month !== "ALL") return `${months[month]} (all years)`;
    return "All time";
  }, [year, month, months]);

  /* =======================
     Filtered
  ======================= */
  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();

    return transactions.filter((t) => {
      const d = new Date(t.createdAt);
      const txYear = d.getUTCFullYear();
      const txMonth = d.getUTCMonth();

      if (year !== "ALL" && txYear !== year) return false;
      if (month !== "ALL" && txMonth !== month) return false;
      if (type !== "ALL" && t.type !== type) return false;

      // categoryId (string)
      if (categoryId !== "ALL" && String((t as any).categoryId) !== categoryId)
        return false;

      if (!query) return true;

      const text = [
        (t as any).description,
        (t as any).type,
        (t as any).amount,
        (t as any)?.category?.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return text.includes(query);
    });
  }, [transactions, year, month, type, categoryId, q]);

  // Reset to page 1 when filters/search change
  useEffect(() => {
    setPage(1);
  }, [year, month, type, categoryId, q]);

  /* =======================
     Totals (dynamic)
  ======================= */
  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;

    for (const t of filtered) {
      const amt = toNumber((t as any).amount);
      if (t.type === "INCOME") income += amt;
      else expense += amt;
    }

    return { income, expense, net: income - expense };
  }, [filtered]);

  /* =======================
     Chart data (dynamic)
  ======================= */
  const dailyTrend = useMemo(() => {
    const map = new Map<
      string,
      { day: string; income: number; expense: number; net: number }
    >();

    for (const t of filtered) {
      const d = new Date(t.createdAt);
      const key = dayKeyUTC(d);

      if (!map.has(key)) map.set(key, { day: key, income: 0, expense: 0, net: 0 });

      const row = map.get(key)!;
      const amt = toNumber((t as any).amount);

      if (t.type === "INCOME") row.income += amt;
      else row.expense += amt;

      row.net = row.income - row.expense;
    }

    return Array.from(map.values()).sort((a, b) => a.day.localeCompare(b.day));
  }, [filtered]);

  /* =======================
     Pagination
  ======================= */
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = clamp(page, 1, totalPages);

  const paged = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  useEffect(() => {
    if (page !== safePage) setPage(safePage);
  }, [safePage, page]);

  /* =======================
     UI
  ======================= */
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-6 md:py-10 space-y-6">
        {/* Local Filter Bar (Typed) */}
        <div className="rounded-3xl border bg-white/70 p-4 md:p-5 shadow-xl backdrop-blur-xl">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg md:text-xl font-black text-slate-900">
                Transactions
              </h2>
              <p className="text-xs text-slate-600">
                Filter by time + category. Charts update instantly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Year */}
              <select
                value={year === "ALL" ? "ALL" : String(year)}
                onChange={(e) => {
                  const v = e.target.value;
                  setYear(v === "ALL" ? "ALL" : Number(v));
                }}
                className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm"
              >
                <option value="ALL">All years</option>
                {years.map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>

              {/* Month */}
              <select
                value={month === "ALL" ? "ALL" : String(month)}
                onChange={(e) => {
                  const v = e.target.value;
                  setMonth(v === "ALL" ? "ALL" : Number(v));
                }}
                className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm"
              >
                <option value="ALL">All months</option>
                {months.map((m, idx) => (
                  <option key={m} value={String(idx)}>
                    {m}
                  </option>
                ))}
              </select>

              {/* Type */}
              <select
                value={type}
                onChange={(e) => setType(e.target.value as TxTypeFilter)}
                className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm"
              >
                <option value="ALL">All types</option>
                {typeOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>

              {/* Category */}
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm"
              >
                <option value="ALL">All categories</option>
                {categoryOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>

              {/* Search */}
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search transactions…"
                className="w-64 max-w-full rounded-2xl border bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm outline-none focus:ring-2 focus:ring-slate-200"
              />

              {/* Badge */}
              <span className="rounded-2xl border bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm">
                {loading ? "Loading…" : subtitle}
              </span>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="grid gap-4 lg:grid-cols-3">
          <SummaryCard label="Income" value={totals.income} tone="good" />
          <SummaryCard label="Expense" value={totals.expense} tone="bad" />
          <SummaryCard label="Net" value={totals.net} tone="neutral" />
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border bg-white/80 shadow-xl backdrop-blur-xl p-4 md:p-6"
        >
          <div className="flex items-end justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-900">Daily Net Trend</h3>
              <p className="text-xs text-slate-600">Net = Income − Expense</p>
            </div>
          </div>

          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" tickFormatter={(v) => String(v).slice(5)} />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="net" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Table Card */}
        <div className="p-6 border rounded-xl text-center text-blue-900 space-y-3">
  <p>
    Please open an account before adding transactions.
  </p>

  <Link href="/dashboard/user/myaccount">
    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
      Go to My Account
    </button>
  </Link>
</div>
        <div className="rounded-3xl border bg-white/80 shadow-xl backdrop-blur-xl p-4 md:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-black text-slate-900">Transactions</h3>
              <p className="text-xs text-slate-600">
                {loading ? "Loading…" : `${totalItems} items`}
              </p>
            </div>

            <button
              onClick={() => {
                setEditingTx(null);
                setOpenAdd(true);
              }}
              className="rounded-2xl bg-indigo-600 px-4 py-2 text-white font-semibold shadow-sm hover:bg-indigo-700 transition"
            >
              + Add Transaction
            </button>
          </div>

          {/* Pagination controls (top) */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-600">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1}
              </span>{" "}
              to{" "}
              <span className="font-semibold text-slate-900">
                {Math.min(safePage * pageSize, totalItems)}
              </span>{" "}
              of <span className="font-semibold text-slate-900">{totalItems}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600">Rows:</span>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="rounded-xl border bg-white px-2 py-1 text-sm"
              >
                {[5, 8, 10, 15, 20].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="mt-4 overflow-x-auto">
            {totalItems === 0 && !loading ? (
              <div className="py-10 text-center text-slate-500">
                No transactions found for selected filters.
              </div>
            ) : (
              <table className="w-full border-separate border-spacing-y-2 text-sm min-w-[820px]">
                <thead className="text-left text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-3 py-2">Date</th>
                    <th className="px-3 py-2">Description</th>
                    <th className="px-3 py-2">Category</th>
                    <th className="px-3 py-2">Type</th>
                    <th className="px-3 py-2 text-right">Amount</th>
                    <th className="px-3 py-2 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  <AnimatePresence initial={false}>
                    {paged.map((t) => (
                      <motion.tr
                        key={t.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="bg-slate-50 hover:bg-slate-100 rounded-xl"
                      >
                        <td className="px-3 py-3 font-medium text-slate-700">
                          {new Date(t.createdAt).toLocaleDateString("en-CA")}
                        </td>

                        <td className="px-3 py-3 text-slate-700">
                          {(t as any).description || "—"}
                        </td>

                        <td className="px-3 py-3">
                          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                            {(t as any)?.category?.name || "—"}
                          </span>
                        </td>

                        <td className="px-3 py-3">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              t.type === "INCOME"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-rose-50 text-rose-700"
                            }`}
                          >
                            {t.type}
                          </span>
                        </td>

                        <td className="px-3 py-3 text-right font-black text-slate-900">
                          {formatCurrency(toNumber((t as any).amount))}
                        </td>

                        <td className="px-3 py-3 text-center">
                          <div className="inline-flex items-center gap-3">
                            <button
                              onClick={() => {
                                setOpenAdd(false);
                                setEditingTx(t);
                              }}
                              className="text-blue-600 hover:underline font-semibold"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => deleteTransaction(t.id)}
                              className="text-red-600 hover:underline font-semibold"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            )}
          </div>

          {/* Pagination controls (bottom) */}
          <div className="mt-5">
            <Pagination
              page={safePage}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        </div>

        {/* Add Modal */}
        <Modal
          open={openAdd}
          onClose={() => setOpenAdd(false)}
          title="Add Transaction"
        >
          <AddTransactionForm
            onSuccess={async () => {
              setOpenAdd(false);
              await loadTransactions();
            }}
          />
        </Modal>

        {/* Edit Modal */}
        <Modal
          open={!!editingTx}
          onClose={() => {
            setEditingTx(null);
            setOpenAdd(false);
          }}
          title="Edit Transaction"
        >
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
      </div>
    </div>
  );
}

/* =======================
   UI Components
======================= */
function SummaryCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "good" | "bad" | "neutral";
}) {
  const toneClasses =
    tone === "good"
      ? "from-emerald-50 to-white"
      : tone === "bad"
      ? "from-rose-50 to-white"
      : "from-slate-50 to-white";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-3xl border bg-gradient-to-b ${toneClasses} p-5 shadow-xl`}
    >
      <p className="text-xs font-semibold text-slate-600">{label}</p>
      <p className="mt-2 text-2xl font-black text-slate-900">
        {formatCurrency(value)}
      </p>
    </motion.div>
  );
}

function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}) {
  const canPrev = page > 1;
  const canNext = page < totalPages;

  const pages = useMemo(() => {
    const windowSize = 5;
    const half = Math.floor(windowSize / 2);
    let start = Math.max(1, page - half);
    let end = Math.min(totalPages, start + windowSize - 1);
    start = Math.max(1, end - windowSize + 1);

    const arr: number[] = [];
    for (let i = start; i <= end; i++) arr.push(i);
    return arr;
  }, [page, totalPages]);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        disabled={!canPrev}
        onClick={() => onPageChange(page - 1)}
        className="rounded-xl border bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
      >
        Prev
      </button>

      {pages[0] > 1 ? (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="rounded-xl border bg-white px-3 py-2 text-sm font-semibold text-slate-700"
          >
            1
          </button>
          <span className="px-1 text-slate-400">…</span>
        </>
      ) : null}

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`rounded-xl border px-3 py-2 text-sm font-semibold ${
            p === page
              ? "bg-slate-900 text-white border-slate-900"
              : "bg-white text-slate-700"
          }`}
        >
          {p}
        </button>
      ))}

      {pages[pages.length - 1] < totalPages ? (
        <>
          <span className="px-1 text-slate-400">…</span>
          <button
            onClick={() => onPageChange(totalPages)}
            className="rounded-xl border bg-white px-3 py-2 text-sm font-semibold text-slate-700"
          >
            {totalPages}
          </button>
        </>
      ) : null}

      <button
        disabled={!canNext}
        onClick={() => onPageChange(page + 1)}
        className="rounded-xl border bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
