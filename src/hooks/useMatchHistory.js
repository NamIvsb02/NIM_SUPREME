import { useState, useCallback } from "react";

const STORAGE_KEY = "nim_match_history";

export function useMatchHistory() {
  const [history, setHistory] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const addMatch = useCallback((match) => {
    setHistory((prev) => {
      const updated = [match, ...prev].slice(0, 20); // giữ tối đa 20 ván
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  }, []);

  return { history, addMatch, clearHistory };
}
