"use client";

import { useState, useCallback } from "react";
import apiClient from "@/lib/api-client";
import {
  Transaction,
  TransactionPage,
  CreateTransactionRequest,
  UpdateTransactionRequest,
} from "@/types/transaction";

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);

  const listTransactions = useCallback(
    async (
      userId: string,
      type?: "INCOME" | "EXPENSE",
      limit: number = 20,
      nextCursor?: string,
    ) => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();

        if (type) params.append("type", type);
        params.append("limit", limit.toString());
        if (nextCursor) params.append("cursor", nextCursor);

        const response = await apiClient.get<TransactionPage>(
          `/v1/transactions?${params.toString()}`,
        );

        setTransactions(response.data.items);
        setCursor(response.data.next_cursor || null);
        setHasMore(response.data.has_more);
        return response.data;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to load transactions";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const getTransaction = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get<Transaction>(
        `/v1/transactions/${id}`,
      );
      return response.data;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load transaction";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createTransaction = useCallback(
    async (data: CreateTransactionRequest) => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiClient.post<Transaction>(
          "/v1/transactions",
          data,
        );
        setTransactions((prev) => [response.data, ...prev]);
        return response.data;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to create transaction";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateTransaction = useCallback(
    async (id: string, data: UpdateTransactionRequest) => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiClient.put<Transaction>(
          `/v1/transactions/${id}`,
          data,
        );
        setTransactions((prev) =>
          prev.map((tx) => (tx.id === id ? response.data : tx)),
        );
        return response.data;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to update transaction";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteTransaction = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await apiClient.delete(`/v1/transactions/${id}`);
      setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete transaction";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    transactions,
    loading,
    error,
    cursor,
    hasMore,
    listTransactions,
    getTransaction,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
}
