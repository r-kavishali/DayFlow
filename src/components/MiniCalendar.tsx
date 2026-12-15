
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";

export default function MiniCalendar() {
  const today = new Date();

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(today.getDate());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  const changeMonth = (direction: number) => {
    setCurrentDate(new Date(year, month + direction, 1));
    setSelectedDate(0);
  };

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <section className="rounded-2xl border border-[#EAE3DB] bg-white/70 p-5 shadow-sm">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarDays size={19} className="text-[#665F57]" />

          <h2 className="text-lg font-semibold text-[#292722]">
            Calendar
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => changeMonth(-1)}
            aria-label="Previous month"
            className="rounded-lg p-2 text-[#77716A] hover:bg-[#F1ECE5]"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => changeMonth(1)}
            aria-label="Next month"
            className="rounded-lg p-2 text-[#77716A] hover:bg-[#F1ECE5]"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Month */}
      <h3 className="mb-5 text-sm font-semibold text-[#292722]">
        {monthName}
      </h3>

      {/* Weekdays */}
      <div className="mb-3 grid grid-cols-7 text-center">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <span
            key={day}
            className="text-xs font-medium text-[#A39C94]"
          >
            {day}
          </span>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-y-2 text-center">
        {days.map((day, index) => {
          const isToday =
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();

          const isSelected = day === selectedDate;

          return (
            <button
              key={index}
              type="button"
              disabled={day === null}
              onClick={() => day && setSelectedDate(day)}
              className={`mx-auto flex h-9 w-9 items-center justify-center rounded-xl text-sm transition-colors ${
                isSelected
                  ? "bg-[#8B6B4F] font-semibold text-white"
                  : isToday
                  ? "border border-[#B48B68] font-semibold text-[#8B6B4F]"
                  : day
                  ? "text-[#665F57] hover:bg-[#F1ECE5]"
                  : "cursor-default"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Selected Date */}
      <div className="mt-5 border-t border-[#EAE3DB] pt-4">
        <p className="text-xs text-[#89827A]">
          Selected date
        </p>

        <p className="mt-1 text-sm font-semibold text-[#292722]">
          {selectedDate
            ? new Date(year, month, selectedDate).toLocaleDateString(
                "en-GB",
                {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              )
            : "Select a date"}
        </p>
      </div>

    </section>
  );
}
