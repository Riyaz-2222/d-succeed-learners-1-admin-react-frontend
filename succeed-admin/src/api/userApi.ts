import type { CreateUserRequest, UserDto } from "../types/user";
 
const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";
 
export async function createUserApi(payload: CreateUserRequest): Promise<UserDto> {
  // MOCK
  if (import.meta.env.DEV) {
    await new Promise((r) => setTimeout(r, 900));
    return {
      id: crypto.randomUUID(),
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      role: payload.role,
      createdAt: new Date().toISOString(),
    };
  }
  // ──────────────────────────────────────────────────────────────────────
 
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/api/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
 
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.message ?? "Failed to create user");
  }
 
  return res.json();
}
 