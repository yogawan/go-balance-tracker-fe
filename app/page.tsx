"use client";

import { TransactionForm } from "@/components/TransactionForm";
import { TransactionList } from "@/components/TransactionList";

export default function Home() {
  const userId = "demo-user-123";

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <header style={{ backgroundColor: "white", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "1.5rem 1rem" }}>
          <h1 style={{ fontSize: "1.875rem", fontWeight: "bold", color: "#111827" }}>
            Go Balance Tracker
          </h1>
          <p style={{ color: "#4b5563", marginTop: "0.25rem" }}>
            Manage your income and expenses
          </p>
        </div>
      </header>

      <main style={{ maxWidth: "80rem", margin: "0 auto", padding: "2rem 1rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem" }}>
          <div>
            <div style={{ backgroundColor: "white", borderRadius: "0.5rem", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
              <div style={{ padding: "1.5rem 1.5rem", borderBottom: "1px solid #e5e7eb" }}>
                <h2 style={{ fontSize: "1.25rem", fontWeight: "600", color: "#111827" }}>
                  Tambah Transaksi
                </h2>
              </div>
              <div style={{ padding: "1.5rem" }}>
                <TransactionForm />
              </div>
            </div>
          </div>

          <div>
            <div style={{ backgroundColor: "white", borderRadius: "0.5rem", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
              <div style={{ padding: "1.5rem 1.5rem", borderBottom: "1px solid #e5e7eb" }}>
                <h2 style={{ fontSize: "1.25rem", fontWeight: "600", color: "#111827" }}>
                  Riwayat Transaksi
                </h2>
              </div>
              <div style={{ padding: "1.5rem" }}>
                <TransactionList userId={userId} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
