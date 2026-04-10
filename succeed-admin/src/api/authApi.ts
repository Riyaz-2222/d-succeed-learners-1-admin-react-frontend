import type { LoginRequest, LoginResponse } from "../types/auth";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

export async function loginApi(payload: LoginRequest): Promise<LoginResponse> {
  // MOCK: remove this block when C# API is ready
  if (import.meta.env.DEV) {
    await new Promise((r) => setTimeout(r, 800)); // fake network delay

    if (payload.email === "admin@succeed.com" && payload.password === "admin123") {
      return {
        token: "mock-jwt-token-12345",
        user: {
          id: "1",
          name: "Admin User",
          email: payload.email,
          role: "admin",
        },
      };
    }

    throw new Error("Invalid credentials. Try admin@succeed.com / admin123");
  }
  // ────────────────────────────────────────────────────────────────────────

  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.message ?? "Invalid credentials");
  }

  return res.json();
}