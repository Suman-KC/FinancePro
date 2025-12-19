"use client";

import React, { useEffect, useMemo, useState } from "react";
import FilterBar, {
  YearFilter,
  MonthFilter,
  Option,
} from "../../../components/ui/FilterBar";
import { formatCurrency, toNumber } from "@/lib/money";
import { monthsList } from "@/lib/date";

import AddInvestmentRecordModal from "../../../components/investments/AddInvestmentRecordModal";
import EditInvestmentRecordModal from "../../../components/investments/EditInvestmentRecordModal";
import DeleteInvestmentRecordModal from "../../../components/investments/DeleteInvestmentRecordModal";
import AddInvestmentModal from "../../../components/investments/AddInvestmentModal";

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
} from "recharts";

/* =======================
   DOMAIN TYPES
======================= */
type InvestmentType =
  | "STOCK"
  | "CRYPTO"
  | "MUTUAL_FUND"
  | "FIXED_DEPOSIT"
  | "REAL_ESTATE";

type InvestmentTypeFilter = InvestmentType | "ALL";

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

/* =======================
   UI HELPERS
======================= */
const actionPill = (action: Action) =>
  action === "BUY"
    ? "bg-emerald-100 text-emerald-700"
    : "bg-rose-100 text-rose-700";

const typeBadge = (type: InvestmentType) => {
  const map: Record<InvestmentType, string> = {
    STOCK: "bg-indigo-100 text-indigo-700",
    CRYPTO: "bg-amber-100 text-amber-700",
    MUTUAL_FUND: "bg-sky-100 text-sky-700",
    FIXED_DEPOSIT: "bg-emerald-100 text-emerald-700",
    REAL_ESTATE: "bg-purple-100 text-purple-700",
  };
  return map[type];
};

function monthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

