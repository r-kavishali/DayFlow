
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

type Page =
  | "Dashboard"
  | "Tasks"
  | "Calendar"
  | "AI Planner"
  | "Insights"
  | "Settings";

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  displayName: string;
}

const navigationItems = [
  { label: "Dashboard" as const, icon: LayoutDashboard },
  { label: "Tasks" as const, icon: CheckSquare },
  { label: "Calendar" as const, icon: CalendarDays },
  { label: "AI Planner" as const, icon: Sparkles },
  { label: "Insights" as const, icon: ChartNoAxesCombined },
];

export default function Sidebar({
  activePage,
  onNavigate,
  displayName,
}: SidebarProps) {
  return (
    <aside
      className="flex h-screen w-16 shrink-0 flex-col border-r px-2 py-6 sm:w-20 lg:w-64 lg:px-5"
      style={{
        backgroundColor: "var(--bg-secondary)",
        borderColor: "var(--border-color)",
        color: "var(--text-primary)",
      }}
    >
      {/* Branding */}
      <div className="mb-10 flex items-center justify-center gap-3 px-1 lg:justify-start lg:px-2">
        <Leaf
          size={27}
          strokeWidth={1.8}
          className="shrink-0"
        />

        <span className="hidden text-xl font-bold tracking-tight lg:inline">
          DAYFLOW
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.label;

          return (
            <button
              key={item.label}
              type="button"
              title={item.label}
              aria-current={active ? "page" : undefined}
              onClick={() => onNavigate(item.label)}
              className="flex w-full items-center justify-center gap-3 rounded-xl px-2 py-3 text-sm font-medium transition-colors lg:justify-start lg:px-4"
              style={{
                backgroundColor: active
                  ? "var(--accent-soft)"
                  : "transparent",
                color: active
                  ? "var(--accent-text)"
                  : "var(--text-secondary)",
              }}
            >
              <Icon
                size={19}
                strokeWidth={1.8}
                className="shrink-0"
              />

              <span className="hidden lg:inline">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Settings */}
      <div
        className="border-t pt-4"
        style={{ borderColor: "var(--border-color)" }}
      >
        <button
          type="button"
          title="Settings"
          onClick={() => onNavigate("Settings")}
          aria-current={
            activePage === "Settings" ? "page" : undefined
          }
          className="flex w-full items-center justify-center gap-3 rounded-xl px-2 py-3 text-sm font-medium transition-colors lg:justify-start lg:px-4"
          style={{
            backgroundColor:
              activePage === "Settings"
                ? "var(--accent-soft)"
                : "transparent",
            color:
              activePage === "Settings"
                ? "var(--accent-text)"
                : "var(--text-secondary)",
          }}
        >
          <Settings size={19} className="shrink-0" />

          <span className="hidden lg:inline">
            Settings
          </span>
        </button>
      </div>

      {/* Profile */}
      <button
        type="button"
        title="Profile settings"
        onClick={() => onNavigate("Settings")}
        className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl border p-2 text-left lg:justify-start lg:p-3"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-color)",
        }}
      >
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold"
          style={{
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent-text)",
          }}
        >
          {displayName.charAt(0).toUpperCase()}
        </div>

        <div className="hidden min-w-0 flex-1 lg:block">
          <p className="truncate text-sm font-semibold">
            {displayName}
          </p>

          <p
            className="text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Personal Workspace
          </p>
        </div>

        <ChevronRight
          size={17}
          className="hidden shrink-0 lg:block"
          style={{ color: "var(--text-muted)" }}
        />
      </button>
    </aside>
  );
}