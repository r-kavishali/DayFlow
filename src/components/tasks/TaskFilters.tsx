
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

const filters = ["All Tasks", "Today", "Upcoming", "Completed"] as const;

export type TaskFilter = (typeof filters)[number];

export default function TaskFilters() {
  const [activeFilter, setActiveFilter] =
    useState<TaskFilter>("All Tasks");

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All Priorities");

  return (
    <section
      className="rounded-2xl border p-4 sm:p-5"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-color)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const active = activeFilter === filter;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className="rounded-xl px-4 py-2 text-sm font-medium transition-colors"
              style={{
                backgroundColor: active
                  ? "var(--accent-soft)"
                  : "transparent",
                color: active
                  ? "var(--accent-text)"
                  : "var(--text-secondary)",
              }}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <div
          className="flex flex-1 items-center gap-2 rounded-xl border px-3 py-3"
          style={{
            backgroundColor: "var(--bg-secondary)",
            borderColor: "var(--border-color)",
          }}
        >
          <Search size={18} style={{ color: "var(--text-muted)" }} />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tasks..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--text-primary)" }}
          />
        </div>

        <div
          className="flex items-center gap-2 rounded-xl border px-3"
          style={{
            backgroundColor: "var(--bg-secondary)",
            borderColor: "var(--border-color)",
          }}
        >
          <SlidersHorizontal
            size={17}
            style={{ color: "var(--text-secondary)" }}
          />

          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            className="bg-transparent py-3 text-sm outline-none"
            style={{ color: "var(--text-primary)" }}
          >
            <option>All Priorities</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </div>
    </section>
  );
}
