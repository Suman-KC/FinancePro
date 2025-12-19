"use client";

import { useState } from "react";

interface Props {
  userId: number;
  onSuccess: () => void;
  onClose: () => void;
}

export default function OpenAccountModal({
  userId,
  onSuccess,
  onClose,
}: Props) {
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");

  async function handleSubmit() {
    const res = await fetch("/api/accounts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        balance: Number(balance),
        userId,
      }),
    });

    if (!res.ok) {
      alert("Account already exists or invalid data");
      return;
    }

    onSuccess();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md animate-in fade-in zoom-in">
        <h2 className="text-xl font-semibold mb-4">Open Account</h2>

        <input
          className="w-full border rounded-lg px-3 py-2 mb-3"
          placeholder="Account Name (e.g. Main Wallet)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          className="w-full border rounded-lg px-3 py-2 mb-4"
          placeholder="Initial Balance"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-gray-600">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg"
          >
            Open Account
          </button>
        </div>
      </div>
    </div>
  );
}
