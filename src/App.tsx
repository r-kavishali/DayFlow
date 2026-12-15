
import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import Schedule from "./components/Schedule";
import FocusTasks from "./components/FocusTasks";
import MiniCalendar from "./components/MiniCalendar";

import {
  CheckSquare,
  CalendarDays,
  Clock3,
  Target,
} from "lucide-react";

type Theme = "light" | "dark";

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("dayflow-theme");

    return savedTheme === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dayflow-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >

      {/* Sidebar */}
      <Sidebar />

      {/* Main Dashboard */}
      <main className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Overview */}
        <section className="mt-9">

          <div className="mb-5">
            <h2
              className="text-lg font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              Overview
            </h2>

            <p
              className="mt-1 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Here's a summary of your day.
            </p>
          </div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">

            <StatCard
              title="Total Tasks"
              value="12"
              description="8 completed today"
              icon={CheckSquare}
              color="bg-[#F1E4D8] text-[#74553B]"
            />

            <StatCard
              title="Upcoming Events"
              value="3"
              description="Scheduled for today"
              icon={CalendarDays}
              color="bg-[#EDE3F3] text-[#8051A0]"
            />

            <StatCard
              title="Upcoming Deadlines"
              value="2"
              description="Due within 48 hours"
              icon={Clock3}
              color="bg-[#E6EEDC] text-[#52783D]"
            />

            <StatCard
              title="Task Completion"
              value="67%"
              description="Daily completion rate"
              icon={Target}
              color="bg-[#E3EAF4] text-[#496B9B]"
            />

          </div>
        </section>

        {/* Main Dashboard Content */}
        <section className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2">

          {/* Schedule */}
          <div className="min-w-0">
            <Schedule />
          </div>

          {/* Tasks and Calendar */}
          <div className="flex min-w-0 flex-col gap-5">
            <FocusTasks />
            <MiniCalendar />
          </div>

        </section>

      </main>
    </div>
  );
}

export default App;