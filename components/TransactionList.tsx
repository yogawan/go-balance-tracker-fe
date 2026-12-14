"use client";

import { useEffect } from "react";
import { useTransactions } from "@/hooks/useTransactions";
import { formatCurrency, formatDate } from "@/lib/utils";

export function TransactionList({ userId }: { userId: string }) {
  const {
    transactions,
    loading,
    error,
    hasMore,
    cursor,
    listTransactions,
    deleteTransaction,
  } = useTransactions();

  useEffect(() => {
    listTransactions(userId);
  }, [userId, listTransactions]);

  const handleLoadMore = () => {
    if (cursor) {
      listTransactions(userId, undefined, 20, cursor);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Yakin ingin menghapus transaksi ini?")) {
      try {
        await deleteTransaction(id);
        alert("Transaksi berhasil dihapus");
      } catch (err) {
        console.error("Error deleting transaction:", err);
      }
    }
  };

  if (loading && transactions.length === 0) {
    return <div className="p-4 text-center">Loading...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">{error}</div>;
  }

  if (transactions.length === 0) {
    return (
      <div className="p-4 text-center text-gray-600">Belum ada transaksi</div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 p-2 text-left">Tanggal</th>
            <th className="border border-gray-300 p-2 text-left">Tipe</th>
            <th className="border border-gray-300 p-2 text-left">Kategori</th>
            <th className="border border-gray-300 p-2 text-right">Jumlah</th>
            <th className="border border-gray-300 p-2 text-left">Deskripsi</th>
            <th className="border border-gray-300 p-2 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">
                {formatDate(tx.date)}
              </td>
              <td className="border border-gray-300 p-2">
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    tx.type === "INCOME"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {tx.type === "INCOME" ? "Pemasukan" : "Pengeluaran"}
                </span>
              </td>
              <td className="border border-gray-300 p-2">{tx.category}</td>
              <td
                className={`border border-gray-300 p-2 text-right font-medium ${
                  tx.type === "INCOME" ? "text-green-600" : "text-red-600"
                }`}
              >
                {tx.type === "INCOME" ? "+" : "-"}
                {formatCurrency(tx.amount)}
              </td>
              <td className="border border-gray-300 p-2 text-sm">
                {tx.description || "-"}
              </td>
              <td className="border border-gray-300 p-2 text-center">
                <button
                  onClick={() => handleDelete(tx.id)}
                  className="text-red-600 hover:text-red-800 hover:underline text-sm"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {hasMore && (
        <div className="mt-4 text-center">
          <button
            onClick={handleLoadMore}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Loading..." : "Muat Lebih Banyak"}
          </button>
        </div>
      )}
    </div>
  );
}
