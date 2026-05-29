import { createContext, useContext, useState, useEffect } from "react";

const SettingsContext = createContext(null);

const STORAGE_KEY = "nim_settings";

const defaults = {
  darkMode: false,
  difficulty: "standard", // "casual" | "standard" | "grandmaster"
  masterVolume: 0.8,
  musicVolume: 0.6,
  sfxVolume: 1.0,
  bgMusic: true,
  uiSound: true,
  buttonSound: false,
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? { ...defaults, ...JSON.parse(stored) } : defaults;
    } catch {
      return defaults;
    }
  });

  // Apply dark mode vào <html>
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [settings.darkMode]);

  const updateSetting = (key, value) => {
    setSettings((prev) => {
      const updated = { ...prev, [key]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const saveSettings = (newSettings) => {
    const updated = { ...settings, ...newSettings };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setSettings(updated);
  };

  return <SettingsContext.Provider value={{ settings, updateSetting, saveSettings }}>{children}</SettingsContext.Provider>;
}

export function useSettingsContext() {
  return useContext(SettingsContext);
}
