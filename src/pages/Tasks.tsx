
import { Plus, ListTodo } from "lucide-react";
import TaskSummary from "../components/tasks/TaskSummary";
import TaskFilters from "../components/tasks/TaskFilters";
import TaskList from "../components/tasks/TaskList";

export default function Tasks() {
  return (
    <div className="mt-9 space-y-6">
      {/* Page Heading */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <ListTodo size={24} style={{ color: "var(--accent)" }} />
            <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              My Tasks
            </h2>
          </div>

          <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
            Organise your responsibilities and keep track of your progress.
          </p>
        </div>

        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
          style={{
            backgroundColor: "var(--accent)",
            color: "#FFFFFF",
          }}
        >
          <Plus size={18} />
          New Task
        </button>
      </section>

      {/* Summary */}
      <TaskSummary />

      {/* Filters */}
      <TaskFilters />

      {/* Task List */}
      <TaskList />
    </div>
  );
}
