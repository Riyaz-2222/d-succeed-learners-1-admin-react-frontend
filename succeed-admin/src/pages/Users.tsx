import { useState } from "react";
import { createUserApi } from "../api/userApi";
import type { CreateUserRequest } from "../types/user";
import Input from "../components/ui/Input";
import Button from "../components/ui/Buttons";
 
//Types
 
type FormFields = CreateUserRequest;
type FormErrors = Partial<Record<keyof FormFields, string>>;
 
const EMPTY_FORM: FormFields = {
  fullName: "",
  email: "",
  phone: "",
  role: "learner",
  password: "",
  confirmPassword: "",
};
 
// Page 
 
export default function Users() {
  const [form, setForm]       = useState<FormFields>(EMPTY_FORM);
  const [errors, setErrors]   = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");
 
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setApiError("");
    setSuccess(false);
  };
 
  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.fullName.trim())          e.fullName        = "Full name is required.";
    if (!form.email.trim())             e.email           = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email   = "Enter a valid email.";
    if (!form.phone.trim())             e.phone           = "Phone number is required.";
    else if (!/^\+?[0-9\s\-()]{10,13}$/.test(form.phone)) e.phone= "Enter a valid phone number"
    if (!form.password)                 e.password        = "Password is required.";
    else if (form.password.length < 6)  e.password        = "Minimum 6 characters.";
    if (form.confirmPassword !== form.password) e.confirmPassword = "Passwords do not match.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    setApiError("");
    try {
      await createUserApi(form);
      setSuccess(true);
      setForm(EMPTY_FORM);
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl flex flex-col gap-6">
      <PageHeader />
 
      <div className="bg-[#0f2035] border border-white/[0.06] rounded-2xl p-8 flex flex-col gap-6">
 
        {/* Success banner */}
        {success && (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-sm">
            <span className="text-base">✅</span>
            User registered successfully!
          </div>
        )}
 
        {/* API error banner */}
        {apiError && (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm">
            <span className="text-base">⚠️</span>
            {apiError}
          </div>
        )}
 
        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full Name" required>
            <Input
              name="fullName"
              placeholder="e.g. Ravi Kumar"
              value={form.fullName}
              icon="👤"
              onChange={handleChange}
              error={errors.fullName}
            />
          </Field>
 
          <Field label="Email Address" required>
            <Input
              name="email"
              type="email"
              placeholder="e.g. ravi@example.com"
              value={form.email}
              icon="✉"
              onChange={handleChange}
              error={errors.email}
            />
          </Field>
        </div>
 
        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Phone Number" required>
            <Input
              name="phone"
              type="tel"
              placeholder="e.g. +91 98765 43210"
              value={form.phone}
              icon="📞"
              onChange={handleChange}
              error={errors.phone}
            />
          </Field>
 
          <Field label="Role" required>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full h-11 rounded-xl bg-white/5 border border-white/10 text-white text-sm px-4 focus:outline-none focus:border-[#1e70c9] transition-colors appearance-none cursor-pointer"
            >
              <option value="learner"    className="bg-[#0f2035]">Learner</option>
              <option value="instructor" className="bg-[#0f2035]">Instructor</option>
              <option value="admin"      className="bg-[#0f2035]">Admin</option>
            </select>
            {errors.role && <p className="text-xs text-red-400 mt-1">{errors.role}</p>}
          </Field>
        </div>
 
        {/* Row 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Password" required>
            <Input
              name="password"
              type="password"
              placeholder="Min. 6 characters"
              value={form.password}
              icon="🔒"
              onChange={handleChange}
              error={errors.password}
            />
          </Field>
 
          <Field label="Confirm Password" required>
            <Input
              name="confirmPassword"
              type="password"
              placeholder="Repeat password"
              value={form.confirmPassword}
              icon="🔒"
              onChange={handleChange}
              error={errors.confirmPassword}
            />
          </Field>
        </div>
 
        {/* Actions */}
        <div className="flex items-center gap-3 pt-2 border-t border-white/[0.06]">
          <Button fullWidth loading={loading} onClick={handleSubmit}>
            Register User
          </Button>
          <Button
            variant="ghost"
            fullWidth
            onClick={() => { setForm(EMPTY_FORM); setErrors({}); setSuccess(false); }}
          >
            Clear Form
          </Button>
        </div>
 
      </div>
    </div>
  );
}
 
// ─── Helper components ────────────────────────────────────────────────────────
 
function PageHeader() {
  return (
    <div>
      <h1 className="font-syne text-2xl font-bold text-white">User Registration</h1>
      <p className="text-sm text-white/40 mt-1">Add a new user to the Succeed Learners platform.</p>
    </div>
  );
}
 
function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs text-white/50 tracking-wide">
        {label}
        {required && <span className="text-[#5aabff] ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}
 