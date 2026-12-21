
import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Calendar from "./pages/Calendar";
import AIPlanner from "./pages/AIPlanner";

type Theme = "light" | "dark";

type Page =
  | "Dashboard"
  | "Tasks"
  | "Calendar"
  | "AI Planner";

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("dayflow-theme");
    return savedTheme === "dark" ? "dark" : "light";
  });

  const [activePage, setActivePage] =
    useState<Page>("Dashboard");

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
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-8">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {activePage === "Dashboard" && <Dashboard />}

        {activePage === "Tasks" && <Tasks />}

        {activePage === "Calendar" && <Calendar />}

        {activePage === "AI Planner" && <AIPlanner />}
      </main>
    </div>
  );
}

export default App;
