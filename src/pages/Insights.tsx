
import { useState } from "react";

import {
  ChartNoAxesCombined,
  CheckCircle2,
  Target,
  Clock3,
  TrendingUp,
} from "lucide-react";

const reports = {
  current: {
    days: [
      { day: "Mon", planned: 5, completed: 4 },
      { day: "Tue", planned: 4, completed: 3 },
      { day: "Wed", planned: 6, completed: 5 },
      { day: "Thu", planned: 5, completed: 4 },
      { day: "Fri", planned: 6, completed: 5 },
      { day: "Sat", planned: 3, completed: 2 },
      { day: "Sun", planned: 1, completed: 1 },
    ],
    categories: [
      { name: "Project", tasks: 11, minutes: 540, color: "#9B8065" },
      { name: "Study", tasks: 7, minutes: 330, color: "#9D87B7" },
      { name: "Planning", tasks: 4, minutes: 150, color: "#91A780" },
      { name: "Personal", tasks: 2, minutes: 90, color: "#8BA3BF" },
    ],
  },

  previous: {
    days: [
      { day: "Mon", planned: 4, completed: 3 },
      { day: "Tue", planned: 5, completed: 4 },
      { day: "Wed", planned: 4, completed: 2 },
      { day: "Thu", planned: 5, completed: 4 },
      { day: "Fri", planned: 4, completed: 3 },
      { day: "Sat", planned: 3, completed: 2 },
      { day: "Sun", planned: 1, completed: 1 },
    ],
    categories: [
      { name: "Project", tasks: 8, minutes: 420, color: "#9B8065" },
      { name: "Study", tasks: 6, minutes: 300, color: "#9D87B7" },
      { name: "Planning", tasks: 3, minutes: 120, color: "#91A780" },
      { name: "Personal", tasks: 2, minutes: 60, color: "#8BA3BF" },
    ],
  },
};

type Period = keyof typeof reports;

const panel =
  "min-w-0 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 sm:p-5";

