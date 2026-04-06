import { type ButtonHTMLAttributes, type ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  loading?: boolean;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  loading = false,
  fullWidth = false,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "h-11 rounded-xl text-sm font-semibold font-sans transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 flex items-center justify-center gap-2";

  const variants = {
    primary: "bg-[#1e70c9] text-white hover:bg-[#2480df]",
    outline: "bg-transparent border border-white/40 text-white hover:bg-white/8 hover:border-white/70",
    ghost:   "bg-transparent border border-white/12 text-white/60 hover:bg-white/5 hover:border-white/20",
  };

  return (
    <button
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : "px-5"} ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Signing in…
        </>
      ) : (
        children
      )}
    </button>
  );
}