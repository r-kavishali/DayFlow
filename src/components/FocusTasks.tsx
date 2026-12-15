
import { useState } from "react";
import { Check, ListTodo, Plus } from "lucide-react";

interface Task {
  id: number;
  title: string;
  category: string;
  completed: boolean;
}

export default function FocusTasks() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Finish dashboard UI",
      category: "Project",
      completed: false,
    },
    {
      id: 2,
      title: "Review project documentation",
      category: "Project",
      completed: true,
    },
    {
      id: 3,
      title: "Revise for DCCN II",
      category: "Study",
      completed: false,
    },
    {
      id: 4,
      title: "Plan next development sprint",
      category: "Planning",
      completed: false,
    },
  ]);

  const toggleTask = (id: number) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <section className="rounded-2xl border border-[#EAE3DB] bg-white/70 p-5 shadow-sm">

      {/* Section Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ListTodo size={20} className="text-[#665F57]" />

          <h2 className="text-lg font-semibold text-[#292722]">
            Focus Tasks
          </h2>
        </div>

        <button
          type="button"
          className="flex items-center gap-1 text-sm font-medium text-[#8B6B4F] hover:underline"
        >
          <Plus size={16} />
          Add Task
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#F8F5F0]"
          >
            <button
              type="button"
              onClick={() => toggleTask(task.id)}
              aria-label={`Mark ${task.title} ${
                task.completed ? "incomplete" : "complete"
              }`}
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                task.completed
                  ? "border-[#8B6B4F] bg-[#8B6B4F] text-white"
                  : "border-[#C8BFB5] text-transparent hover:border-[#8B6B4F]"
              }`}
            >
              {task.completed && <Check size={13} />}
            </button>

            <span
              className={`min-w-0 flex-1 text-sm ${
                task.completed
                  ? "text-[#A39C94] line-through"
                  : "font-medium text-[#292722]"
              }`}
            >
              {task.title}
            </span>

            <span
              className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium ${
                task.category === "Project"
                  ? "bg-[#F1E4D8] text-[#74553B]"
                  : task.category === "Study"
                  ? "bg-[#EDE3F3] text-[#8051A0]"
                  : "bg-[#E3EAF4] text-[#496B9B]"
              }`}
            >
              {task.category}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-5 border-t border-[#EAE3DB] pt-4">
        <div className="flex items-center justify-between text-xs text-[#89827A]">
          <span>
            {tasks.filter((task) => task.completed).length} of {tasks.length} completed
          </span>

          <span>
            {Math.round(
              (tasks.filter((task) => task.completed).length /
                tasks.length) * 100
            )}% complete
          </span>
        </div>
      </div>

    </section>
  );
}
