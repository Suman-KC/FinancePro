"use client";

import { FaUserCircle } from "react-icons/fa";
import React, { useEffect, useMemo, useState } from "react";
import FilterBar from "../../components/ui/FilterBar";
import StatCard from "../../components/ui/StatsCard";
import { monthsList } from "@/lib/date";
import { formatCompact, formatCurrency, toNumber } from "@/lib/money";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import { useSession } from "next-auth/react";

/* =======================
   TYPES
======================= */
type Category = {
  id: number;
  name: string;
  type: "INCOME" | "EXPENSE";
};

type Tx = {
  id: number;
  amount: any;
  type: "INCOME" | "EXPENSE";
  createdAt: string;
  description?: string | null;
  category?: Category;
  categoryId: number;
};

/* =======================
   PAGE
======================= */
export default function UserDashboard() {
  const [transactions, setTransactions] = useState<Tx[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const [year, setYear] = useState<number | "ALL">("ALL");
  const [month, setMonth] = useState<number | "ALL">("ALL");
  const [type, setType] = useState<"INCOME" | "EXPENSE" | "ALL">("ALL");
  const [categoryId, setCategoryId] = useState<string>("ALL");

  /* =======================
     FETCH DATA
  ======================= */
  useEffect(() => {
    const run = async () => {
      setLoading(true);
      try {
        const [txRes, catRes] = await Promise.all([
          fetch("/api/transactions", { cache: "no-store" }),
          fetch("/api/categories", { cache: "no-store" }),
        ]);

        const tx = await txRes.json();
        const cats = await catRes.json();

        setTransactions(Array.isArray(tx) ? tx : []);
        setCategories(Array.isArray(cats) ? cats : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    run();
  }, []);

  /* =======================
     OPTIONS (❗ FIXED)
  ======================= */
  const categoryOptions = useMemo(
    () => categories.map((c) => ({ value: String(c.id), label: c.name })),
    [categories]
  );

  const typeOptions: { value: "INCOME" | "EXPENSE"; label: string }[] = [
    { value: "INCOME", label: "Income" },
    { value: "EXPENSE", label: "Expense" },
  ];

  /* =======================
     FILTERED DATA
  ======================= */
  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const d = new Date(t.createdAt);

      if (year !== "ALL" && d.getFullYear() !== year) return false;
      if (month !== "ALL" && d.getMonth() !== month) return false;
      if (type !== "ALL" && t.type !== type) return false;
      if (categoryId !== "ALL" && String(t.categoryId) !== categoryId)
        return false;

      return true;
    });
  }, [transactions, year, month, type, categoryId]);

  /* =======================
     TOTALS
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
      txCount: filtered.length,
    };
  }, [filtered]);

  /* =======================
     CASHFLOW TREND
  ======================= */
  const cashflowTrend = useMemo(() => {
    const months = monthsList();
    const map = new Map<
      number,
      { m: string; income: number; expense: number; net: number }
    >();

    for (let i = 0; i < 12; i++) {
      map.set(i, { m: months[i], income: 0, expense: 0, net: 0 });
    }

    const sourceTx =
      year === "ALL"
        ? transactions
        : transactions.filter(
            (t) => new Date(t.createdAt).getFullYear() === year
          );

    for (const t of sourceTx) {
      const d = new Date(t.createdAt);
      const idx = d.getMonth();
      const row = map.get(idx)!;
      const amt = toNumber(t.amount);

      if (t.type === "INCOME") row.income += amt;
      else row.expense += amt;

      row.net = row.income - row.expense;
    }

    return Array.from(map.values());
  }, [transactions, year]);

  /* =======================
     CATEGORY PIE
  ======================= */
  const byCategory = useMemo(() => {
    const map = new Map<string, number>();

    for (const t of filtered) {
      const name = t.category?.name || `Category #${t.categoryId}`;
      map.set(name, (map.get(name) || 0) + toNumber(t.amount));
    }

    return Array.from(map.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [filtered]);

  const subtitle =
    year === "ALL"
      ? "All time"
      : month === "ALL"
      ? `${year} (all months)`
      : `${monthsList()[month]} ${year}`;

  /* =======================
     UI
  ======================= */
   const { data: session, status } = useSession();
  const name = session?.user?.name;
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg">
      <FaUserCircle className="text-5xl opacity-90" />

      <div>
        <p className="text-sm uppercase tracking-wide opacity-80">
          Welcome back
        </p>
        <h1 className="text-2xl font-bold">
          {name || "User"} 👋
        </h1>
      </div>
    </div>
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-6 md:py-10 space-y-6">
        <FilterBar
          title="Dashboard"
          year={year}
          setYear={setYear}
          month={month}
          setMonth={setMonth}
          typeOptions={typeOptions}
          type={type}
          setType={setType}
          categories={categoryOptions}
          categoryId={categoryId}
          setCategoryId={setCategoryId}
          rightSlot={
            <span className="rounded-2xl border bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm">
              {loading ? "Loading…" : subtitle}
            </span>
          }
        />

        {/* STATS */}
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard title="Total Income" value={formatCompact(totals.income)} />
          <StatCard title="Total Expense" value={formatCompact(totals.expense)} />
          <StatCard title="Net" value={formatCompact(totals.net)} />
          <StatCard title="Transactions" value={`${totals.txCount}`} />
        </div>

        {/* CHARTS */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* CASHFLOW */}
          <div className="rounded-3xl border bg-white/70 p-6 shadow-xl backdrop-blur-xl">
            <h3 className="text-lg font-black mb-4">Cashflow Trend</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cashflowTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="m" />
                  <YAxis />
                  <Tooltip />
                  <Area dataKey="income" stroke="#10b981" fillOpacity={0.2} />
                  <Area dataKey="expense" stroke="#f43f5e" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* CATEGORY */}
          <div className="rounded-3xl border bg-white/70 p-6 shadow-xl backdrop-blur-xl">
            <h3 className="text-lg font-black mb-4">Category Breakdown</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip />
                  <Legend />
                  <Pie
                    data={byCategory}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={95}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* INSIGHTS */}
        <div className="rounded-3xl border bg-white/70 p-6 shadow-xl backdrop-blur-xl">
          <h3 className="text-lg font-black mb-4">Smart Insights</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border p-4">
              <p className="text-xs text-slate-600">Biggest category</p>
              <p className="font-bold">{byCategory[0]?.name || "—"}</p>
            </div>
            <div className="rounded-xl border p-4">
              <p className="text-xs text-slate-600">Spending ratio</p>
              <p className="font-bold">
                {totals.income > 0
                  ? `${Math.round(
                      (totals.expense / totals.income) * 100
                    )}%`
                  : "—"}
              </p>
            </div>
            <div className="rounded-xl border p-4">
              <p className="text-xs text-slate-600">Net status</p>
              <p className="font-bold">
                {totals.net >= 0 ? "Profit ✅" : "Loss ⚠️"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
