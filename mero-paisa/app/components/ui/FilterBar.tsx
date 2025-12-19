"use client";

import React from "react";
import { monthsList, yearsRange } from "@/lib/date";

/* =======================
   SHARED FILTER TYPES
======================= */
export type YearFilter = number | "ALL";
export type MonthFilter = number | "ALL";

/**
 * Generic option type
 * T = domain-specific string union
 */
export type Option<T extends string = string> = {
  value: T;
  label: string;
};

interface FilterBarProps<TType extends string = string> {
  title: string;

  year: YearFilter;
  setYear: (y: YearFilter) => void;

  month: MonthFilter;
  setMonth: (m: MonthFilter) => void;

  typeOptions?: Option<TType>[];
  type?: TType;
  setType?: (v: TType) => void;

  categories?: Option[];
  categoryId?: string;
  setCategoryId?: (v: string) => void;

  rightSlot?: React.ReactNode;
}

export default function FilterBar<TType extends string = string>({
  title,
  year,
  setYear,
  month,
  setMonth,
  typeOptions,
  type,
  setType,
  categories,
  categoryId,
  setCategoryId,
  rightSlot,
}: FilterBarProps<TType>) {
  const months = monthsList();
  const years = yearsRange(new Date().getFullYear(), 6, 1);

  return (
    <div className="rounded-3xl border bg-white/70 p-4 md:p-5 shadow-xl backdrop-blur-xl">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg md:text-xl font-black text-slate-900">
            {title}
          </h2>
          <p className="text-xs text-slate-600">
            Filter by time + category. Charts update instantly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* YEAR */}
          <select
            value={year === "ALL" ? "ALL" : String(year)}
            onChange={(e) =>
              setYear(e.target.value === "ALL" ? "ALL" : Number(e.target.value))
            }
            className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold"
          >
            <option value="ALL">All years</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>

          {/* MONTH */}
          <select
            value={month === "ALL" ? "ALL" : String(month)}
            onChange={(e) =>
              setMonth(
                e.target.value === "ALL"
                  ? "ALL"
                  : Number(e.target.value)
              )
            }
            className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold"
          >
            <option value="ALL">All months</option>
            {months.map((m, idx) => (
              <option key={m} value={String(idx)}>
                {m}
              </option>
            ))}
          </select>

          {/* TYPE (GENERIC) */}
          {typeOptions && setType && (
            <select
              value={type ?? "ALL"}
              onChange={(e) => setType(e.target.value as TType)}
              className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold"
            >
              <option value="ALL">All types</option>
              {typeOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          )}

          {/* CATEGORY */}
          {categories && setCategoryId && (
            <select
              value={categoryId ?? "ALL"}
              onChange={(e) => setCategoryId(e.target.value)}
              className="rounded-2xl border bg-white px-3 py-2 text-sm font-semibold"
            >
              <option value="ALL">All categories</option>
              {categories.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          )}

          {rightSlot}
        </div>
      </div>
    </div>
  );
}
