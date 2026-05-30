import { createContext, useContext, useState, useEffect } from "react";

const SettingsContext = createContext(null);
const STORAGE_KEY = "nim_settings";

const defaults = {
  darkMode: false,
  difficulty: "grandmaster",
  masterVolume: 0.8,
  musicVolume: 0.6,
  sfxVolume: 1.0,
  bgMusic: true,
  uiSound: true,
  buttonSound: false,
  moveHints: true,
  autoSave: true,
};

function applyDarkMode(value) {
  if (value) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const parsed = stored ? { ...defaults, ...JSON.parse(stored) } : defaults;
      // Apply ngay khi load
      applyDarkMode(parsed.darkMode);
      return parsed;
    } catch {
      return defaults;
    }
  });

  const updateSetting = (key, value) => {
    if (key === "darkMode") applyDarkMode(value);
    setSettings((prev) => {
      const updated = { ...prev, [key]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const saveSettings = (newSettings) => {
    applyDarkMode(newSettings.darkMode);
    const updated = { ...settings, ...newSettings };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setSettings(updated);
  };

  return <SettingsContext.Provider value={{ settings, updateSetting, saveSettings }}>{children}</SettingsContext.Provider>;
}

export function useSettingsContext() {
  return useContext(SettingsContext);
}
