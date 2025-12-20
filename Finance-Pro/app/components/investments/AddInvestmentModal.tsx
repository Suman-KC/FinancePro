"use client";

import { useEffect, useState } from "react";

type InvestmentType =
  | "STOCK"
  | "CRYPTO"
  | "MUTUAL_FUND"
  | "FIXED_DEPOSIT"
  | "REAL_ESTATE";



  
export default function AddInvestmentModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [name, setName] = useState("");
  const [type, setType] = useState<InvestmentType>("STOCK");
  const [saving, setSaving] = useState(false);

  
  useEffect(() => {
    if (open) {
      setName("");
      setType("STOCK");
      setSaving(false);
    }
  }, [open]);

  if (!open) return null;

  async function handleSave() {
    if (!name.trim()) return alert("Investment name required");

    setSaving(true);
    try {
      const res = await fetch("/api/investments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          actionType: "CREATE_INVESTMENT",
          name,
          type,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data?.error || "Failed to create investment");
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
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
        <h3 className="text-lg font-black text-slate-900">
          Add Investment
        </h3>
        <p className="text-xs text-slate-500">
          Create a new investment bucket
        </p>

        <div className="mt-4 space-y-3">
          <input
            placeholder="Investment name (e.g. Shares, Bitcoin)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-2xl border px-4 py-3 text-sm font-semibold"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value as InvestmentType)}
            className="w-full rounded-2xl border px-4 py-3 text-sm font-semibold"
          >
            <option value="STOCK">Stock</option>
            <option value="CRYPTO">Crypto</option>
            <option value="MUTUAL_FUND">Mutual Fund</option>
            <option value="FIXED_DEPOSIT">Fixed Deposit</option>
            <option value="REAL_ESTATE">Real Estate</option>
          </select>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-xl border px-4 py-2 font-bold"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="rounded-xl bg-slate-900 px-4 py-2 font-black text-white disabled:opacity-50"
          >
            {saving ? "Saving…" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}
