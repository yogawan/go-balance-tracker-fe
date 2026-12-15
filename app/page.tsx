"use client";

import { useEffect } from "react";
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionList } from "@/components/TransactionList";
import { useTransactions } from "@/hooks/useTransactions";

const USER_ID = "demo-user-123";

export default function Home() {
  const {
    transactions,
    loading,
    error,
    cursor,
    hasMore,
    listTransactions,
    createTransaction,
    deleteTransaction,
  } = useTransactions();

  useEffect(() => {
    listTransactions(USER_ID).catch(() => {});
  }, [listTransactions]);

  const handleLoadMore = () => {
    if (cursor) {
      listTransactions(USER_ID, undefined, 20, cursor).catch(() => {});
    }
  };

  return (
    <>
      <header className="app-header">
        <div className="wrap">
          <div className="brand">
            <span className="brand__mark" aria-hidden="true">
              G
            </span>
            <div>
              <div className="brand__name">Go Balance Tracker</div>
              <div className="brand__tagline">
                Pemasukan dan pengeluaran harian Anda
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="wrap app-grid">
          <section className="card">
            <div className="card__head">
              <h2>Tambah Transaksi</h2>
            </div>
            <div className="card__body">
              <TransactionForm createTransaction={createTransaction} />
            </div>
          </section>

          <section className="card">
            <div className="card__head">
              <h2>Riwayat Transaksi</h2>
            </div>
            <div className="card__body">
              <TransactionList
                transactions={transactions}
                loading={loading}
                error={error}
                hasMore={hasMore}
                onLoadMore={handleLoadMore}
                onDelete={deleteTransaction}
              />
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
