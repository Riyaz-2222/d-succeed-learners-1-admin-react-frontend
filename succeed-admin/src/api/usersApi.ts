import type { CreateUserRequest, UpdateUserRequest, UserDto } from "../types/user";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

// Mock persistence (DEV only) 
// We store mock users in localStorage so additions/edits survive page reloads
// and component remounts. Vite HMR resets module-level variables on every save,
// so a plain const array would keep resetting to the defaults.

const MOCK_STORAGE_KEY = "succeed_mock_users";

const DEFAULT_USERS: UserDto[] = [
  { id: "1", fullName: "Super Admin",  email: "superadmin@succeed.com", phone: "9800000001", role: "grand_admin", createdAt: "2025-01-10T09:00:00Z" },
  { id: "2", fullName: "Ravi Kumar",   email: "ravi@succeed.com",       phone: "9876543210", role: "admin",       createdAt: "2025-02-14T10:30:00Z" },
  { id: "3", fullName: "Priya Sharma", email: "priya@succeed.com",      phone: "9123456789", role: "learner",     createdAt: "2025-03-01T08:15:00Z" },
  { id: "4", fullName: "Aryan Joshi",  email: "aryan@succeed.com",      phone: "9988776655", role: "learner",     createdAt: "2025-03-20T14:00:00Z" },
];

function getMockUsers(): UserDto[] {
  try {
    const stored = localStorage.getItem(MOCK_STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    // First time — seed with defaults and save them
    localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  } catch {
    return DEFAULT_USERS;
  }
}

function saveMockUsers(users: UserDto[]): void {
  localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(users));
}

// async function handleResponse(res: Response){
//   if(!res.ok){
//     const errorData = await res.json().catch(()=>null);
//     throw new Error(errorData?.message ?? `Request failed (${res.status})`)
//   }
//   return res.json();
// }

// GET all users 

export async function getUsersApi(): Promise<UserDto[]> {
  if (import.meta.env.DEV) {
    await new Promise((r) => setTimeout(r, 500));
    return getMockUsers();
  }
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/api/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

// CREATE user 

export async function createUserApi(payload: CreateUserRequest): Promise<UserDto> {
  if (import.meta.env.DEV) {
    await new Promise((r) => setTimeout(r, 700));
    const users = getMockUsers();
    const newUser: UserDto = {
      id: crypto.randomUUID(),
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      role: payload.role,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    saveMockUsers(users);   // ← save to localStorage immediately
    return newUser;
  }
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to create user");
  return res.json();
}

// ─── UPDATE user ───────────────────────────────────────────────────────────────

export async function updateUserApi(id: string, payload: UpdateUserRequest): Promise<UserDto> {
  if (import.meta.env.DEV) {
    await new Promise((r) => setTimeout(r, 700));
    const users = getMockUsers();
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) throw new Error("User not found");
    users[index] = { ...users[index], ...payload };
    saveMockUsers(users);   // ← save updated list to localStorage
    return users[index];
  }
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/api/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update user");
  return res.json();
}

//  DELETE user 

export async function deleteUserApi(id: string): Promise<void> {
  if (import.meta.env.DEV) {
    await new Promise((r) => setTimeout(r, 500));
    const users = getMockUsers();
    const filtered = users.filter((u) => u.id !== id);
    if (filtered.length === users.length) throw new Error("User not found");
    saveMockUsers(filtered);  // ← save after removing
    return;
  }
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/api/users/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to delete user");
}