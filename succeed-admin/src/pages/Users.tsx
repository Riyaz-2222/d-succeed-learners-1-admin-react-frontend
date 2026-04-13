import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUsersApi, deleteUserApi } from "../api/usersApi";
import type { UserDto, UserRole } from "../types/user";
 
// ─── Role display helpers ──────────────────────────────────────────────────────
 
const ROLE_BADGE: Record<UserRole, string> = {
  grand_admin: "bg-purple-500/15 text-purple-400 border border-purple-500/25",
  admin:       "bg-blue-500/15 text-blue-400 border border-blue-500/25",
  learner:     "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
};
 
const ROLE_LABEL: Record<UserRole, string> = {
  grand_admin: "Grand Admin",
  admin:       "Admin",
  learner:     "Learner",
};
 
// Page 
 
export default function Users() {
  const navigate = useNavigate();
  const [users, setUsers]     = useState<UserDto[]>([]);
  const [loading, setLoading] = useState(true);
 
  // Load users when this page mounts
  // Because this is now its own route (/users), it always remounts
  // when you click "Users" in the sidebar — so data always refreshes
  useEffect(() => {
    getUsersApi()
      .then(setUsers)
      .finally(() => setLoading(false));
  }, []);
 
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    await deleteUserApi(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };
 
  return (
    <div className="flex flex-col gap-5">
 
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-syne text-2xl font-bold text-white">Users</h1>
          <p className="text-sm text-white/40 mt-1">
            {loading ? "Loading…" : `${users.length} registered users on the platform.`}
          </p>
        </div>
        {/* Clicking this navigates to /users/add — a completely separate route */}
        <button
          onClick={() => navigate("/users/add")}
          className="h-10 px-5 rounded-xl bg-[#1e70c9] text-white text-sm font-semibold hover:bg-[#2480df] active:scale-[0.98] transition-all"
        >
          + Add User
        </button>
      </div>
 
      {/* Table card */}
      <div className="bg-[#0f2035] border border-white/[0.06] rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20 gap-3 text-white/30 text-sm">
            <div className="w-4 h-4 border-2 border-white/20 border-t-[#5aabff] rounded-full animate-spin" />
            Loading users…
          </div>
        ) : users.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-2">
            <span className="text-3xl">👥</span>
            <p className="text-white/30 text-sm">No users yet. Click Add User to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {["#", "Name", "Email", "Phone", "Role", "Joined", "Actions"].map((h) => (
                    <th key={h} className="text-left text-[11px] text-white/30 uppercase tracking-widest px-5 py-3.5 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={user.id}
                    className={`border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors
                      ${index === users.length - 1 ? "border-0" : ""}`}
                  >
                    {/* Index number */}
                    <td className="px-5 py-4 text-white/25 text-xs w-10">
                      {index + 1}
                    </td>
 
                    {/* Name + initials avatar */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#1e70c9]/20 border border-[#1e70c9]/30 flex items-center justify-center shrink-0">
                          <span className="text-[11px] font-bold text-[#5aabff]">
                            {user.fullName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                          </span>
                        </div>
                        <span className="text-white/80 font-medium">{user.fullName}</span>
                      </div>
                    </td>
 
                    <td className="px-5 py-4 text-white/50">{user.email}</td>
                    <td className="px-5 py-4 text-white/50">{user.phone}</td>
 
                    {/* Role badge */}
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-lg text-[11px] font-medium ${ROLE_BADGE[user.role]}`}>
                        {ROLE_LABEL[user.role]}
                      </span>
                    </td>
 
                    <td className="px-5 py-4 text-white/35 text-xs">
                      {new Date(user.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric",
                      })}
                    </td>
 
                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate(`/users/${user.id}/edit`)}
                          className="px-3 py-1.5 rounded-lg text-xs text-[#5aabff] bg-[#1e70c9]/10 border border-[#1e70c9]/20 hover:bg-[#1e70c9]/20 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="px-3 py-1.5 rounded-lg text-xs text-red-400 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}