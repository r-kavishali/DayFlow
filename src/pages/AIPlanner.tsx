import type {
  UserPreferences,
} from "../services/preferencesService";
import { useState } from "react";
import {
  Sparkles,
  Clock3,
  CheckCircle2,
  ListTodo,
  RotateCcw,
} from "lucide-react";

const tasks = [
  {
    id: 1,
    title: "Complete DAYFLOW dashboard",
    duration: 90,
    priority: 1,
  },
  {
    id: 2,
    title: "Revise Computer Networks",
    duration: 60,
    priority: 1,
  },
  {
    id: 3,
    title: "Prepare weekly development plan",
    duration: 30,
    priority: 2,
  },
  {
    id: 5,
    title: "Complete assignment research",
    duration: 75,
    priority: 2,
  },
];

type Block = {
  title: string;
  start: number;
  end: number;
  isBreak: boolean;
};

type Plan = {
  blocks: Block[];
  unscheduled: string[];
};

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const formatTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

const panel =
  "min-w-0 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 sm:p-5";

const field =
  "w-full min-w-0 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-2 text-sm text-[var(--text-primary)]";

interface AIPlannerProps {
  preferences: UserPreferences;
}

export default function AIPlanner({
  preferences,
}: AIPlannerProps) {
  const [start, setStart] =
    useState(preferences.startTime);

  const [end, setEnd] =
    useState(preferences.endTime);

  const [focus, setFocus] =
    useState<string>(preferences.planningFocus);
  const [selected, setSelected] = useState(
    tasks.map((task) => task.id)
  );

  const [plan, setPlan] = useState<Plan | null>(null);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");

  function clearPlan() {
    setPlan(null);
    setAccepted(false);
    setError("");
  }

  function reset() {
  setStart(preferences.startTime);
  setEnd(preferences.endTime);
  setFocus(preferences.planningFocus);

  setSelected(tasks.map((task) => task.id));

  clearPlan();
}

  function generatePlan() {
    clearPlan();

    const first = toMinutes(start);
    const last = toMinutes(end);

    if (
      !Number.isFinite(first) ||
      !Number.isFinite(last) ||
      first >= last
    ) {
      setError("Choose a valid start and end time on the same day.");
      return;
    }

    const chosen = tasks.filter((task) =>
      selected.includes(task.id)
    );

    if (!chosen.length) {
      setError("Select at least one task.");
      return;
    }

    chosen.sort((a, b) =>
      focus === "shortest"
        ? a.duration - b.duration
        : a.priority - b.priority
    );

    const blocks: Block[] = [];
    const unscheduled: string[] = [];

    let cursor = first;

    for (const task of chosen) {
      const gap =
          blocks.length > 0 ? preferences.breakDuration : 0;

      if (cursor + gap + task.duration > last) {
        unscheduled.push(task.title);
        continue;
      }

      if (gap) {
        blocks.push({
          title: "Short break",
          start: cursor,
          end: cursor + gap,
          isBreak: true,
        });

        cursor += gap;
      }

      blocks.push({
        title: task.title,
        start: cursor,
        end: cursor + task.duration,
        isBreak: false,
      });

      cursor += task.duration;
    }

    setPlan({ blocks, unscheduled });
  }

  return (
    <div className="mt-9 space-y-6">
      {/* Page heading */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <Sparkles
              size={24}
              className="text-[var(--accent)]"
            />
            AI Planner
          </h2>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Build a realistic schedule around your priorities and
            available time.
          </p>
        </div>

        <button
          type="button"
          onClick={reset}
          className="flex items-center gap-2 rounded-xl bg-[var(--accent-soft)] px-4 py-3 text-sm font-semibold text-[var(--accent-text)]"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        {/* Planning preferences */}
        <section className={panel}>
          <h3 className="text-lg font-semibold">
            Planning preferences
          </h3>

          <div className="mt-5 space-y-5">
            {/* Available time */}
            <div>
              <p className="mb-2 text-sm font-medium">
                Available time
              </p>

              <div className="grid grid-cols-2 gap-3">
                <label className="min-w-0 text-xs text-[var(--text-secondary)]">
                  Start

                  <input
                    type="time"
                    value={start}
                    className={field + " mt-1"}
                    onChange={(e) => {
                      setStart(e.target.value);
                      clearPlan();
                    }}
                  />
                </label>

                <label className="min-w-0 text-xs text-[var(--text-secondary)]">
                  End

                  <input
                    type="time"
                    value={end}
                    className={field + " mt-1"}
                    onChange={(e) => {
                      setEnd(e.target.value);
                      clearPlan();
                    }}
                  />
                </label>
              </div>
            </div>

            {/* Planning focus */}
            <label className="block text-sm font-medium">
              Planning focus

              <select
                value={focus}
                className={field + " mt-2"}
                onChange={(e) => {
                  setFocus(e.target.value);
                  clearPlan();
                }}
              >
                <option value="priority">
                  Highest priority first
                </option>

                <option value="shortest">
                  Shortest tasks first
                </option>
              </select>
            </label>

            {/* Task selection */}
            <div>
              <h4 className="flex items-center gap-2 text-sm font-semibold">
                <ListTodo size={17} />
                Select tasks
              </h4>

              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Sample tasks · {selected.length} selected
              </p>

              <div className="mt-3 space-y-2">
                {tasks.map((task) => (
                  <label
                    key={task.id}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border-color)] p-3 hover:bg-[var(--bg-hover)]"
                  >
                    <input
                      type="checkbox"
                      checked={selected.includes(task.id)}
                      className="shrink-0 accent-[var(--accent)]"
                      onChange={(e) => {
                        setSelected((old) =>
                          e.target.checked
                            ? [...old, task.id]
                            : old.filter((id) => id !== task.id)
                        );

                        clearPlan();
                      }}
                    />

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">
                        {task.title}
                      </span>

                      <span className="mt-1 block text-xs text-[var(--text-secondary)]">
                        {task.duration} min ·{" "}
                        {task.priority === 1 ? "High" : "Medium"} priority
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Validation */}
            {error && (
              <p
                role="alert"
                className="text-sm text-[var(--text-primary)]"
              >
                {error}
              </p>
            )}

            {/* Generate button */}
            <button
              type="button"
              onClick={generatePlan}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--bg-card)]"
            >
              <Sparkles size={18} />
              Generate Plan
            </button>

            <p className="text-xs text-[var(--text-secondary)]">
              Local preview using sample tasks.
              Break duration: {preferences.breakDuration} minutes.
              AI integration is not connected yet.
            </p>
          </div>
        </section>

        {/* Suggested schedule */}
        <section
          className={panel + " self-start"}
          aria-live="polite"
        >
          <h3 className="text-lg font-semibold">
            Suggested daily plan
          </h3>

          {!plan ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-center">
              <Clock3
                size={36}
                className="text-[var(--accent)]"
              />

              <p className="font-medium">
                Your plan will appear here
              </p>

              <p className="max-w-xs text-sm text-[var(--text-secondary)]">
                Select your tasks and available hours, then generate
                a plan.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              <p className="text-sm text-[var(--text-secondary)]">
                {
                  plan.blocks.filter((block) => !block.isBreak)
                    .length
                }{" "}
                tasks scheduled
              </p>

              {plan.blocks.map((block) => (
                <div
                  key={block.start}
                  className="flex flex-wrap items-center gap-3"
                >
                  <span className="w-28 shrink-0 text-xs text-[var(--text-secondary)]">
                    {formatTime(block.start)} –{" "}
                    {formatTime(block.end)}
                  </span>

                  <div
                    className="min-w-0 flex-1 rounded-xl p-3"
                    style={{
                      backgroundColor: block.isBreak
                        ? "var(--bg-hover)"
                        : "var(--accent-soft)",
                      color: block.isBreak
                        ? "var(--text-secondary)"
                        : "var(--accent-text)",
                    }}
                  >
                    <p className="text-sm font-medium">
                      {block.title}
                    </p>

                    <p className="mt-1 text-xs">
                      {block.end - block.start} min
                    </p>
                  </div>
                </div>
              ))}

              {/* Unscheduled tasks */}
              {plan.unscheduled.length > 0 && (
                <div className="rounded-xl border border-[var(--border-color)] p-3">
                  <p className="text-sm font-semibold">
                    Not enough time
                  </p>

                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[var(--text-secondary)]">
                    {plan.unscheduled.map((title) => (
                      <li key={title}>{title}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Accept plan */}
              {plan.blocks.length > 0 && (
                <div className="border-t border-[var(--border-color)] pt-4">
                  <button
                    type="button"
                    disabled={accepted}
                    onClick={() => setAccepted(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-soft)] px-4 py-3 text-sm font-semibold text-[var(--accent-text)] disabled:cursor-default"
                  >
                    <CheckCircle2 size={18} />

                    {accepted ? "Plan accepted" : "Accept Plan"}
                  </button>

                  {accepted && (
                    <p className="mt-2 text-xs text-[var(--text-secondary)]">
                      Accepted for this preview session. Not saved to
                      your Calendar yet.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
