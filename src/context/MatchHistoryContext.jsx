import { createContext, useContext } from "react";
import { useMatchHistory } from "../hooks/useMatchHistory";

const MatchHistoryContext = createContext(null);

export function MatchHistoryProvider({ children }) {
  const matchHistory = useMatchHistory();
  return <MatchHistoryContext.Provider value={matchHistory}>{children}</MatchHistoryContext.Provider>;
}

export function useMatchHistoryContext() {
  return useContext(MatchHistoryContext);
}
