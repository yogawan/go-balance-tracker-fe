"use client";

interface ApiErrorResponse {
  type: string;
  title: string;
  status: number;
  detail: string;
  code: string;
  errors?: Array<{
    field: string;
    reason: string;
  }>;
}

interface ApiError extends Error {
  status?: number;
  data?: ApiErrorResponse;
}

export function useApiError() {
  const getErrorMessage = (error: unknown): string => {
    if (!error) return "An unknown error occurred";

    if (error instanceof Error) {
      const apiError = error as ApiError;
      const data = apiError.data;

      if (data?.errors && data.errors.length > 0) {
        return data.errors.map((e) => `${e.field}: ${e.reason}`).join(", ");
      }

      return data?.detail || error.message;
    }

    return String(error);
  };

  const isValidationError = (error: unknown): boolean => {
    if (error instanceof Error) {
      const apiError = error as ApiError;
      return apiError.status === 422;
    }
    return false;
  };

  const getFieldErrors = (error: unknown): Record<string, string> | null => {
    if (error instanceof Error) {
      const apiError = error as ApiError;
      const data = apiError.data;
      if (data?.errors) {
        return Object.fromEntries(data.errors.map((e) => [e.field, e.reason]));
      }
    }
    return null;
  };

  return { getErrorMessage, isValidationError, getFieldErrors };
}
