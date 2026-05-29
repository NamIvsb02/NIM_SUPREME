import { useEffect, useRef, useState } from "react";

export function useBackgroundMusic(src, volume = 0.4) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    // Thử autoplay ngay — sẽ bị chặn, nhưng thử trước
    audio
      .play()
      .then(() => {
        setPlaying(true);
        startedRef.current = true;
      })
      .catch(() => {
        // Browser chặn — chờ user tương tác
      });

    // Fallback: phát khi user click/touch lần đầu
    const handleFirstInteraction = () => {
      if (!startedRef.current) {
        audio
          .play()
          .then(() => {
            setPlaying(true);
            startedRef.current = true;
          })
          .catch(() => {});
        // Xóa listener sau lần đầu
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
  }, [src]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play();
      setPlaying(true);
    }
  };

  const setVolume = (v) => {
    if (audioRef.current) audioRef.current.volume = v;
  };

  return { playing, toggle, setVolume };
}