export default function Insights() {
  const [period, setPeriod] = useState<Period>("current");

  const report = reports[period];

  const completed = report.days.reduce(
    (total, day) => total + day.completed,
    0
  );

  const planned = report.days.reduce(
    (total, day) => total + day.planned,
    0
  );

  const completionRate = planned
    ? Math.round((completed / planned) * 100)
    : 0;

  const totalMinutes = report.categories.reduce(
    (total, category) => total + category.minutes,
    0
  );

  const focusHours = (totalMinutes / 60).toFixed(1);
  const dailyAverage = (completed / report.days.length).toFixed(1);

  const maximum = Math.max(
    1,
    ...report.days.map((day) => day.planned)
  );

  const bestDay = report.days.reduce((best, day) =>
    day.completed > best.completed ? day : best
  );

  const statistics = [
    {
      title: "Tasks Completed",
      value: completed,
      description: `${planned} tasks planned`,
      icon: CheckCircle2,
      background: "#E6EEDC",
      color: "#52783D",
    },
    {
      title: "Completion Rate",
      value: `${completionRate}%`,
      description: "Completed tasks",
      icon: Target,
      background: "#EDE3F3",
      color: "#8051A0",
    },
    {
      title: "Focus Time",
      value: `${focusHours}h`,
      description: "Total recorded hours",
      icon: Clock3,
      background: "#E3EAF4",
      color: "#496B9B",
    },
    {
      title: "Daily Average",
      value: dailyAverage,
      description: "Completed tasks per day",
      icon: TrendingUp,
      background: "#F1E4D8",
      color: "#74553B",
    },
  ];

  return (
    <div className="mt-9 space-y-6">
      {/* Page heading */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <ChartNoAxesCombined
              size={24}
              className="text-[var(--accent)]"
            />
            My Insights
          </h2>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Understand your productivity and track your progress.
          </p>
        </div>

        <select
          aria-label="Reporting period"
          value={period}
          onChange={(e) => setPeriod(e.target.value as Period)}
          className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-3 text-sm font-medium text-[var(--text-primary)]"
        >
          <option value="current">This week</option>
          <option value="previous">Last week</option>
        </select>
      </section>

      {/* Overview statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {statistics.map((stat) => {
          const Icon = stat.icon;

          return (
            <article key={stat.title} className={panel}>
              <div
                className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: stat.background,
                  color: stat.color,
                }}
              >
                <Icon size={21} />
              </div>

              <p className="text-sm font-medium text-[var(--text-secondary)]">
                {stat.title}
              </p>

              <h3 className="mt-2 text-3xl font-bold">
                {stat.value}
              </h3>

              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                {stat.description}
              </p>
            </article>
          );
        })}
      </section>

      {/* Productivity chart and categories */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        {/* Weekly productivity */}
        <section className={panel}>
          <h3 className="text-lg font-semibold">
            Weekly Productivity
          </h3>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Compare your planned and completed tasks.
          </p>

          {/* Chart legend */}
          <div className="my-5 flex flex-wrap gap-4 text-xs text-[var(--text-secondary)]">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-[var(--accent)]" />
              Completed
            </span>

            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-[var(--accent-soft)]" />
              Planned
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-4">
            {report.days.map((day) => (
              <div
                key={day.day}
                className="flex min-w-0 flex-col items-center"
              >
                <span className="mb-2 text-xs font-semibold">
                  {day.completed}/{day.planned}
                </span>

                <div
                  className="relative h-40 w-full max-w-12"
                  role="img"
                  aria-label={`${day.day}: ${day.completed} of ${day.planned} tasks completed`}
                >
                  <div
                    className="absolute bottom-0 w-full rounded-t-lg"
                    style={{
                      height: `${(day.planned / maximum) * 100}%`,
                      backgroundColor: "var(--accent-soft)",
                    }}
                  />

                  <div
                    className="absolute bottom-0 w-full rounded-t-lg transition-all duration-300"
                    style={{
                      height: `${(day.completed / maximum) * 100}%`,
                      backgroundColor: "var(--accent)",
                    }}
                  />
                </div>

                <span className="mt-3 text-xs text-[var(--text-secondary)]">
                  {day.day}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Task categories */}
        <section className={panel}>
          <h3 className="text-lg font-semibold">
            Task Categories
          </h3>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Distribution of completed tasks.
          </p>

          <div className="mt-6 space-y-5">
            {report.categories.map((category) => {
              const percentage = completed
                ? Math.round((category.tasks / completed) * 100)
                : 0;

              return (
                <div key={category.name}>
                  <div className="mb-2 flex items-center justify-between gap-2 text-sm">
                    <span className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />

                      {category.name}
                    </span>

                    <span className="text-xs text-[var(--text-secondary)]">
                      {category.tasks} tasks · {percentage}%
                    </span>
                  </div>

                  <div
                    className="h-2.5 overflow-hidden rounded-full bg-[var(--bg-hover)]"
                    role="progressbar"
                    aria-label={`${category.name} task share`}
                    aria-valuenow={percentage}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: category.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Time allocation and performance */}
      <div className="grid gap-5 xl:grid-cols-2">
        <section className={panel}>
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <Clock3
              size={20}
              className="text-[var(--accent)]"
            />
            Time Allocation
          </h3>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            See where your recorded time was spent.
          </p>

          <div className="mt-5 space-y-5">
            {report.categories.map((category) => {
              const percentage = totalMinutes
                ? (category.minutes / totalMinutes) * 100
                : 0;

              return (
                <div key={category.name}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>{category.name}</span>

                    <span className="font-medium">
                      {(category.minutes / 60).toFixed(1)}h
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-[var(--bg-hover)]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: category.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Performance summary */}
        <section className={panel}>
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <TrendingUp
              size={20}
              className="text-[var(--accent)]"
            />
            Performance Summary
          </h3>

          <div className="mt-5 rounded-xl bg-[var(--accent-soft)] p-4 text-[var(--accent-text)]">
            <p className="text-sm font-medium">
              Completion overview
            </p>

            <h4 className="mt-2 text-3xl font-bold">
              {completionRate}%
            </h4>

            <p className="mt-2 text-sm">
              You completed {completed} out of {planned} planned tasks.
            </p>
          </div>

          <div className="mt-5 divide-y divide-[var(--border-color)]">
            <div className="flex items-center justify-between gap-3 py-4">
              <span className="text-sm text-[var(--text-secondary)]">
                Most productive day
              </span>

              <span className="text-sm font-semibold">
                {bestDay.day} · {bestDay.completed} tasks
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 py-4">
              <span className="text-sm text-[var(--text-secondary)]">
                Outstanding tasks
              </span>

              <span className="text-sm font-semibold">
                {planned - completed}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 py-4">
              <span className="text-sm text-[var(--text-secondary)]">
                Total focus time
              </span>

              <span className="text-sm font-semibold">
                {focusHours} hours
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Data source information */}
      <p className="text-center text-xs text-[var(--text-secondary)]">
        Demonstration analytics using sample data. Live productivity
        tracking will be connected in a future update.
      </p>
    </div>
  );
}
