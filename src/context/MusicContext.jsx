import { createContext, useContext } from "react";
import { useBackgroundMusic } from "../hooks/useBackgroundMusic";
import bgMusic from "../assets/sounds/bg-music.mp3";

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const music = useBackgroundMusic(bgMusic, 1.0);
  return <MusicContext.Provider value={music}>{children}</MusicContext.Provider>;
}

export function useMusicContext() {
  return useContext(MusicContext);
}
