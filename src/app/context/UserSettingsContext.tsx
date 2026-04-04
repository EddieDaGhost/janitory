import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type Goal = "powerbuilding" | "strength" | "muscle" | "athletic" | "general";
export type ExperienceLevel = "beginner" | "intermediate" | "advanced" | "janitor";
export type WorkoutDuration = 30 | 45 | 60;
export type WeightUnit = "lb" | "kg";

export interface UserSettings {
  goal: Goal | null;
  equipment: Set<string>;
  level: ExperienceLevel | null;
  workoutDuration: WorkoutDuration;
  humorMode: boolean;
  unit: WeightUnit;
  weight?: number;
  trainingDays: string[];
}

interface UserSettingsContextValue {
  settings: UserSettings;
  updateSettings: (patch: Partial<Omit<UserSettings, "equipment">> & { equipment?: Set<string> }) => void;
}

const defaultSettings: UserSettings = {
  goal: null,
  equipment: new Set<string>(),
  level: null,
  workoutDuration: 45,
  humorMode: true,
  unit: "lb",
  weight: undefined,
  trainingDays: [],
};

const UserSettingsContext = createContext<UserSettingsContextValue>({
  settings: defaultSettings,
  updateSettings: () => {},
});

export function UserSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);

  const updateSettings = useCallback(
    (patch: Partial<Omit<UserSettings, "equipment">> & { equipment?: Set<string> }) => {
      setSettings((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  return (
    <UserSettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </UserSettingsContext.Provider>
  );
}

export function useUserSettings() {
  return useContext(UserSettingsContext);
}
