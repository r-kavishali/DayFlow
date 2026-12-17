
import {
  Circle,
  CheckCircle2,
  CalendarDays,
  MoreHorizontal,
} from "lucide-react";

const tasks = [
  {
    id: 1,
    title: "Complete DAYFLOW dashboard",
    description: "Finish the dashboard layout and review the UI components.",
    category: "Project",
    priority: "High",
    dueDate: "Today",
    status: "In Progress",
    completed: false,
  },
  {
    id: 2,
    title: "Revise Computer Networks",
    description: "Review VLANs, STP and network forwarding concepts.",
    category: "Study",
    priority: "High",
    dueDate: "Today",
    status: "Pending",
    completed: false,
  },
  {
    id: 3,
    title: "Prepare weekly development plan",
    description: "Organise the upcoming development tasks for both projects.",
    category: "Planning",
    priority: "Medium",
    dueDate: "Tomorrow",
    status: "Pending",
    completed: false,
  },
  {
    id: 4,
    title: "Review project requirements",
    description: "Check the initial requirements and project scope.",
    category: "Project",
    priority: "Low",
    dueDate: "18 Dec 2026",
    status: "Completed",
    completed: true,
  },
  {
    id: 5,
    title: "Complete assignment research",
    description: "Collect and organise relevant academic references.",
    category: "Study",
    priority: "Medium",
    dueDate: "20 Dec 2026",
    status: "In Progress",
    completed: false,
  },
];

const priorityStyles: Record<
  string,
  { color: string; background: string }
> = {
  High: {
    color: "#B65C50",
    background: "#F5E3DF",
  },
  Medium: {
    color: "#98702F",
    background: "#F5EDD9",
  },
  Low: {
    color: "#52783D",
    background: "#E6EEDC",
  },
};

const categoryStyles: Record<
  string,
  { color: string; background: string }
> = {
  Project: {
    color: "#74553B",
    background: "#F1E4D8",
  },
  Study: {
    color: "#8051A0",
    background: "#EDE3F3",
  },
  Planning: {
    color: "#496B9B",
    background: "#E3EAF4",
  },
};

export default function TaskList() {
  return (
    <section
      className="overflow-hidden rounded-2xl border"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-color)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      {/* List Header */}
      <div
        className="flex items-center justify-between border-b px-5 py-4"
        style={{ borderColor: "var(--border-color)" }}
      >
        <div>
          <h3
            className="font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            All Tasks
          </h3>

          <p
            className="mt-1 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Your current tasks and responsibilities
          </p>
        </div>

        <span
          className="rounded-lg px-3 py-1.5 text-xs font-medium"
          style={{
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent-text)",
          }}
        >
          {tasks.length} Tasks
        </span>
      </div>

      {/* Task Rows */}
      <div>
        {tasks.map((task, index) => {
          const priority = priorityStyles[task.priority];
          const category = categoryStyles[task.category];

          return (
            <div
              key={task.id}
              className="flex flex-col gap-3 px-5 py-5 transition-colors hover:bg-[var(--bg-hover)] sm:flex-row sm:items-center"
              style={{
                borderBottom:
                  index !== tasks.length - 1
                    ? "1px solid var(--border-color)"
                    : "none",
              }}
            >
              {/* Task Information */}
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <div
                  className="mt-0.5 shrink-0"
                  style={{
                    color: task.completed
                      ? "var(--accent)"
                      : "var(--text-muted)",
                  }}
                >
                  {task.completed ? (
                    <CheckCircle2 size={20} />
                  ) : (
                    <Circle size={20} />
                  )}
                </div>

                <div className="min-w-0">
                  <h4
                    className={`text-sm font-semibold ${
                      task.completed ? "line-through opacity-60" : ""
                    }`}
                    style={{ color: "var(--text-primary)" }}
                  >
                    {task.title}
                  </h4>

                  <p
                    className="mt-1 text-xs leading-5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {task.description}
                  </p>

                  {/* Category and Priority */}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-md px-2.5 py-1 text-xs font-medium"
                      style={{
                        color: category.color,
                        backgroundColor: category.background,
                      }}
                    >
                      {task.category}
                    </span>

                    <span
                      className="rounded-md px-2.5 py-1 text-xs font-medium"
                      style={{
                        color: priority.color,
                        backgroundColor: priority.background,
                      }}
                    >
                      {task.priority} Priority
                    </span>
                  </div>
                </div>
              </div>

              {/* Due Date and Status */}
              <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <CalendarDays size={15} />
                  {task.dueDate}
                </div>

                <span
                  className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium"
                  style={{
                    backgroundColor: task.completed
                      ? "var(--accent-soft)"
                      : "var(--bg-hover)",
                    color: task.completed
                      ? "var(--accent-text)"
                      : "var(--text-secondary)",
                  }}
                >
                  {task.status}
                </span>

                <button
                  type="button"
                  aria-label={`More options for ${task.title}`}
                  className="rounded-lg p-2 transition-colors hover:bg-[var(--bg-hover)]"
                  style={{ color: "var(--text-muted)" }}
                >
                  <MoreHorizontal size={18} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
