import { useAuth } from "../context/AuthContext";
//types

interface StatCard {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
}

interface ActivityItem {
  user: string;
  action: string;
  time: string;
  initials: string;
}

//data

// const STATS: StatCard[] = [
//   { label: "Total Users",      value: "12,489", change: "+8.2% this month",  positive: true,  icon: "👥" },
//   { label: "Active Courses",   value: "340",    change: "+12 this week",     positive: true,  icon: "📚" },
//   { label: "Certificates",     value: "4,821",  change: "+3.1% this month",  positive: true,  icon: "🎓" },
//   { label: "Pending Reviews",  value: "27",     change: "-4 since yesterday", positive: false, icon: "📋" },
// ];

// const ACTIVITY: ActivityItem[] = [
//   { initials: "RK", user: "Ravi Kumar",    action: "Enrolled in React Masterclass",       time: "2 min ago"  },
//   { initials: "PS", user: "Priya Sharma",  action: "Completed Python Bootcamp",           time: "18 min ago" },
//   { initials: "AJ", user: "Aryan Joshi",   action: "Certificate issued — AWS Practitioner", time: "1 hr ago" },
//   { initials: "NM", user: "Neha Mehta",    action: "Account created",                    time: "2 hr ago"   },
//   { initials: "SK", user: "Suresh K.",     action: "Course submission pending review",   time: "3 hr ago"   },
// ];

// Page 

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-6 max-w-6xl">
      <PageHeader name={user?.name} />
      {/* <StatsGrid /> */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* <RecentActivity /> */}
        {/* <QuickActions /> */}
      </div>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function PageHeader({ name }: { name?: string }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="font-syne text-2xl font-bold text-white">
          {greeting}{name ? `, ${name.split(" ")[0]}` : ""} 👋
        </h1>
        <p className="text-sm text-white/40 mt-1">Here's what's happening on your platform today.</p>
      </div>
      <div className="text-xs text-white/25 hidden sm:block">
        {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
      </div>
    </div>
  );
}

// function StatsGrid() {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
//       {STATS.map((s) => (
//         <StatCard key={s.label} {...s} />
//       ))}
//     </div>
//   );
// }

// function StatCard({ label, value, change, positive, icon }: StatCard) {
//   return (
//     <div className="bg-[#0f2035] border border-white/[0.06] rounded-2xl p-5 flex flex-col gap-3 hover:border-white/10 transition-colors">
//       <div className="flex items-center justify-between">
//         <span className="text-xs text-white/40 uppercase tracking-widest">{label}</span>
//         <span className="text-base">{icon}</span>
//       </div>
//       <div className="font-syne text-3xl font-bold text-white">{value}</div>
//       <div className={`text-xs font-medium ${positive ? "text-emerald-400" : "text-red-400"}`}>
//         {change}
//       </div>
//     </div>
//   );
// }

// function RecentActivity() {
//   return (
//     <div className="lg:col-span-2 bg-[#0f2035] border border-white/[0.06] rounded-2xl p-5 flex flex-col gap-4">
//       <div className="flex items-center justify-between">
//         <h2 className="font-syne text-sm font-semibold text-white">Recent Activity</h2>
//         <button className="text-xs text-[#5aabff] hover:text-white transition-colors">View all</button>
//       </div>

//       {/* <div className="flex flex-col gap-3">
//         {ACTIVITY.map((a, i) => (
//           <ActivityRow key={i} {...a} />
//         ))}
//       </div> */}
//     </div>
//   );
// }

// function ActivityRow({ initials, user, action, time }: ActivityItem) {
//   return (
//     <div className="flex items-start gap-3 py-2 border-b border-white/[0.04] last:border-0">
//       <div className="w-8 h-8 rounded-full bg-[#1e70c9]/25 border border-[#1e70c9]/30 flex items-center justify-center shrink-0">
//         <span className="text-[10px] font-bold text-[#5aabff]">{initials}</span>
//       </div>
//       <div className="flex-1 min-w-0">
//         <p className="text-sm text-white/80 font-medium truncate">{user}</p>
//         <p className="text-xs text-white/35 truncate">{action}</p>
//       </div>
//       <span className="text-[11px] text-white/20 shrink-0 pt-0.5">{time}</span>
//     </div>
//   );
// }

// function QuickActions() {
//   const actions = [
//     { label: "Add User",        icon: "➕", path: "/users/new"    },
//     { label: "Create Course",   icon: "📝", path: "/courses/new"  },
//     { label: "View Reports",    icon: "📊", path: "/reports"      },
//     { label: "Manage Settings", icon: "⚙",  path: "/settings"    },
//   ];

//   return (
//     <div className="bg-[#0f2035] border border-white/[0.06] rounded-2xl p-5 flex flex-col gap-4">
//       <h2 className="font-syne text-sm font-semibold text-white">Quick Actions</h2>
//       <div className="flex flex-col gap-2">
//         {actions.map((a) => (
//           <a
//             key={a.label}
//             href={a.path}
//             className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.07] hover:border-white/10 transition-colors text-sm text-white/60 hover:text-white"
//           >
//             <span>{a.icon}</span>
//             <span>{a.label}</span>
//           </a>
//         ))}
//       </div>
//     </div>
//   );
// }