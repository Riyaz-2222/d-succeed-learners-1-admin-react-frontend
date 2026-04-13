import { NavLink } from "react-router-dom";
import type { NavItem } from "../types/navItem";
import dsucceedlogo from "../assets/dsucceedlearners-logo.png";
const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard",         path: "/dashboard",  icon: "⊞" },
  { label: "Users", path: "/users",       icon: "👥" },
  { label: "Courses",           path: "/courses",     icon: "📚" },
  { label: "Certificates",      path: "/certificates",icon: "🎓" },
  { label: "Reports",           path: "/reports",     icon: "📊" },
  { label: "Settings",          path: "/settings",    icon: "⚙" },
];
 
interface SidebarProps {
  collapsed: boolean;
}
 // destructuring — { collapsed } pulls it straight out of the props object
export default function Sidebar({ collapsed }: SidebarProps) {
  return (
    <aside
      className={`
        bottom-0 bg-[#0f2035] border-r border-white/[0.06]
        flex flex-col transition-all duration-300
        ${collapsed ? "w-16" : "w-60"}
      `}
    >
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-4 border-b border-white/[0.06] shrink-0">
        <div className="w-8 h-8 rounded-lg  flex items-center justify-center shrink-0">
          <img src={dsucceedlogo} alt="Logo"/>
        </div>
        {!collapsed && (
          <span className="font-syne text-[14px] font-semibold text-white whitespace-nowrap">
            Succeed<span className="text-[#5aabff]">Admin</span>
          </span>
        )}
      </div>
 
      {/* Nav */}
      <nav className="flex-1 py-4 flex flex-col gap-1 px-2 overflow-y-auto">
        {!collapsed && (
          <p className="text-[10px] text-white/25 uppercase tracking-widest px-2 mb-2">Main Menu</p>
        )}
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors duration-150
              ${isActive
                ? "bg-[#1e70c9]/20 text-[#5aabff] font-medium"
                : "text-white/50 hover:text-white hover:bg-white/5"
              }`
            }
          >
            <span className="text-base w-5 text-center shrink-0">{item.icon}</span>
            {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
 
      {!collapsed && (
        <div className="p-3 border-t border-white/[0.06] shrink-0">
          <p className="text-[11px] text-white/20 leading-relaxed">
            Succeed Learners Admin Portal
          </p>
        </div>
      )}
    </aside>
  );
}
 