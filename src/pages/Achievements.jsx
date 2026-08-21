import Navbar from "../components/layout/Navbar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import Button from "../components/common/Button";
import AchievementsPanel from "../components/achievements/AchievementsPanel";
import { useLanguageContext } from "../context/LanguageContext";

export default function Achievements() {
  const { t } = useLanguageContext();

  return (
    <main className="min-h-screen" style={{ background: "var(--color-background)" }}>
      <BackgroundEffects />
      <Navbar />

      <div className="flex flex-col items-center min-h-screen" style={{ padding: "120px 40px 80px" }}>
        <header className="text-center mb-4">
          <span className="inline-block rounded-full text-xs font-semibold mb-4" style={{ background: "rgba(139,168,136,0.15)", color: "var(--color-primary)", padding: "7px" }}>
            {t("ach_badge")}
          </span>
          <h1 className="text-5xl font-bold tracking-tight" style={{ color: "var(--color-on-surface)", margin: "0 0 10px 0" }}>
            {t("ach_title")}
          </h1>
          <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
            {t("ach_subtitle")}
          </p>
        </header>

        <AchievementsPanel />

        <div style={{ marginTop: "32px" }}>
          <Button to="/" variant="primary" className="flex items-center">
            <span className="font-bold text-center" style={{ padding: "16px 32px" }}>
              {t("ach_backhome")}
            </span>
          </Button>
        </div>
      </div>
    </main>
  );
}
