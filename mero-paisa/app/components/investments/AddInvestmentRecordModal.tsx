"use client";

import { useEffect, useMemo, useState } from "react";

type InvestmentType = "STOCK" | "CRYPTO" | "MUTUAL_FUND" | "FIXED_DEPOSIT" | "REAL_ESTATE";
type Action = "BUY" | "SELL";

type Investment = {
  id: number;
  name: string;
  type: InvestmentType;
};

export default function AddInvestmentRecordModal({
  open,
  investments,
  defaultInvestmentId,
  onClose,
  onSuccess,
}: {
  open: boolean;
  investments: Investment[];
  defaultInvestmentId?: number | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const firstId = useMemo(() => investments?.[0]?.id ?? null, [investments]);

  const [investmentId, setInvestmentId] = useState<number | null>(null);
  const [action, setAction] = useState<Action>("BUY");
  const [amount, setAmount] = useState("");
  const [units, setUnits] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;

    setSaving(false);
    setAction("BUY");
    setAmount("");
    setUnits("");
    setPrice("");
    setDate("");

    // pick default investment (if provided), else first investment in list
    const idToUse = defaultInvestmentId ?? firstId;
    setInvestmentId(idToUse);
  }, [open, defaultInvestmentId, firstId]);

  if (!open) return null;

  const canSave = !!investmentId && Number(amount) > 0 && !saving;

  async function handleSave() {
    if (!investmentId) return alert("Please select an investment");
    if (!amount || Number(amount) <= 0) return alert("Amount must be greater than 0");

    setSaving(true);
    try {
      const res = await fetch("/api/investments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          actionType: "CREATE_RECORD",
          investmentId,
          action,
          amount: Number(amount),
          units: units ? Number(units) : null,
          price: price ? Number(price) : null,
          createdAt: date || undefined, // "YYYY-MM-DD"
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        alert(data?.error || "Failed to add record");
        return;
      }

      onSuccess();
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-slate-900">Add Investment Record</h3>
            <p className="text-xs text-slate-500">Choose investment, then add BUY/SELL entry.</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl border px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            ✕
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {/* Investment dropdown */}
          <div>
            <label className="text-xs font-bold text-slate-700">Investment</label>
            <select
              value={investmentId ?? ""}
              onChange={(e) => setInvestmentId(e.target.value ? Number(e.target.value) : null)}
              className="mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none focus:border-slate-300"
            >
              {investments.length === 0 ? (
                <option value="">No investments found</option>
              ) : null}

              {investments.map((inv) => (
                <option key={inv.id} value={inv.id}>
                  {inv.name} • {inv.type}
                </option>
              ))}
            </select>
          </div>

          {/* Action */}
          <div>
            <label className="text-xs font-bold text-slate-700">Action</label>
            <select
              value={action}
              onChange={(e) => setAction(e.target.value as Action)}
              className="mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none focus:border-slate-300"
            >
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>
            </select>
          </div>

          {/* Amount + Date */}
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-slate-700">Amount</label>
              <input
                type="number"
                inputMode="decimal"
                placeholder="e.g., 1000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none focus:border-slate-300"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none focus:border-slate-300"
              />
            </div>
          </div>

          {/* Units + Price */}
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-slate-700">Units (optional)</label>
              <input
                type="number"
                inputMode="decimal"
                placeholder="e.g., 10"
                value={units}
                onChange={(e) => setUnits(e.target.value)}
                className="mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none focus:border-slate-300"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700">Price per unit (optional)</label>
              <input
                type="number"
                inputMode="decimal"
                placeholder="e.g., 100"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none focus:border-slate-300"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-2xl border bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={!canSave}
            className="rounded-2xl bg-slate-900 px-4 py-2.5 text-sm font-black text-white shadow-lg shadow-slate-900/15 hover:bg-slate-800 disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
