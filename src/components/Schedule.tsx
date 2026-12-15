
import { Check, Circle, Clock3 } from "lucide-react";

const scheduleItems = [
  {
    time: "08:00 AM",
    title: "Morning Routine",
    completed: true,
  },
  {
    time: "09:00 AM",
    title: "Study Session",
    completed: true,
  },
  {
    time: "11:00 AM",
    title: "Project Work - DAYFLOW",
    completed: false,
    current: true,
  },
  {
    time: "01:00 PM",
    title: "Lunch & Break",
    completed: false,
  },
  {
    time: "02:00 PM",
    title: "Coursework / Assignment",
    completed: false,
  },
];

export default function Schedule() {
  return (
    <section className="rounded-2xl border border-[#EAE3DB] bg-white/70 p-5 shadow-sm">

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock3 size={19} className="text-[#665F57]" />
          <h2 className="text-lg font-semibold text-[#292722]">
            Today's Schedule
          </h2>
        </div>

        <button className="text-sm font-medium text-[#8B6B4F] hover:underline">
          View Day
        </button>
      </div>

      <div className="space-y-5">
        {scheduleItems.map((item) => (
          <div key={item.time} className="flex items-center gap-4">

            <span className="w-20 shrink-0 text-xs font-medium text-[#89827A]">
              {item.time}
            </span>

            <div className="flex-1">
              <p
                className={`text-sm font-medium ${
                  item.current
                    ? "text-[#8B6B4F]"
                    : item.completed
                    ? "text-[#A39C94] line-through"
                    : "text-[#292722]"
                }`}
              >
                {item.title}
              </p>
            </div>

            {item.completed ? (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E6EEDC] text-[#52783D]">
                <Check size={13} />
              </div>
            ) : item.current ? (
              <div className="h-3 w-3 rounded-full bg-[#B48B68] ring-4 ring-[#F1E4D8]" />
            ) : (
              <Circle size={17} className="text-[#C8BFB5]" />
            )}

          </div>
        ))}
      </div>

    </section>
  );
}
