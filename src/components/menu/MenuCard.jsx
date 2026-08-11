import { Link } from "react-router-dom";
import useSound from "use-sound";
import { useSettingsContext } from "../../context/SettingsContext";
import clickSfx from "../../assets/sounds/click.wav";

const iconColors = {
  psychology: { bg: "rgba(139,168,136,0.2)", color: "var(--color-primary)" },
  group: { bg: "rgba(210,230,237,0.5)", color: "var(--color-secondary)" },
  menu_book: { bg: "rgba(204,147,124,0.2)", color: "var(--color-tertiary)" },
  play_circle: { bg: "rgba(210,230,237,0.5)", color: "var(--color-secondary)" },
};

export default function MenuCard({ title, subtitle, icon, path }) {
  const colors = iconColors[icon] || iconColors.psychology;
  const { settings } = useSettingsContext();
  const [playClick] = useSound(clickSfx, {
    volume: (settings.sfxVolume ?? 1.0) * 0.4,
  });

  const handleClick = () => {
    if (settings.buttonSound) playClick();
  };

  return (
    <Link
      to={path}
      onClick={handleClick}
      className="group flex flex-col items-center p-8 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 active:scale-95"
      style={{
        background: "rgb(228 241 228)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
        padding: "26px 10px",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.04)";
      }}
    >
      <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5" style={{ background: colors.bg }}>
        <span className="material-symbols-outlined" style={{ fontSize: "28px", color: colors.color }}>
          {icon}
        </span>
      </div>

      <h3 className="text-2xl font-semibold mb-1" style={{ color: "var(--color-on-surface)" }}>
        {title}
      </h3>
      <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-on-surface-variant)", opacity: 0.7 }}>
        {subtitle}
      </p>
    </Link>
  );
}
