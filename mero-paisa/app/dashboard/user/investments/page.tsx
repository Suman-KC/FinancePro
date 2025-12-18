"use client";

import React, { useEffect, useMemo, useState } from "react";
import FilterBar from "../../../components/ui/FilterBar";
import { formatCurrency, toNumber } from "@/lib/money";
import { monthsList } from "@/lib/date";
import {
  ResponsiveContainer,
  AreaChart, Area,
  CartesianGrid, XAxis, YAxis, Tooltip,
  PieChart, Pie, Legend,
} from "recharts";

type InvestmentType = "STOCK" | "CRYPTO" | "MUTUAL_FUND" | "FIXED_DEPOSIT" | "REAL_ESTATE";
type Action = "BUY" | "SELL";

type InvestmentRecord = {
  id: number;
  amount: any;
  units?: any;
  price?: any;
  action: Action;
  createdAt: string;
  investmentId: number;
};

type Investment = {
  id: number;
  name: string;
  type: InvestmentType;
  records: InvestmentRecord[];
};

function monthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function InvestmentsPage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState<number | "ALL">(now.getMonth());
  const [invType, setInvType] = useState<string>("ALL");

  const [investments, setInvestments] = useState<Investment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/investments", { cache: "no-store" });
        const data = await res.json();
        setInvestments(Array.isArray(data) ? data : []);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const typeOptions = [
    { value: "STOCK", label: "Stock" },
    { value: "CRYPTO", label: "Crypto" },
    { value: "MUTUAL_FUND", label: "Mutual Fund" },
    { value: "FIXED_DEPOSIT", label: "Fixed Deposit" },
    { value: "REAL_ESTATE", label: "Real Estate" },
  ];

  const filteredInvestments = useMemo(() => {
    return investments.filter((i) => (invType === "ALL" ? true : i.type === invType));
  }, [investments, invType]);

  const filteredRecords = useMemo(() => {
    const recs: (InvestmentRecord & { invName: string; invType: InvestmentType })[] = [];
    for (const inv of filteredInvestments) {
      for (const r of inv.records || []) {
        const d = new Date(r.createdAt);
        if (d.getFullYear() !== year) continue;
        if (month !== "ALL" && d.getMonth() !== month) continue;
        recs.push({ ...r, invName: inv.name, invType: inv.type });
      }
    }
    return recs.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }, [filteredInvestments, year, month]);

  // Simple “Net Invested” trend: BUY adds, SELL subtracts by amount
  const monthlyTrend = useMemo(() => {
    const map = new Map<string, { m: string; netInvested: number }>();
    for (const r of filteredRecords) {
      const key = monthKey(new Date(r.createdAt));
      if (!map.has(key)) map.set(key, { m: key, netInvested: 0 });
      const row = map.get(key)!;
      const amt = toNumber(r.amount);
      row.netInvested += r.action === "BUY" ? amt : -amt;
    }
    return Array.from(map.values()).sort((a, b) => a.m.localeCompare(b.m));
  }, [filteredRecords]);

  const allocation = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of filteredRecords) {
      const key = r.invType;
      const amt = toNumber(r.amount);
      const signed = r.action === "BUY" ? amt : -amt;
      map.set(key, (map.get(key) || 0) + signed);
    }
    return Array.from(map.entries())
      .map(([name, value]) => ({ name, value: Math.max(0, value) }))
      .sort((a, b) => b.value - a.value);
  }, [filteredRecords]);

  const netInvested = useMemo(() => {
    return filteredRecords.reduce((sum, r) => {
      const amt = toNumber(r.amount);
      return sum + (r.action === "BUY" ? amt : -amt);
    }, 0);
  }, [filteredRecords]);

  const subtitle =
    month === "ALL"
      ? `${year} (all months)`
      : `${monthsList()[month]} ${year}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-6 md:py-10 space-y-5 md:space-y-6">
        <FilterBar
          title="Investments"
          year={year}
          setYear={setYear}
          month={month}
          setMonth={setMonth}
          typeOptions={typeOptions}
          type={invType}
          setType={setInvType}
          rightSlot={
            <span className="rounded-2xl border bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm">
              {loading ? "Loading…" : subtitle}
            </span>
          }
        />

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border bg-white/70 p-5 shadow-xl backdrop-blur-xl">
            <p className="text-xs font-semibold text-slate-600">Net Invested</p>
            <p className="mt-2 text-2xl font-black text-slate-900">{formatCurrency(netInvested)}</p>
            <p className="text-xs text-slate-600">BUY − SELL (in selected range)</p>
          </div>

          <div className="rounded-3xl border bg-white/70 p-5 shadow-xl backdrop-blur-xl">
            <p className="text-xs font-semibold text-slate-600">Records</p>
            <p className="mt-2 text-2xl font-black text-slate-900">{filteredRecords.length}</p>
            <p className="text-xs text-slate-600">Trades/entries in range</p>
          </div>

          <div className="rounded-3xl border bg-white/70 p-5 shadow-xl backdrop-blur-xl">
            <p className="text-xs font-semibold text-slate-600">Holdings Types</p>
            <p className="mt-2 text-2xl font-black text-slate-900">{allocation.length}</p>
            <p className="text-xs text-slate-600">Types with positive net invested</p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border bg-white/70 shadow-xl backdrop-blur-xl p-4 md:p-6">
            <h3 className="text-lg font-black text-slate-900">Net Invested Trend</h3>
            <p className="text-xs text-slate-600">Monthly net flow (BUY − SELL)</p>

            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrend}>
                  <defs>
                    <linearGradient id="gInvest" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(99 102 241)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="rgb(99 102 241)" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="m" tickFormatter={(v) => v.slice(5)} />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="netInvested" stroke="rgb(99 102 241)" fill="url(#gInvest)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border bg-white/70 shadow-xl backdrop-blur-xl p-4 md:p-6">
            <h3 className="text-lg font-black text-slate-900">Allocation</h3>
            <p className="text-xs text-slate-600">Where your money is flowing</p>

            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip />
                  <Legend />
                  <Pie data={allocation} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={4} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border bg-white/70 shadow-xl backdrop-blur-xl p-4 md:p-6">
          <h3 className="text-lg font-black text-slate-900">Investment Activity</h3>
          <p className="text-xs text-slate-600">Latest records (BUY/SELL)</p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3">Date</th>
                  <th>Investment</th>
                  <th>Type</th>
                  <th>Action</th>
                  <th className="text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredRecords
                  .slice()
                  .reverse()
                  .slice(0, 40)
                  .map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/70">
                      <td className="py-3 font-semibold text-slate-700">
                        {new Date(r.createdAt).toLocaleDateString("en-CA")}
                      </td>
                      <td className="text-slate-700">{r.invName}</td>
                      <td className="text-slate-700">{r.invType}</td>
                      <td className="text-slate-700">{r.action}</td>
                      <td className="text-right font-black text-slate-900">
                        {formatCurrency(toNumber(r.amount))}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>

            {filteredRecords.length === 0 ? (
              <p className="mt-3 text-xs text-slate-600">No investment records found for this filter.</p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
