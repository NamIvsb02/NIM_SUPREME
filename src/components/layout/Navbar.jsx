import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../common/Button";
import "../../assets/animation.css";
import { useMusicContext } from "../../context/MusicContext";
import { useLanguageContext } from "../../context/LanguageContext";
import logo from "../../assets/images/ChatGPT_Image_16_45_27_27_thg_5__2026-removebg-preview.png";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { playing, toggle } = useMusicContext();
  const { t } = useLanguageContext();

  const navItems = [
    { label: t("nav_rules"), path: "/rules" },
    { label: t("nav_home"), path: "/" },
  ];

  return (
    <header
      className="fixed top-4 z-50 h-16 px-10 rounded-xl border"
      style={{
        left: "64px",
        right: "64px",
        width: "calc(100% - 128px)",
        background: "var(--color-panel-bg)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderColor: "var(--color-panel-border)",
        boxShadow: "0 12px 32px rgba(0,0,0,0.04)",
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
      }}
    >
      {/* Trái — Logo */}
      <div className="flex items-center">
        <img src={logo} alt="logo" style={{ width: "60px", marginRight: "-37px" }} />
        <Link to="/" className="text-2xl font-bold tracking-tight" style={{ color: "var(--color-on-surface)", margin: "0 0 0 20px" }}>
          im Supreme
        </Link>
      </div>

      {/* Giữa — Nav links */}
      <nav className="flex items-center gap-8">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="text-lg font-semibold transition-colors duration-200 pb-0.5"
              style={{
                color: active ? "var(--color-primary)" : "var(--color-on-surface-variant)",
                borderBottom: active ? "2px solid var(--color-primary)" : "2px solid transparent",
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Phải — Actions */}
      <div className="flex items-center gap-2 justify-end" style={{ margin: "0 20px 0 0" }}>
        <Button
          onClick={toggle}
          className="p-2 rounded-full transition-all duration-200 animation-rotate"
          style={{
            color: playing ? "var(--color-primary)" : "var(--color-on-surface-variant)",
            background: "transparent",
          }}
          title={playing ? t("nav_mute") : t("nav_unmute")}
        >
          <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
            {playing ? "volume_up" : "volume_off"}
          </span>
        </Button>

        {/* Settings — navigate to /settings */}
        <Button onClick={() => navigate("/settings")} className="p-2 rounded-full animation-rotate" style={{ color: "var(--color-primary)" }} title={t("nav_settings")}>
          <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
            settings
          </span>
        </Button>

        {/* Achievements — navigate to /achievements */}
        <Button onClick={() => navigate("/achievements")} className="p-2 rounded-full animation-rotate" style={{ color: "var(--color-primary)" }} title={t("nav_achievements")}>
          <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
            emoji_events
          </span>
        </Button>

        <Button className="p-2 rounded-full animation-rotate" style={{ color: "var(--color-primary)" }} title={t("nav_help")}>
          <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
            help_outline
          </span>
        </Button>
      </div>
    </header>
  );
}
