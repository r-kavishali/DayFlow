
import { useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
} from "lucide-react";

const demoEvents = [
  { day: 19, title: "DAYFLOW project work", time: "09:00 AM", category: "Project" },
  { day: 19, title: "Study session", time: "02:00 PM", category: "Study" },
  { day: 21, title: "Weekly planning", time: "10:00 AM", category: "Planning" },
  { day: 23, title: "Project review", time: "11:00 AM", category: "Project" },
];

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export default function Calendar() {
  const today = new Date();

  const [month, setMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selected, setSelected] = useState(today);

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const offset = month.getDay();

  const count = new Date(year, monthIndex + 1, 0).getDate();

  const cells = Array.from(
    { length: Math.ceil((offset + count) / 7) * 7 },
    (_, i) => new Date(year, monthIndex, i - offset + 1)
  );

  const eventsFor = (date: Date) =>
    date.getFullYear() === 2026 && date.getMonth() === 11
      ? demoEvents.filter((event) => event.day === date.getDate())
      : [];

  const selectedEvents = eventsFor(selected);

  function moveMonth(direction: number) {
    const next = new Date(year, monthIndex + direction, 1);
    setMonth(next);
    setSelected(next);
  }

  function goToday() {
    setMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelected(today);
  }

  return (
    <div className="mt-9 space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold">
            <CalendarDays size={24} className="text-[var(--accent)]" />
            My Calendar
          </h2>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Organise your schedule and upcoming activities.
          </p>
        </div>

        <button
          type="button"
          onClick={goToday}
          className="rounded-xl bg-[var(--accent-soft)] px-5 py-3 text-sm font-semibold text-[var(--accent-text)]"
        >
          Today
        </button>
      </section>

      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section className="min-w-0 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3 sm:p-5">
          <div className="mb-5 flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold">
              {month.toLocaleDateString("en-GB", {
                month: "long",
                year: "numeric",
              })}
            </h3>

            <div className="flex gap-1">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => moveMonth(-1)}
                className="rounded-lg p-2 hover:bg-[var(--bg-hover)]"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                aria-label="Next month"
                onClick={() => moveMonth(1)}
                className="rounded-lg p-2 hover:bg-[var(--bg-hover)]"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="mb-2 grid grid-cols-7 text-center text-xs font-medium text-[var(--text-secondary)]">
            {weekdays.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((date) => {
              const active = sameDay(date, selected);
              const inMonth = date.getMonth() === monthIndex;
              const events = eventsFor(date);

              return (
                <button
                  key={date.toDateString()}
                  type="button"
                  disabled={!inMonth}
                  aria-pressed={active}
                  aria-current={sameDay(date, today) ? "date" : undefined}
                  aria-label={`${date.toDateString()}, ${events.length} events`}
                  onClick={() => setSelected(date)}
                  className={`flex min-h-14 min-w-0 flex-col items-center gap-1 rounded-lg border p-1 sm:min-h-24 sm:p-2 ${
                    !inMonth
                      ? "opacity-35"
                      : "hover:bg-[var(--bg-hover)]"
                  }`}
                  style={{
                    borderColor: sameDay(date, today)
                      ? "var(--accent)"
                      : "var(--border-color)",
                    backgroundColor: active
                      ? "var(--accent-soft)"
                      : undefined,
                    color: active
                      ? "var(--accent-text)"
                      : "var(--text-primary)",
                  }}
                >
                  <span className="text-sm font-semibold">
                    {date.getDate()}
                  </span>

                  {events.length > 0 && inMonth && (
                    <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10px] text-[var(--bg-card)]">
                      {events.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <section className="self-start rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5">
          <h3 className="font-semibold">Selected day</h3>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {selected.toLocaleDateString("en-GB", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>

          <div className="mt-5 space-y-3">
            {selectedEvents.length === 0 ? (
              <p className="rounded-xl bg-[var(--bg-hover)] p-4 text-sm text-[var(--text-secondary)]">
                No events scheduled for this day.
              </p>
            ) : (
              selectedEvents.map((event) => (
                <article
                  key={event.title}
                  className="rounded-xl border border-[var(--border-color)] p-4"
                >
                  <span className="rounded-md bg-[var(--accent-soft)] px-2 py-1 text-xs text-[var(--accent-text)]">
                    {event.category}
                  </span>

                  <h4 className="mt-3 text-sm font-semibold">
                    {event.title}
                  </h4>

                  <p className="mt-2 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <Clock3 size={15} />
                    {event.time}
                  </p>
                </article>
              ))
            )}
          </div>

          <p className="mt-4 text-xs text-[var(--text-secondary)]">
            Sample events for December 2026.
          </p>
        </section>
      </div>
    </div>
  );
}
