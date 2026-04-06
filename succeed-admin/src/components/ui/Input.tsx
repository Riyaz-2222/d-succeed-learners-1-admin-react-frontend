import {type InputHTMLAttributes, forwardRef, type ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ icon, error, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        <div className="relative">
          {icon && (
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm pointer-events-none">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            className={`
              w-full h-11 rounded-xl text-sm text-white placeholder-white/30
              bg-white/5 border border-white/10
              focus:outline-none focus:border-[#1e70c9] focus:bg-[#1e70c9]/10
              transition-colors duration-200
              ${icon ? "pl-10 pr-4" : "px-4"}
              ${error ? "border-red-500/50" : ""}
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <p className="text-xs text-red-400">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;