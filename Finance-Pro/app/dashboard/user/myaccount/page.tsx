"use client";
import { FaUserCircle } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import OpenAccountModal from "../../../components/accounts/OpenAccountModal";

interface Account {
  id: number;
  name: string;
  balance: string;
}

export default function TransactionsPage() {
  const { data: session } = useSession();
  const userId = Number(session?.user?.id);

  const [accounts, setAccounts] = useState<Account[]>([]);
  const [openAccountModal, setOpenAccountModal] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loadAccounts() {
    setLoading(true);
    const res = await fetch("/api/accounts");
    const data = await res.json();
    setAccounts(data || []);
    setLoading(false);
  }

  async function deleteAccount(accountId: number) {
    const ok = confirm("Are you sure you want to delete this account?");
    if (!ok) return;

    const res = await fetch(`/api/accounts/${accountId}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      alert("Failed to delete account");
      return;
    }

    loadAccounts();
  }

  useEffect(() => {
    if (userId) loadAccounts();
  }, [userId]);
  const name = session?.user?.name;
  return (
    <div className="space-y-6">
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg">
              <FaUserCircle className="text-5xl opacity-90" />
        
              <div>
                <p className="text-sm uppercase tracking-wide opacity-80">
                  Welcome back
                </p>
                <h1 className="text-2xl font-bold">
                  {name || "User"} 👋
                </h1>
              </div>
            </div>
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Accounts</h1>

        {/* ALWAYS ALLOW ADD ACCOUNT */}
        <button
          onClick={() => setOpenAccountModal(true)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
        >
          + Create New Account
        </button>
      </div>

      {/* ACCOUNTS LIST */}
      {loading ? (
        <p className="text-gray-500">Loading accounts...</p>
      ) : accounts.length === 0 ? (
        <div className="p-6 border rounded-xl text-center text-gray-500">
          No accounts found. Please add an account to start tracking.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {accounts.map((account) => (
            <div
              key={account.id}
              className="bg-white p-4 rounded-xl shadow border"
            >
              <p className="text-sm text-gray-500">Account</p>
              <p className="font-semibold">{account.name}</p>

              <p className="text-emerald-600 font-bold text-lg mt-1">
                ₹ {account.balance}
              </p>

              <button
                onClick={() => deleteAccount(account.id)}
                className="mt-4 text-sm text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ADD ACCOUNT MODAL */}
      {openAccountModal && (
        <OpenAccountModal
          userId={userId} // harmless even if modal ignores it now
          onSuccess={loadAccounts}
          onClose={() => setOpenAccountModal(false)}
        />
      )}
    </div>
  );
}
