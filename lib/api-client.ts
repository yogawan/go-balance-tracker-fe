"use client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
const API_TIMEOUT = parseInt(
  process.env.NEXT_PUBLIC_API_TIMEOUT || "10000",
  10,
);

class ApiClient {
  private baseURL: string;
  private timeout: number;

  constructor(baseURL: string, timeout: number) {
    this.baseURL = baseURL;
    this.timeout = timeout;
  }

  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token");
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<{ data: T }> {
    if (response.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
        window.location.href = "/login";
      }
      throw new Error("Unauthorized");
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return { data };
  }

  async get<T>(url: string): Promise<{ data: T }> {
    const response = await fetch(this.baseURL + url, {
      method: "GET",
      headers: this.getHeaders(),
      signal: AbortSignal.timeout(this.timeout),
    });
    return this.handleResponse<T>(response);
  }

  async post<T>(url: string, data: unknown): Promise<{ data: T }> {
    const response = await fetch(this.baseURL + url, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(this.timeout),
    });
    return this.handleResponse<T>(response);
  }

  async put<T>(url: string, data: unknown): Promise<{ data: T }> {
    const response = await fetch(this.baseURL + url, {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(this.timeout),
    });
    return this.handleResponse<T>(response);
  }

  async delete(url: string): Promise<void> {
    const response = await fetch(this.baseURL + url, {
      method: "DELETE",
      headers: this.getHeaders(),
      signal: AbortSignal.timeout(this.timeout),
    });

    if (response.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
        window.location.href = "/login";
      }
      throw new Error("Unauthorized");
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
  }
}

const apiClient = new ApiClient(API_URL, API_TIMEOUT);

export default apiClient;
