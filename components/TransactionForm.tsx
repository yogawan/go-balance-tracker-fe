"use client";

import { useEffect, useId, useState } from "react";
import { useApiError } from "@/hooks/useApiError";
import type {
  CreateTransactionRequest,
  Transaction,
  TransactionType,
} from "@/types/transaction";

interface TransactionFormProps {
  createTransaction: (data: CreateTransactionRequest) => Promise<Transaction>;
}

const emptyForm: CreateTransactionRequest = {
  type: "EXPENSE",
  amount: "",
  category: "",
  description: "",
};

export function TransactionForm({ createTransaction }: TransactionFormProps) {
  const { getErrorMessage } = useApiError();
  const typeId = useId();
  const [formData, setFormData] = useState<CreateTransactionRequest>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!successMessage) return;
    const timer = setTimeout(() => setSuccessMessage(null), 4000);
    return () => clearTimeout(timer);
  }, [successMessage]);

  const setType = (type: TransactionType) =>
    setFormData((prev) => ({ ...prev, type }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const amount = parseFloat(formData.amount);
    if (Number.isNaN(amount) || amount <= 0) {
      setSubmitError("Jumlah harus lebih besar dari 0");
      return;
    }

    setSubmitting(true);
    try {
      await createTransaction({ ...formData, amount: amount.toFixed(2) });
      setFormData(emptyForm);
      setSuccessMessage("Transaksi berhasil dibuat");
    } catch (err) {
      setSubmitError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      {submitError && (
        <div className="form-banner form-banner--error" role="alert">
          {submitError}
        </div>
      )}
      {successMessage && (
        <output className="form-banner form-banner--success">
          {successMessage}
        </output>
      )}

      <div className="field">
        <span id={`${typeId}-label`}>Tipe</span>
        <div
          className="seg"
          role="radiogroup"
          aria-labelledby={`${typeId}-label`}
        >
          <div className="seg__option seg__option--expense">
            <input
              type="radio"
              id={`${typeId}-expense`}
              name={typeId}
              checked={formData.type === "EXPENSE"}
              onChange={() => setType("EXPENSE")}
            />
            <label htmlFor={`${typeId}-expense`}>Pengeluaran</label>
          </div>
          <div className="seg__option seg__option--income">
            <input
              type="radio"
              id={`${typeId}-income`}
              name={typeId}
              checked={formData.type === "INCOME"}
              onChange={() => setType("INCOME")}
            />
            <label htmlFor={`${typeId}-income`}>Pemasukan</label>
          </div>
        </div>
      </div>

      <div className="field">
        <label htmlFor="amount">Jumlah</label>
        <input
          id="amount"
          type="number"
          step="0.01"
          min="0"
          inputMode="decimal"
          placeholder="125000.50"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="category">Kategori</label>
        <input
          id="category"
          type="text"
          placeholder="Makanan, Transportasi, dll"
          value={formData.category}
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value })
          }
          required
        />
      </div>

      <div className="field">
        <label htmlFor="description">Deskripsi (opsional)</label>
        <textarea
          id="description"
          placeholder="Catatan tambahan"
          value={formData.description || ""}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          rows={3}
        />
      </div>

      <button type="submit" className="btn btn--primary" disabled={submitting}>
        {submitting ? "Menyimpan..." : "Tambah Transaksi"}
      </button>
    </form>
  );
}
