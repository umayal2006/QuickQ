const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? "";

const TOKEN_KEY = "quickq_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }
  const token = getToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!response.ok) {
    let detail = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      if (typeof body.detail === "string") {
        detail = body.detail;
      }
    } catch {
      /* ignore */
    }
    throw new ApiError(response.status, detail);
  }
  if (response.status === 204) {
    return undefined as T;
  }
  return response.json() as Promise<T>;
}

export interface User {
  id: number;
  full_name: string;
  email: string;
  phone: string | null;
  country_code: string;
  role: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export const api = {
  signup: (body: Record<string, unknown>) =>
    request<TokenResponse>("/api/auth/signup", { method: "POST", body: JSON.stringify(body) }),
  login: (identifier: string, password: string) =>
    request<TokenResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ identifier, password }),
    }),
  me: () => request<User>("/api/auth/me"),
  stores: () => request<{ id: string; name: string; locations: string[] }[]>("/api/stores"),
  categories: () =>
    request<{ id: string; name: string; icon: string; color: string }[]>("/api/categories"),
  products: (categoryId?: string) =>
    request<{ id: string; name: string; categoryId: string; price: number; size: string; image: string }[]>(
      categoryId ? `/api/products?category_id=${encodeURIComponent(categoryId)}` : "/api/products"
    ),
  pricing: () =>
    request<{ bagCost: number; gstPercentage: number; handlingFee: number; platformFee: number }>("/api/pricing"),
  checkout: (body: Record<string, unknown>) =>
    request<Record<string, unknown>>("/api/orders", { method: "POST", body: JSON.stringify(body) }),
  adminDashboard: () => request<any>("/api/admin/dashboard"),
  helpDeskTickets: () =>
    request<{ id: number; userName: string; userNumber: string; review: string }[]>("/api/admin/help-desk/tickets"),
  feeCollection: () => request<any>("/api/admin/fee-collection"),
  feeTransactions: (shopId: string) => request<any[]>(`/api/admin/fee-collection/${shopId}/transactions`),
  subscriptions: () => request<any>("/api/admin/subscriptions"),
  verifications: () => request<any[]>("/api/admin/verifications"),
  verificationDetail: (shopId: string) => request<any>(`/api/admin/verifications/${shopId}`),
  markVerified: (shopId: string) =>
    request<any>(`/api/admin/verifications/${shopId}/verify`, { method: "POST" }),
  merchantProfile: () => request<any>("/api/merchant/profile"),
  merchantSales: () => request<any[]>("/api/merchant/sales"),
  addSale: (body: Record<string, unknown>) =>
    request<any>("/api/merchant/sales", { method: "POST", body: JSON.stringify(body) }),
  deleteSale: (id: number) => request(`/api/merchant/sales/${id}`, { method: "DELETE" }),
  merchantInventory: (category?: string) =>
    request<any[]>(
      category ? `/api/merchant/inventory?category=${encodeURIComponent(category)}` : "/api/merchant/inventory"
    ),
  addInventory: (body: Record<string, unknown>) =>
    request<any>("/api/merchant/inventory", { method: "POST", body: JSON.stringify(body) }),
  deleteInventory: (id: number) => request(`/api/merchant/inventory/${id}`, { method: "DELETE" }),
  merchantFees: () => request<any[]>("/api/merchant/fees"),
  addFee: (body: Record<string, unknown>) =>
    request<any>("/api/merchant/fees", { method: "POST", body: JSON.stringify(body) }),
  deleteFee: (id: number) => request(`/api/merchant/fees/${id}`, { method: "DELETE" }),
  subscriptionQuote: (plan: string, counters: number, source = "hub") =>
    request<{ plan: string; billingCounters: number; amount: number; ratePerCounter: number }>(
      `/api/merchant/subscription-quote?plan=${plan}&counters=${counters}&source=${source}`
    ),
  submitOnboarding: (body: Record<string, unknown>) =>
    request<any>("/api/merchant/onboarding", { method: "POST", body: JSON.stringify(body) }),
};
