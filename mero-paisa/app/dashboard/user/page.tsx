"use client";

import React, { useEffect, useMemo, useState } from "react";
import FilterBar from "../../components/ui/FilterBar";
import StatCard  from "../../components/ui/StatsCard";
import { monthsList } from "@/lib/date";
import { formatCompact, formatCurrency, toNumber } from "@/lib/money";
import {
  ResponsiveContainer,
  AreaChart, Area,
  CartesianGrid, XAxis, YAxis, Tooltip,
  PieChart, Pie, Legend,
  BarChart, Bar,
} from "recharts";

type Category = { id: number; name: string; type: "INCOME" | "EXPENSE" };
type Tx = {
  id: number;
  amount: any;
  type: "INCOME" | "EXPENSE";
  createdAt: string;
  description?: string | null;
  category?: Category;
  categoryId: number;
};

function monthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function UserDashboard() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState<number | "ALL">(now.getMonth());
  const [categoryId, setCategoryId] = useState<string>("ALL");
  const [type, setType] = useState<string>("ALL");

  const [transactions, setTransactions] = useState<Tx[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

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
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const categoryOptions = useMemo(
    () => categories.map((c) => ({ value: String(c.id), label: c.name })),
    [categories]
  );

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const d = new Date(t.createdAt);
      if (d.getFullYear() !== year) return false;
      if (month !== "ALL" && d.getMonth() !== month) return false;
      if (type !== "ALL" && t.type !== type) return false;
      if (categoryId !== "ALL" && String(t.categoryId) !== categoryId) return false;
      return true;
    });
  }, [transactions, year, month, type, categoryId]);

  const totals = useMemo(() => {
    let income = 0, expense = 0;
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

  // Trend: monthly cashflow for selected year (ignores month filter to show whole year vibe)
  const cashflowTrend = useMemo(() => {
    const months = monthsList();
    const map = new Map<number, { m: string; income: number; expense: number; net: number }>();
    for (let i = 0; i < 12; i++) map.set(i, { m: months[i], income: 0, expense: 0, net: 0 });

    const yearTx = transactions.filter((t) => new Date(t.createdAt).getFullYear() === year);

    for (const t of yearTx) {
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

  const topBars = useMemo(() => {
    // show income vs expense bars for current filter scope
    return [
      { name: "Income", value: totals.income },
      { name: "Expense", value: totals.expense },
      { name: "Net", value: totals.net },
    ];
  }, [totals]);

  const typeOptions = [
    { value: "INCOME", label: "Income" },
    { value: "EXPENSE", label: "Expense" },
  ];

  const subtitle =
    month === "ALL"
      ? `${year} (all months)`
      : `${monthsList()[month]} ${year}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-6 md:py-10 space-y-5 md:space-y-6">
        <FilterBar
          title="Dashboard"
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
            <span className="rounded-2xl border bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm">
              {loading ? "Loading…" : subtitle}
            </span>
          }
        />

        <div className="grid gap-3 md:gap-5 md:grid-cols-4">
          <StatCard
            title="Total Income"
            value={formatCompact(totals.income)}
            subtitle="Filtered range"
            accent="from-emerald-500/20 to-teal-500/10"
          />
          <StatCard
            title="Total Expense"
            value={formatCompact(totals.expense)}
            subtitle="Filtered range"
            accent="from-rose-500/20 to-orange-500/10"
          />
          <StatCard
            title="Net (Profit/Loss)"
            value={formatCompact(totals.net)}
            subtitle={totals.net >= 0 ? "Profit" : "Loss"}
            accent={totals.net >= 0 ? "from-sky-500/20 to-indigo-500/10" : "from-red-500/20 to-fuchsia-500/10"}
          />
          <StatCard
            title="Transactions"
            value={`${totals.txCount}`}
            subtitle="Count in range"
            accent="from-violet-500/20 to-indigo-500/10"
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border bg-white/70 shadow-xl backdrop-blur-xl p-4 md:p-6">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-900">Cashflow Trend</h3>
                <p className="text-xs text-slate-600">Income vs Expense across {year}</p>
              </div>
              <div className="text-xs font-semibold text-slate-700">
                Net: {formatCurrency(cashflowTrend.reduce((a, r) => a + r.net, 0))}
              </div>
            </div>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={cashflowTrend} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="gIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(16 185 129)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="rgb(16 185 129)" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="gExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(244 63 94)" stopOpacity={0.30} />
                      <stop offset="100%" stopColor="rgb(244 63 94)" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="m" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="income" stroke="rgb(16 185 129)" fill="url(#gIncome)" />
                  <Area type="monotone" dataKey="expense" stroke="rgb(244 63 94)" fill="url(#gExpense)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border bg-white/70 shadow-xl backdrop-blur-xl p-4 md:p-6">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-900">Category Breakdown</h3>
                <p className="text-xs text-slate-600">Top categories in selected filter</p>
              </div>
              <div className="text-xs font-semibold text-slate-700">
                Total: {formatCurrency(totals.income + totals.expense)}
              </div>
            </div>

            <div className="mt-4 h-72">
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
                    paddingAngle={4}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 h-28">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topBars}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border bg-white/70 shadow-xl backdrop-blur-xl p-4 md:p-6">
          <div className="flex items-end justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-900">Smart Insights</h3>
              <p className="text-xs text-slate-600">Quick highlights from your filtered data</p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold text-slate-600">Biggest category</p>
              <p className="mt-2 text-base font-black text-slate-900">
                {byCategory[0]?.name || "—"}
              </p>
              <p className="text-xs text-slate-600">
                {byCategory[0] ? formatCurrency(byCategory[0].value) : "No data yet"}
              </p>
            </div>

            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold text-slate-600">Spending ratio</p>
              <p className="mt-2 text-base font-black text-slate-900">
                {totals.income > 0 ? `${Math.round((totals.expense / totals.income) * 100)}%` : "—"}
              </p>
              <p className="text-xs text-slate-600">Expense compared to income</p>
            </div>

            <div className="rounded-2xl border bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold text-slate-600">Net status</p>
              <p className="mt-2 text-base font-black text-slate-900">
                {totals.net >= 0 ? "Profit zone ✅" : "Loss zone ⚠️"}
              </p>
              <p className="text-xs text-slate-600">Based on current filters</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
