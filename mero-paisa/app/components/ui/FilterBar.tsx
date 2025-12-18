"use client";

import React from "react";
import { monthsList, yearsRange } from "@/lib/date";

type Option = { value: string; label: string };

export default function FilterBar({
  title,
  year,
  setYear,
  month,
  setMonth,
  categories,
  categoryId,
  setCategoryId,
  typeOptions,
  type,
  setType,
  rightSlot,
}: {
  title: string;
  year: number;
  setYear: (y: number) => void;
  month: number | "ALL";
  setMonth: (m: number | "ALL") => void;
  categories?: Option[];
  categoryId?: string;
  setCategoryId?: (v: string) => void;
  typeOptions?: Option[];
  type?: string;
  setType?: (v: string) => void;
  rightSlot?: React.ReactNode;
}) {
  const months = monthsList();
  const years = yearsRange(new Date().getFullYear(), 6, 1);

  return (
    <div className="rounded-3xl border bg-white/70 p-4 md:p-5 shadow-xl backdrop-blur-xl">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg md:text-xl font-black text-slate-900">{title}</h2>
          <p className="text-xs text-slate-600">Filter by time + category. Charts update instantly.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={String(year)}
            onChange={(e) => setYear(Number(e.target.value))}
            className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm"
          >
            {years.map((y) => (
              <option key={y} value={String(y)}>{y}</option>
            ))}
          </select>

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
              <option key={m} value={String(idx)}>{m}</option>
            ))}
          </select>

          {typeOptions && setType ? (
            <select
              value={type || "ALL"}
              onChange={(e) => setType(e.target.value)}
              className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm"
            >
              <option value="ALL">All types</option>
              {typeOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          ) : null}

          {categories && setCategoryId ? (
            <select
              value={categoryId || "ALL"}
              onChange={(e) => setCategoryId(e.target.value)}
              className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm"
            >
              <option value="ALL">All categories</option>
              {categories.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          ) : null}

          {rightSlot}
        </div>
      </div>
    </div>
  );
}
