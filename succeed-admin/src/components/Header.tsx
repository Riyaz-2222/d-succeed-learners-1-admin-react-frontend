import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useRef, useState } from "react";

interface HeaderProps {
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
}

interface DropdownOption{
  icon?: string;
  label?: string;
  danger?: boolean;
  onClick?: ()=> void;
}

export default function Header({ onToggleSidebar, sidebarCollapsed }: HeaderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
// close dropdown when clicked outside
  useEffect(()=>{
    function handleMouseClickOutside(e: MouseEvent){
      if(dropdownRef.current && !dropdownRef.current.contains(e.target as Node)){
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleMouseClickOutside);
    return () => document.removeEventListener("mousedown",handleMouseClickOutside);
  },[])


  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "AD";

  return (
    <header className="h-16 bg-[#0f2035] border-b border-white/[0.06] flex items-center px-5 gap-4 shrink-0">
      {/* Sidebar toggle */}
      <button
        onClick={onToggleSidebar}
        className="w-8 h-8 flex flex-col justify-center items-center gap-1.5 rounded-lg hover:bg-white/8 transition-colors shrink-0"
        title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <span className="w-4 h-px bg-white/50" />
        <span className="w-4 h-px bg-white/50" />
        <span className="w-4 h-px bg-white/50" />
      </button>

      {/* Page breadcrumb / search */}
      <div className="flex-1 flex items-center gap-3">
        <div className="relative hidden sm:block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25 text-sm pointer-events-none">🔍</span>
          <input
            type="text"
            placeholder="Search..."
            className="h-9 w-56 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-white/25 pl-9 pr-4 focus:outline-none focus:border-[#1e70c9] transition-colors"
          />
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white/50 hover:text-white">
          🔔
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#1e70c9] rounded-full" />
        </button>

        

        
        {/* Avatar dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex items-center gap-2.5 px-2 py-1 rounded-xl hover:bg-white/5 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-[#1e70c9]/30 border border-[#1e70c9]/40 flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-[#5aabff]">{initials}</span>
            </div>
            {/* {user?.name && (
              <span className="text-sm text-white/60 hidden md:block">{user.name}</span>
            )} */}

          {/* Chevron */}
            <svg
              className={`w-3.5 h-3.5 text-white/30 transition-transform duration-200 hidden md:block ${dropdownOpen ? "rotate-180" : ""}`}
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
            </button>
           {/* Dropdown menu */}
          {dropdownOpen && (
            <div className="absolute right-0 top-12 w-52 bg-[#0f2035] border border-white/[0.08] rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.4)] overflow-hidden z-50">

              {/* User info */}
              <div className="px-4 py-3 border-b border-white/[0.06]">
                <p className="text-sm font-medium text-white truncate">{user?.name ?? "Admin"}</p>
                <p className="text-xs text-white/35 truncate">{user?.email ?? ""}</p>
              </div>

              {/* Menu items */}
               <div className="py-1.5">
                <DropdownItem
                  icon="👤"
                  label="My Profile"
                  onClick={() => { setDropdownOpen(false); navigate("/profile"); }}
                />
                <DropdownItem
                  icon="🔑"
                  label="Change Password"
                  onClick={() => { setDropdownOpen(false); navigate("/change-password"); }}
                />
              </div>
               <div className="border-t border-white/[0.06] py-1.5">
                <DropdownItem
                  icon="🚪"
                  label="Logout"
                  danger
                  onClick={handleLogout}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function DropdownItem({
  icon,
  label,
  danger = false,
  onClick ,
}: DropdownOption) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left
        ${danger
          ? "text-red-400 hover:bg-red-500/10"
          : "text-white/60 hover:text-white hover:bg-white/5"
        }
      `}
    >
      <span className="text-base w-5 text-center">{icon}</span>
      {label}
    </button>
  );
}