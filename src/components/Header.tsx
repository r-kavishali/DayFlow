
import {
  Bell,
  Search,
  Sun,
  Moon,
  CalendarDays,
} from "lucide-react";

interface HeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  displayName: string;
}

export default function Header({
  theme,
  onToggleTheme,
  displayName,
}: HeaderProps) {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const isDark = theme === "dark";

  return (
    <header className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

      {/* Welcome Section */}
      <div>
        <div className="flex items-center gap-2">
          <h1
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: "var(--text-primary)" }}
          >
            Good Morning, {displayName}
          </h1>

          <Sun size={24} className="text-amber-500" />
        </div>

        <p
          className="mt-2 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          A fresh day to plan, focus and make progress.
        </p>
      </div>

      {/* Header Actions */}
      <div className="flex flex-wrap items-center gap-3">

        {/* Search */}
        <div
          className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border px-3 py-3 sm:flex-none sm:px-4"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
          }}
        >
          <Search
            size={18}
            style={{ color: "var(--text-muted)" }}
          />

          <input
            type="text"
            placeholder="Search tasks, events..."
            className="w-full min-w-0 bg-transparent text-sm outline-none sm:w-40"
            style={{ color: "var(--text-primary)" }}
          />

          <span
            className="hidden rounded-md px-2 py-1 text-xs sm:inline"
            style={{
              backgroundColor: "var(--bg-hover)",
              color: "var(--text-secondary)",
            }}
          >
            Ctrl K
          </span>
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-xl border p-3 transition-colors hover:opacity-75"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          <Bell size={19} />
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          title={`Switch to ${isDark ? "light" : "dark"} mode`}
          className="rounded-xl border p-3 transition-all hover:scale-105"
          style={{
            backgroundColor: "var(--bg-card)",
            borderColor: "var(--border-color)",
            color: "var(--accent)",
          }}
        >
          {isDark ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        {/* Date */}
        <div
          className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium"
          style={{ color: "var(--text-secondary)" }}
        >
          <CalendarDays size={17} />
          {formattedDate}
        </div>

      </div>
    </header>
  );
}