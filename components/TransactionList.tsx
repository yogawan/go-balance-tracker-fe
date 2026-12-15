"use client";

import { formatCurrency, formatDate } from "@/lib/utils";
import type { Transaction } from "@/types/transaction";

interface TransactionListProps {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  onLoadMore: () => void;
  onDelete: (id: string) => Promise<void>;
}

export function TransactionList({
  transactions,
  loading,
  error,
  hasMore,
  onLoadMore,
  onDelete,
}: TransactionListProps) {
  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus transaksi ini?")) return;
    try {
      await onDelete(id);
    } catch (err) {
      console.error("Error deleting transaction:", err);
    }
  };

  if (loading && transactions.length === 0) {
    return <div className="state">Memuat transaksi...</div>;
  }

  if (error) {
    return (
      <div className="state state--error" role="alert">
        {error}
      </div>
    );
  }

  if (transactions.length === 0) {
    return <div className="state">Belum ada transaksi</div>;
  }

  return (
    <div>
      <ul className="rows">
        {transactions.map((tx) => (
          <li key={tx.id} className="row">
            <div className="row__main">
              <span className="row__category">{tx.category}</span>
              <span className="row__meta">
                <span
                  className={`pill ${tx.type === "INCOME" ? "pill--income" : "pill--expense"}`}
                >
                  {tx.type === "INCOME" ? "Pemasukan" : "Pengeluaran"}
                </span>
                <span>{formatDate(tx.date)}</span>
                {tx.description && (
                  <span>
                    {"·"} {tx.description}
                  </span>
                )}
              </span>
            </div>
            <div className="row__end">
              <span
                className={`row__amount ${tx.type === "INCOME" ? "row__amount--income" : "row__amount--expense"}`}
              >
                {tx.type === "INCOME" ? "+" : "-"}
                {formatCurrency(tx.amount)}
              </span>
              <button
                type="button"
                className="link link--danger"
                onClick={() => handleDelete(tx.id)}
              >
                Hapus
              </button>
            </div>
          </li>
        ))}
      </ul>

      {hasMore && (
        <div style={{ textAlign: "center", marginTop: "var(--s-6)" }}>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onLoadMore}
            disabled={loading}
          >
            {loading ? "Memuat..." : "Muat Lebih Banyak"}
          </button>
        </div>
      )}
    </div>
  );
}
