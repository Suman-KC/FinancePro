"use client";

import { User } from "lucide-react";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
type Action = "BUY" | "SELL";

type RecordData = {
  id: number;
  investmentId: number;
  action: Action;
  amount: number;
  units?: number | null;
  price?: number | null;
  createdAt: string;
};

export default function EditInvestmentRecordModal({
  open,
  record,
  onClose,
  onSuccess,
}: {
  open: boolean;
  record: RecordData | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [action, setAction] = useState<Action>("BUY");
  const [amount, setAmount] = useState("");
  const [units, setUnits] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState("");

  const { data: session } = useSession();
  useEffect(() => {
    if (record && open) {
      setAction(record.action);
      setAmount(String(record.amount));
      setUnits(record.units ? String(record.units) : "");
      setPrice(record.price ? String(record.price) : "");
      setDate(record.createdAt.slice(0, 10));
    }
  }, [record, open]);

  if (!open || !record) return null;

  async function handleUpdate() {
    if (!amount) return alert("Amount is required");

    await fetch("/api/investments", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        actionType: "UPDATE_RECORD",
        id: session?.user?.id,
        action,
        amount: Number(amount),
        units: units ? Number(units) : null,
        price: price ? Number(price) : null,
        createdAt: date,
      }),
    });

    onSuccess();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
        <h3 className="text-lg font-black text-slate-900">
          Edit Investment Record
        </h3>

        <div className="mt-4 space-y-3">
            <label className="text-xs font-bold text-slate-700">Action</label>
          <select
            value={action}
            onChange={(e) => setAction(e.target.value as Action)}
            className="w-full rounded-xl border px-4 py-3"
          >
            <option value="BUY">BUY</option>
            <option value="SELL">SELL</option>
          </select>
<label className="text-xs font-bold text-slate-700">Amount</label>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />
<label className="text-xs font-bold text-slate-700">Units</label>
          <input
            type="number"
            placeholder="Units (optional)"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />
<label className="text-xs font-bold text-slate-700">Price per Unit</label>
          <input
            type="number"
            placeholder="Price per unit (optional)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />
<label className="text-xs font-bold text-slate-700">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="rounded-xl border px-4 py-2">
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="rounded-xl bg-slate-900 px-4 py-2 font-bold text-white"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
