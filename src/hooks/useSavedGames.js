import { useState, useCallback } from "react";

const STORAGE_KEY = "nim_saved_games";

export function useSavedGames() {
  const [saves, setSaves] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const saveGame = useCallback((game) => {
    setSaves((prev) => {
      // Nếu đã có save cùng id thì update, không thì thêm mới
      const exists = prev.find((s) => s.id === game.id);
      const updated = exists ? prev.map((s) => (s.id === game.id ? game : s)) : [game, ...prev].slice(0, 10);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteSave = useCallback((id) => {
    setSaves((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { saves, saveGame, deleteSave };
}
