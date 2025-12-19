"use client";

export default function DeleteInvestmentRecordModal({
  open,
  recordId,
  onClose,
  onSuccess,
}: {
  open: boolean;
  recordId: number | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  if (!open || !recordId) return null;

  async function handleDelete() {
    await fetch("/api/investments", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        actionType: "DELETE_RECORD",
        id: recordId,
      }),
    });

    onSuccess();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
        <h3 className="text-lg font-black text-slate-900">
          Delete Investment Record?
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          This action cannot be undone.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="rounded-xl border px-4 py-2">
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="rounded-xl bg-red-600 px-4 py-2 font-bold text-white"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
