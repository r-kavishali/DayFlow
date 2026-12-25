
import { useState } from "react";

import {
  Settings as SettingsIcon,
  UserRound,
  Sun,
  Moon,
  Clock3,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  BREAK_OPTIONS,
  defaultPreferences,
  validatePreferences,
} from "../services/preferencesService";

import type {
  UserPreferences,
  PlanningFocus,
} from "../services/preferencesService";

type Theme = "light" | "dark";

interface SettingsProps {
  preferences: UserPreferences;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onSave: (preferences: UserPreferences) => void;
}

const panel =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 sm:p-6";

const field =
  "mt-2 w-full min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]";

export default function Settings({
  preferences,
  theme,
  onThemeChange,
  onSave,
}: SettingsProps) {
  const [draft, setDraft] = useState<UserPreferences>({
    ...preferences,
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function update<K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) {
    setDraft((previous) => ({
      ...previous,
      [key]: value,
    }));

    setMessage("");
    setError("");
  }

  function handleSave() {
    const cleaned = {
      ...draft,
      displayName: draft.displayName.trim(),
    };

    const validationError = validatePreferences(cleaned);

    setMessage("");
    setError(validationError);

    if (validationError) return;

    try {
      onSave(cleaned);
      setDraft(cleaned);
      setMessage("Your preferences have been saved.");
    } catch {
      setError("Unable to save preferences. Check browser storage.");
    }
  }

  function restoreDefaults() {
    setDraft({ ...defaultPreferences });
    setMessage("");
    setError("");
  }

  return (
    <div className="mt-9 space-y-6">

      {/* Page heading */}
      <section>
        <h2 className="flex items-center gap-2 text-2xl font-bold">
          <SettingsIcon
            size={24}
            className="text-[var(--accent)]"
          />
          Settings
        </h2>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Manage your personal workspace and preferences.
        </p>
      </section>

      <div className="grid gap-5 xl:grid-cols-2">

        {/* Profile */}
        <section className={panel}>
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <UserRound size={20} />
            Personal Profile
          </h3>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Personalise your DAYFLOW workspace.
          </p>

          <div className="my-6 flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-2xl font-bold text-[var(--accent-text)]">
              {draft.displayName.trim().charAt(0).toUpperCase() || "U"}
            </div>

            <div className="min-w-0">
              <h4 className="break-words text-lg font-semibold">
                {draft.displayName.trim() || "Your name"}
              </h4>

              <p className="text-sm text-[var(--text-secondary)]">
                Personal Workspace
              </p>
            </div>
          </div>

          <label className="block text-sm font-medium">
            Display name

            <input
              type="text"
              maxLength={50}
              value={draft.displayName}
              onChange={(e) =>
                update("displayName", e.target.value)
              }
              className={field}
              placeholder="Enter your display name"
            />
          </label>
        </section>

        {/* Appearance */}
        <section className={panel}>
          <h3 className="text-lg font-semibold">
            Appearance
          </h3>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Choose your preferred application theme.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            {(["light", "dark"] as const).map((option) => {
              const Icon = option === "light" ? Sun : Moon;
              const active = theme === option;

              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onThemeChange(option)}
                  className="flex flex-col items-center justify-center gap-3 rounded-2xl border-2 p-5 transition-colors"
                  style={{
                    backgroundColor:
                      option === "light" ? "#F8F5F0" : "#252731",
                    color:
                      option === "light" ? "#292722" : "#F1F0ED",
                    borderColor: active
                      ? "var(--accent)"
                      : "var(--border-color)",
                  }}
                >
                  <Icon size={28} />

                  <span className="text-sm font-semibold">
                    {option === "light" ? "Light Mode" : "Dark Mode"}
                  </span>

                  {active && (
                    <span className="flex items-center gap-1 text-xs">
                      <CheckCircle2 size={14} />
                      Active
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-xs text-[var(--text-secondary)]">
            Theme changes are applied immediately.
          </p>
        </section>
      </div>

      {/* Planning preferences */}
      <section className={panel}>
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <Clock3
            size={20}
            className="text-[var(--accent)]"
          />
          Planning Preferences
        </h3>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Set default preferences for your AI Planner.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">

          <label className="block min-w-0 text-sm font-medium">
            Default start time

            <input
              type="time"
              value={draft.startTime}
              onChange={(e) =>
                update("startTime", e.target.value)
              }
              className={field}
            />
          </label>

          <label className="block min-w-0 text-sm font-medium">
            Default end time

            <input
              type="time"
              value={draft.endTime}
              onChange={(e) =>
                update("endTime", e.target.value)
              }
              className={field}
            />
          </label>

          <label className="block text-sm font-medium">
            Break duration

            <select
              value={draft.breakDuration}
              onChange={(e) =>
                update("breakDuration", Number(e.target.value))
              }
              className={field}
            >
              {BREAK_OPTIONS.map((duration) => (
                <option key={duration} value={duration}>
                  {duration === 0
                    ? "No breaks"
                    : `${duration} minutes`}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium">
            Planning focus

            <select
              value={draft.planningFocus}
              onChange={(e) =>
                update(
                  "planningFocus",
                  e.target.value as PlanningFocus
                )
              }
              className={field}
            >
              <option value="priority">
                Highest priority first
              </option>

              <option value="shortest">
                Shortest tasks first
              </option>
            </select>
          </label>
        </div>
      </section>

      {/* Save and reset */}
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold">
              Your Preferences
            </h3>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Saved locally in this browser.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={restoreDefaults}
              className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] px-4 py-3 text-sm font-medium hover:bg-[var(--bg-hover)]"
            >
              <RotateCcw size={16} />
              Restore Defaults
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--bg-card)]"
            >
              <Save size={18} />
              Save Preferences
            </button>
          </div>
        </div>

        {message && (
          <div
            role="status"
            className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--accent-soft)] p-4 text-sm text-[var(--accent-text)]"
          >
            <CheckCircle2 size={18} />
            {message}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--border-color)] p-4 text-sm"
          >
            <AlertCircle size={18} />
            {error}
          </div>
        )}
      </section>
    </div>
  );
}