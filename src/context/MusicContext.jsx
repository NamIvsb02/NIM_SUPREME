import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useSettingsContext } from "./SettingsContext";
import bgMusic from "../assets/sounds/bg-music.mp3";

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const { settings } = useSettingsContext();
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(bgMusic);
    audio.loop = true;
    audio.volume = (settings.masterVolume ?? 0.8) * (settings.musicVolume ?? 0.6);
    audioRef.current = audio;

    audio
      .play()
      .then(() => {
        setPlaying(true);
        startedRef.current = true;
      })
      .catch(() => {});

    const handleFirstInteraction = () => {
      if (!startedRef.current && settings.bgMusic !== false) {
        audio
          .play()
          .then(() => {
            setPlaying(true);
            startedRef.current = true;
          })
          .catch(() => {});
        window.removeEventListener("click", handleFirstInteraction);
        window.removeEventListener("keydown", handleFirstInteraction);
        window.removeEventListener("touchstart", handleFirstInteraction);
      }
    };

    window.addEventListener("click", handleFirstInteraction);
    window.addEventListener("keydown", handleFirstInteraction);
    window.addEventListener("touchstart", handleFirstInteraction);

    return () => {
      audio.pause();
      audio.src = "";
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, []);

  // Sync volume khi settings thay đổi
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = (settings.masterVolume ?? 0.8) * (settings.musicVolume ?? 0.6);
    }
  }, [settings.masterVolume, settings.musicVolume]);

  // Sync bgMusic toggle
  useEffect(() => {
    if (!audioRef.current) return;
    if (settings.bgMusic === false) {
      audioRef.current.pause();
      setPlaying(false);
    } else if (startedRef.current) {
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  }, [settings.bgMusic]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => {
        setPlaying(true);
        startedRef.current = true;
      });
    }
  };

  return <MusicContext.Provider value={{ playing, toggle }}>{children}</MusicContext.Provider>;
}

export function useMusicContext() {
  return useContext(MusicContext);
}
