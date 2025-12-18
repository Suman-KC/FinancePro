"use client";

import React from "react";

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  accent = "from-indigo-500/20 to-sky-500/10",
}: {
  title: string;
  value: string;
  subtitle?: string;
  icon?: React.ReactNode;
  accent?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/70 shadow-xl backdrop-blur-xl">
      <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />
      <div className="relative p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-600">{title}</p>
            <p className="mt-2 text-2xl md:text-3xl font-black tracking-tight text-slate-900">
              {value}
            </p>
            {subtitle ? (
              <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
            ) : null}
          </div>
          {icon ? (
            <div className="rounded-2xl border border-white/40 bg-white/60 p-3 shadow">
              {icon}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
