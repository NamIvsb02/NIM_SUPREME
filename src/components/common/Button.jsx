import { Link } from "react-router-dom";
import useSound from "use-sound";
import { useSettingsContext } from "../../context/SettingsContext";
import clickSfx from "../../assets/sounds/click.wav";

export default function Button({ children, variant = "primary", to, className = "", onClick, ...props }) {
  const { settings } = useSettingsContext();
  const [playClick] = useSound(clickSfx, {
    volume: (settings.sfxVolume ?? 1.0) * 0.4,
    soundEnabled: settings.buttonSound === true,
  });

  const handleClick = (e) => {
    if (settings.buttonSound) playClick();
    onClick?.(e);
  };

  const variants = {
    primary: {
      background: "var(--color-primary)",
      color: "white",
      boxShadow: "0 8px 24px rgba(74,101,73,0.3)",
      cursor: "pointer",
    },
    secondary: {
      background: "var(--color-surface-container)",
      color: "var(--color-on-surface-variant)",
      cursor: "pointer",
    },
    danger: {
      background: "rgba(255,218,214,0.4)",
      color: "var(--color-on-error-container)",
      cursor: "pointer",
    },
  };

  // const baseClass = `h-8 p-8 rounded-full text-sm font-semibold transition-all duration-300 active:scale-95 ${className}`;
  const baseClass = `h-8 p-8 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClass} style={variants[variant]} onClick={handleClick} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={baseClass} style={variants[variant]} onClick={handleClick} {...props}>
      {children}
    </button>
  );
}
