
export type PlanningFocus = "priority" | "shortest";

export interface UserPreferences {
  displayName: string;
  startTime: string;
  endTime: string;
  breakDuration: number;
  planningFocus: PlanningFocus;
}

const STORAGE_KEY = "dayflow-preferences";

export const BREAK_OPTIONS = [0, 5, 10, 15, 20, 30];

export const defaultPreferences: UserPreferences = {
  displayName: "Kavishali",
  startTime: "09:00",
  endTime: "17:00",
  breakDuration: 15,
  planningFocus: "priority",
};

function isValidTime(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
  );
}

export function validatePreferences(
  preferences: UserPreferences
): string {
  if (
    typeof preferences.displayName !== "string" ||
    !preferences.displayName.trim() ||
    preferences.displayName.trim().length > 50
  ) {
    return "Enter a display name between 1 and 50 characters.";
  }

  if (
    !isValidTime(preferences.startTime) ||
    !isValidTime(preferences.endTime) ||
    preferences.startTime >= preferences.endTime
  ) {
    return "Choose a valid start and end time on the same day.";
  }

  if (!BREAK_OPTIONS.includes(preferences.breakDuration)) {
    return "Choose a valid break duration.";
  }

  if (
    preferences.planningFocus !== "priority" &&
    preferences.planningFocus !== "shortest"
  ) {
    return "Choose a valid planning focus.";
  }

  return "";
}

export function loadPreferences(): UserPreferences {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      const preferences: UserPreferences = {
        ...defaultPreferences,
        ...JSON.parse(stored),
      };

      if (!validatePreferences(preferences)) {
        return preferences;
      }
    }
  } catch {
    // Fall back to defaults if saved preferences cannot be read.
  }

  return { ...defaultPreferences };
}

export function savePreferences(
  preferences: UserPreferences
): void {
  const error = validatePreferences(preferences);

  if (error) {
    throw new Error(error);
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(preferences)
  );
}
