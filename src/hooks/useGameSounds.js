import useSound from "use-sound";
import { useSettingsContext } from "../context/SettingsContext";
import clickSfx from "../assets/sounds/click.wav";
import confirmSfx from "../assets/sounds/click.wav";
import winSfx from "../assets/sounds/win.wav";
import removeSfx from "../assets/sounds/remove.wav";

export function useGameSounds() {
  const { settings } = useSettingsContext();

  const sfxVol = settings.sfxVolume ?? 1.0;

  const [playClickRaw] = useSound(clickSfx, { volume: sfxVol * 0.5 });
  const [playConfirmRaw] = useSound(confirmSfx, { volume: sfxVol * 0.6 });
  const [playWinRaw] = useSound(winSfx, { volume: sfxVol * 0.8 });
  const [playRemoveRaw] = useSound(removeSfx, { volume: sfxVol * 0.5 });

  // Wrap lại để check settings tại thời điểm gọi
  const playClick = () => {
    if (settings.buttonSound) playClickRaw();
  };

  const playConfirm = () => {
    if (settings.uiSound) playConfirmRaw();
  };

  const playWin = () => {
    playWinRaw(); // win luôn phát
  };

  const playRemove = () => {
    if (settings.uiSound) playRemoveRaw();
  };

  return { playClick, playConfirm, playWin, playRemove };
}
