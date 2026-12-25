
import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Calendar from "./pages/Calendar";
import AIPlanner from "./pages/AIPlanner";
import Insights from "./pages/Insights";
import Settings from "./pages/Settings";

import {
  loadPreferences,
  savePreferences,
} from "./services/preferencesService";

import type {
  UserPreferences,
} from "./services/preferencesService";

type Theme = "light" | "dark";

type Page =
  | "Dashboard"
  | "Tasks"
  | "Calendar"
  | "AI Planner"
  | "Insights"
  | "Settings";

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("dayflow-theme");
    return savedTheme === "dark" ? "dark" : "light";
  });

  const [activePage, setActivePage] =
    useState<Page>("Dashboard");

  const [preferences, setPreferences] =
    useState<UserPreferences>(loadPreferences);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dayflow-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  };

  function handleSavePreferences(
    updatedPreferences: UserPreferences
  ) {
    savePreferences(updatedPreferences);
    setPreferences(updatedPreferences);
  }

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
        displayName={preferences.displayName}
      />

      <main className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-8">

        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          displayName={preferences.displayName}
        />

        {activePage === "Dashboard" && <Dashboard />}

        {activePage === "Tasks" && <Tasks />}

        {activePage === "Calendar" && <Calendar />}

        {activePage === "AI Planner" && (
          <AIPlanner preferences={preferences} />
        )}

        {activePage === "Insights" && <Insights />}

        {activePage === "Settings" && (
          <Settings
            preferences={preferences}
            theme={theme}
            onThemeChange={setTheme}
            onSave={handleSavePreferences}
          />
        )}

      </main>
    </div>
  );
}

export default App;