/* =======================
   PAGE
======================= */
export default function InvestmentsPage() {
  const [year, setYear] = useState<YearFilter>("ALL");
  const [month, setMonth] = useState<MonthFilter>("ALL");
  const [invType, setInvType] =
    useState<InvestmentTypeFilter>("ALL");

  const [investments, setInvestments] = useState<Investment[]>([]);
  const [loading, setLoading] = useState(true);

  // modal states
  const [openAddInvestment, setOpenAddInvestment] = useState(false);
  const [openAddRecord, setOpenAddRecord] = useState(false);
  const [openEditRecord, setOpenEditRecord] = useState(false);
  const [openDeleteRecord, setOpenDeleteRecord] = useState(false);

  const [selectedInvestmentId, setSelectedInvestmentId] =
    useState<number | null>(null);
  const [selectedRecordId, setSelectedRecordId] =
    useState<number | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);

  /* =======================
     FETCH DATA
  ======================= */
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/investments", { cache: "no-store" });
      const data = await res.json();
      setInvestments(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* =======================
     FILTER OPTIONS
  ======================= */
  const typeOptions: Option<InvestmentType>[] = [
    { value: "STOCK", label: "Stock" },
    { value: "CRYPTO", label: "Crypto" },
    { value: "MUTUAL_FUND", label: "Mutual Fund" },
    { value: "FIXED_DEPOSIT", label: "Fixed Deposit" },
    { value: "REAL_ESTATE", label: "Real Estate" },
  ];

  /* =======================
     FILTERING
  ======================= */
  const filteredInvestments = useMemo(() => {
    return investments.filter((i) =>
      invType === "ALL" ? true : i.type === invType
    );
  }, [investments, invType]);

  const filteredRecords = useMemo(() => {
    const recs: (InvestmentRecord & {
      invName: string;
      invType: InvestmentType;
    })[] = [];

    for (const inv of filteredInvestments) {
      for (const r of inv.records || []) {
        const d = new Date(r.createdAt);

        if (year !== "ALL" && d.getFullYear() !== year) continue;
        if (month !== "ALL" && d.getMonth() !== month) continue;

        recs.push({
          ...r,
          invName: inv.name,
          invType: inv.type,
        });
      }
    }

    return recs.sort(
      (a, b) =>
        new Date(a.createdAt).getTime() -
        new Date(b.createdAt).getTime()
    );
  }, [filteredInvestments, year, month]);

  /* =======================
     CHART DATA
  ======================= */
  const monthlyTrend = useMemo(() => {
    const map = new Map<string, { m: string; netInvested: number }>();

    for (const r of filteredRecords) {
      const key = monthKey(new Date(r.createdAt));
      if (!map.has(key)) map.set(key, { m: key, netInvested: 0 });

      const amt = toNumber(r.amount);
      map.get(key)!.netInvested += r.action === "BUY" ? amt : -amt;
    }

    return Array.from(map.values()).sort((a, b) =>
      a.m.localeCompare(b.m)
    );
  }, [filteredRecords]);

  const allocation = useMemo(() => {
    const map = new Map<InvestmentType, number>();

    for (const r of filteredRecords) {
      const amt = toNumber(r.amount);
      const signed = r.action === "BUY" ? amt : -amt;
      map.set(r.invType, (map.get(r.invType) || 0) + signed);
    }

    return Array.from(map.entries()).map(([name, value]) => ({
      name,
      value: Math.max(0, value),
    }));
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

  /* =======================
     RENDER
  ======================= */
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-6 space-y-6">
        <FilterBar<InvestmentTypeFilter>
          title="Investments"
          year={year}
          setYear={setYear}
          month={month}
          setMonth={setMonth}
          typeOptions={typeOptions}
          type={invType}
          setType={setInvType}
          rightSlot={
            <span className="rounded-2xl border bg-white px-3 py-2 text-xs font-semibold">
              {loading ? "Loading…" : subtitle}
            </span>
          }
        />

        {/* STATS */}
        <div className="grid gap-4 md:grid-cols-3">
          <Stat label="Net Invested" value={formatCurrency(netInvested)} />
          <Stat label="Records" value={filteredRecords.length} />
          <Stat label="Holding Types" value={allocation.length} />
        </div>

        {/* CHARTS */}
        <div className="grid gap-5 lg:grid-cols-2">
          <ChartCard title="Net Invested Trend">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="m" tickFormatter={(v) => v.slice(5)} />
                <YAxis />
                <Tooltip />
                <Area dataKey="netInvested" stroke="#6366f1" fill="#c7d2fe" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Allocation">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip />
                <Legend />
                <Pie
                  data={allocation}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={95}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* ACTIONS */}
        <div 
          className="flex items-center justify-left">
          <p className="text-sm font-semibold text-blue-900 pr-5">Plz add investment type before adding any investment records</p>
        <button
          onClick={() => setOpenAddInvestment(true)}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-black text-white hover:bg-indigo-500"
        >
          + Add Investment Type
        </button>
</div>
        {/* TABLE */}
        <div className="rounded-3xl border bg-white shadow-lg overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div>
              <h3 className="text-lg font-black">Investment Activity</h3>
              <p className="text-xs text-slate-500">
                BUY / SELL transactions
              </p>
            </div>

            <button
              onClick={() => setOpenAddRecord(true)}
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800"
            >
              + Add Record
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-left">Investment</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-left">Action</th>
                  <th className="px-6 py-3 text-right">Amount</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filteredRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4 font-medium">
                      {new Date(r.createdAt).toLocaleDateString("en-CA")}
                    </td>

                    <td className="px-6 py-4 font-semibold">
                      {r.invName}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${typeBadge(
                          r.invType
                        )}`}
                      >
                        {r.invType}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${actionPill(
                          r.action
                        )}`}
                      >
                        {r.action}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right font-black">
                      {formatCurrency(toNumber(r.amount))}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => {
                            setSelectedRecord({
                              ...r,
                              amount: Number(r.amount),
                            });
                            setOpenEditRecord(true);
                          }}
                          className="rounded-lg border px-3 py-1 text-xs font-bold text-blue-600 hover:bg-blue-50"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => {
                            setSelectedRecordId(r.id);
                            setOpenDeleteRecord(true);
                          }}
                          className="rounded-lg border px-3 py-1 text-xs font-bold text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredRecords.length === 0 && (
              <p className="p-6 text-sm text-slate-500">
                No investment records found.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* MODALS */}
      <AddInvestmentModal
        open={openAddInvestment}
        onClose={() => setOpenAddInvestment(false)}
        onSuccess={fetchData}
      />

      <AddInvestmentRecordModal
        open={openAddRecord}
        investments={investments.map((i) => ({
          id: i.id,
          name: i.name,
          type: i.type,
        }))}
        defaultInvestmentId={selectedInvestmentId}
        onClose={() => setOpenAddRecord(false)}
        onSuccess={fetchData}
      />

      <EditInvestmentRecordModal
        open={openEditRecord}
        record={selectedRecord}
        onClose={() => setOpenEditRecord(false)}
        onSuccess={fetchData}
      />

      <DeleteInvestmentRecordModal
        open={openDeleteRecord}
        recordId={selectedRecordId}
        onClose={() => setOpenDeleteRecord(false)}
        onSuccess={fetchData}
      />
    </div>
  );
}

/* =======================
   SMALL UI COMPONENTS
======================= */
function Stat({ label, value }: { label: string; value: any }) {
  return (
    <div className="rounded-3xl border bg-white p-5 shadow">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-black">{value}</p>
    </div>
  );
}

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="h-80 rounded-3xl border bg-white p-6 shadow">
      <h3 className="font-black">{title}</h3>
      <div className="mt-4 h-64">{children}</div>
    </div>
  );
}
