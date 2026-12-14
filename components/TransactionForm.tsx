"use client";

import { useState } from "react";
import { useTransactions } from "@/hooks/useTransactions";
import { useApiError } from "@/hooks/useApiError";
import { CreateTransactionRequest } from "@/types/transaction";

export function TransactionForm() {
  const { createTransaction, loading, error } = useTransactions();
  const { getErrorMessage } = useApiError();
  const [formData, setFormData] = useState<CreateTransactionRequest>({
    type: "EXPENSE",
    amount: "",
    category: "",
    description: "",
  });
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    try {
      const amount = parseFloat(formData.amount);
      if (isNaN(amount) || amount <= 0) {
        setSubmitError("Amount harus lebih besar dari 0");
        return;
      }

      await createTransaction({
        ...formData,
        amount: amount.toFixed(2),
      });

      setFormData({
        type: "EXPENSE",
        amount: "",
        category: "",
        description: "",
      });

      alert("Transaksi berhasil dibuat");
    } catch (err) {
      setSubmitError(getErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded">
      {(error || submitError) && (
        <div className="p-3 bg-red-50 text-red-600 rounded">
          {error || submitError}
        </div>
      )}

      <div>
        <label htmlFor="type" className="block text-sm font-medium mb-1">
          Tipe
        </label>
        <select
          id="type"
          value={formData.type}
          onChange={(e) =>
            setFormData({ ...formData, type: e.target.value as any })
          }
          className="w-full p-2 border rounded"
        >
          <option value="EXPENSE">Pengeluaran</option>
          <option value="INCOME">Pemasukan</option>
        </select>
      </div>

      <div>
        <label htmlFor="amount" className="block text-sm font-medium mb-1">
          Jumlah
        </label>
        <input
          id="amount"
          type="number"
          step="0.01"
          min="0"
          placeholder="125000.50"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          required
          className="w-full p-2 border rounded"
        />
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium mb-1">
          Kategori
        </label>
        <input
          id="category"
          type="text"
          placeholder="Food, Transport, etc"
          value={formData.category}
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value })
          }
          required
          className="w-full p-2 border rounded"
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium mb-1">
          Deskripsi (opsional)
        </label>
        <textarea
          id="description"
          placeholder="Catatan tambahan"
          value={formData.description || ""}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          className="w-full p-2 border rounded"
          rows={3}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? "Menyimpan..." : "Tambah Transaksi"}
      </button>
    </form>
  );
}
