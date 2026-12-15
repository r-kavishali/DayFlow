
import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  Sparkles,
  ChartNoAxesCombined,
  Settings,
  Leaf,
  ChevronRight,
} from "lucide-react";

const navigationItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Tasks", icon: CheckSquare },
  { label: "Calendar", icon: CalendarDays },
  { label: "AI Planner", icon: Sparkles },
  { label: "Insights", icon: ChartNoAxesCombined },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-16 shrink-0 flex-col border-r border-[#EAE3DB] bg-[#F8F5F0] px-2 py-6 text-[#292722] sm:w-20 lg:w-64 lg:px-5">

      {/* Brand */}
      <div className="mb-10 flex items-center justify-center gap-3 px-1 lg:justify-start lg:px-2">
        <Leaf size={27} strokeWidth={1.8} className="shrink-0" />

        <span className="hidden text-xl font-bold tracking-tight lg:inline">
          DAYFLOW
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          const active = index === 0;

          return (
            <button
              key={item.label}
              title={item.label}
              className={`flex w-full items-center justify-center gap-3 rounded-xl px-2 py-3 text-sm font-medium transition-colors lg:justify-start lg:px-4 ${
                active
                  ? "bg-[#EBDCCB] text-[#33291F]"
                  : "text-[#77716A] hover:bg-[#EFE9E1] hover:text-[#292722]"
              }`}
            >
              <Icon size={19} strokeWidth={1.8} className="shrink-0" />

              <span className="hidden lg:inline">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Settings */}
      <div className="border-t border-[#EAE3DB] pt-4">
        <button
          title="Settings"
          className="flex w-full items-center justify-center gap-3 rounded-xl px-2 py-3 text-sm text-[#77716A] hover:bg-[#EFE9E1] lg:justify-start lg:px-4"
        >
          <Settings size={19} className="shrink-0" />

          <span className="hidden lg:inline">
            Settings
          </span>
        </button>
      </div>

      {/* Profile */}
      <div className="mt-5 flex items-center justify-center gap-3 rounded-xl border border-[#EAE3DB] bg-white/60 p-2 lg:justify-start lg:p-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EBDCCB] font-semibold text-[#66513D]">
          K
        </div>

        <div className="hidden min-w-0 flex-1 lg:block">
          <p className="text-sm font-semibold">
            Kavishali
          </p>

          <p className="text-xs text-[#89827A]">
            Personal Workspace
          </p>
        </div>

        <ChevronRight
          size={17}
          className="hidden shrink-0 text-[#89827A] lg:block"
        />
      </div>

    </aside>
  );
}
