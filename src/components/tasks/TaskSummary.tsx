
import {
  ListTodo,
  CheckCircle2,
  Clock3,
  AlertCircle,
} from "lucide-react";

const summaries = [
  {
    title: "Total Tasks",
    value: "12",
    description: "All your current tasks",
    icon: ListTodo,
    color: "#8B6B4F",
    background: "#F1E4D8",
  },
  {
    title: "Completed",
    value: "5",
    description: "Tasks successfully finished",
    icon: CheckCircle2,
    color: "#52783D",
    background: "#E6EEDC",
  },
  {
    title: "In Progress",
    value: "4",
    description: "Currently being worked on",
    icon: Clock3,
    color: "#496B9B",
    background: "#E3EAF4",
  },
  {
    title: "Overdue",
    value: "3",
    description: "Require your attention",
    icon: AlertCircle,
    color: "#B65C50",
    background: "#F5E3DF",
  },
];

export default function TaskSummary() {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
      {summaries.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border p-5 transition-all hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-color)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.title}
                </p>

                <h3
                  className="mt-3 text-3xl font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.value}
                </h3>
              </div>

              <div
                className="rounded-xl p-3"
                style={{
                  backgroundColor:
                    document.documentElement.dataset.theme === "dark"
                      ? "var(--accent-soft)"
                      : item.background,
                  color:
                    document.documentElement.dataset.theme === "dark"
                      ? "var(--accent-text)"
                      : item.color,
                }}
              >
                <Icon size={21} strokeWidth={1.8} />
              </div>
            </div>

            <p
              className="mt-3 text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              {item.description}
            </p>
          </div>
        );
      })}
    </section>
  );
}
