import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUsersApi, createUserApi, updateUserApi } from "../api/usersApi";
import type { UserDto, UserRole, CreateUserRequest, UpdateUserRequest } from "../types/user";
import Input from "../components/ui/Input";
import Button from "../components/ui/Buttons";
 
// Constants 
 
const ROLES: { value: UserRole; label: string }[] = [
  { value: "grand_admin", label: "Grand Admin" },
  { value: "admin",       label: "Admin"       },
  { value: "learner",     label: "Learner"     },
];
 
const EMPTY_FORM: CreateUserRequest = {
  fullName: "", email: "", phone: "",
  role: "grand_admin", password: "", confirmPassword: "",
};
 
type FormErrors = Partial<Record<keyof CreateUserRequest, string>>;
 
// Page 
// This page handles BOTH add (/users/add) and edit (/users/:id/edit)
// useParams() reads the :id from the URL to know which mode we're in
 
export default function UserForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();   // id is undefined on /users/add
  const isEdit = !!id;                           // true if URL has an id
 
  const [form, setForm]         = useState<CreateUserRequest>(EMPTY_FORM);
  const [errors, setErrors]     = useState<FormErrors>({});
  const [loading, setLoading]   = useState(false);
  const [fetching, setFetching] = useState(isEdit); // show loader while fetching user to edit
  const [success, setSuccess]   = useState(false);
  const [apiError, setApiError] = useState("");
 
  // If editing, fetch the user's current data and pre-fill the form
  useEffect(() => {
    if (!isEdit) return;
    getUsersApi().then((users) => {
      const found = users.find((u) => u.id === id);
      if (found) {
        setForm({
          fullName: found.fullName,
          email: found.email,
          phone: found.phone,
          role: found.role,
          password: "",
          confirmPassword: "",
        });
      }
    }).finally(() => setFetching(false));
  }, [id, isEdit]);
 
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setApiError("");
    setSuccess(false);
  };
 
  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.fullName.trim())                    e.fullName = "Full name is required.";
    if (!form.email.trim())                       e.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email))   e.email = "Enter a valid email.";
    if (!form.phone.trim())                       e.phone = "Phone number is required.";
    else if (!/^\d{10}$/.test(form.phone))        e.phone = "Enter a valid 10-digit phone number.";
    if (!isEdit) {
      if (!form.password)                         e.password = "Password is required.";
      else if (form.password.length < 6)          e.password = "Minimum 6 characters.";
      if (form.confirmPassword !== form.password) e.confirmPassword = "Passwords do not match.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };
 
  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    setApiError("");
    try {
      if (isEdit) {
        const payload: UpdateUserRequest = {
          fullName: form.fullName, email: form.email,
          phone: form.phone, role: form.role,
        };
        await updateUserApi(id!, payload);
      } else {
        await createUserApi(form);
      }
      setSuccess(true);
      // After 1 second go back to the users table
      setTimeout(() => navigate("/users"), 1000);
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };
 
  if (fetching) {
    return (
      <div className="flex items-center justify-center py-20 gap-3 text-white/30 text-sm">
        <div className="w-4 h-4 border-2 border-white/20 border-t-[#5aabff] rounded-full animate-spin" />
        Loading user data…
      </div>
    );
  }
 
  return (
    <div className="max-w-2xl flex flex-col gap-6">
 
      {/* Back button — navigate("/users") goes to the table route */}
      <button
        onClick={() => navigate("/users")}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors w-fit"
      >
        <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 5l-7 7 7 7" />
        </svg>
        Back to Users
      </button>
 
      <div>
        <h1 className="font-syne text-2xl font-bold text-white">
          {isEdit ? "Edit User" : "Add User"}
        </h1>
        <p className="text-sm text-white/40 mt-1">
          {isEdit ? "Update this user's details." : "Register a new user on the platform."}
        </p>
      </div>
 
      {/* Form card */}
      <div className="bg-[#0f2035] border border-white/[0.06] rounded-2xl p-8 flex flex-col gap-6">
 
        {success && (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-sm">
            ✅ User {isEdit ? "updated" : "added"} successfully! Going back…
          </div>
        )}
 
        {apiError && (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm">
            ⚠️ {apiError}
          </div>
        )}
 
        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full Name" required>
            <Input name="fullName" placeholder="e.g. Ravi Kumar" value={form.fullName} icon="👤" onChange={handleChange} error={errors.fullName} />
          </Field>
          <Field label="Email Address" required>
            <Input name="email" type="email" placeholder="e.g. ravi@example.com" value={form.email} icon="✉" onChange={handleChange} error={errors.email} />
          </Field>
        </div>
 
        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Phone Number" required>
            <Input name="phone" type="tel" placeholder="e.g. 9876543210" value={form.phone} icon="📞" onChange={handleChange} error={errors.phone} />
          </Field>
          <Field label="Role" required>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full h-11 rounded-xl bg-white/5 border border-white/10 text-white text-sm px-4 focus:outline-none focus:border-[#1e70c9] transition-colors appearance-none cursor-pointer"
            >
              {ROLES.map((r) => (
                <option key={r.value} value={r.value} className="bg-[#0f2035]">{r.label}</option>
              ))}
            </select>
            {errors.role && <p className="text-xs text-red-400 mt-1">{errors.role}</p>}
          </Field>
        </div>
 
        {/* Password — only when adding a new user */}
        {!isEdit && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Password" required>
              <Input name="password" type="password" placeholder="Min. 6 characters" value={form.password} icon="🔒" onChange={handleChange} error={errors.password} />
            </Field>
            <Field label="Confirm Password" required>
              <Input name="confirmPassword" type="password" placeholder="Repeat password" value={form.confirmPassword} icon="🔒" onChange={handleChange} error={errors.confirmPassword} />
            </Field>
          </div>
        )}
 
        {/* Actions */}
        <div className="flex items-center gap-3 pt-2 border-t border-white/[0.06]">
          <Button fullWidth loading={loading} onClick={handleSubmit}>
            {isEdit ? "Save Changes" : "Add User"}
          </Button>
          <Button variant="ghost" fullWidth onClick={() => navigate("/users")}>
            Cancel
          </Button>
        </div>
 
      </div>
    </div>
  );
}
 
// Field wrapper 
 
function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs text-white/50 tracking-wide">
        {label}{required && <span className="text-[#5aabff] ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}