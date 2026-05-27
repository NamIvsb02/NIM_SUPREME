import { createContext, useContext } from "react";
import { useSavedGames } from "../hooks/useSavedGames";

const SavedGamesContext = createContext(null);

export function SavedGamesProvider({ children }) {
  const savedGames = useSavedGames();
  return <SavedGamesContext.Provider value={savedGames}>{children}</SavedGamesContext.Provider>;
}

export function useSavedGamesContext() {
  return useContext(SavedGamesContext);
}
