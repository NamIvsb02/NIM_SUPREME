import { useLanguageContext } from "../../context/LanguageContext";

export default function HeroSection() {
  const { t } = useLanguageContext();

  return (
    <header className="text-center px-10 mb-2">
      <h1 className="text-6xl font-bold tracking-tight mb-4" style={{ color: "var(--color-on-surface)" }}>
        {t("hero_title")}
      </h1>
      <p className="text-lg max-w-lg mx-auto leading-relaxed" style={{ color: "var(--color-on-surface-variant)", opacity: 0.75 }}>
        {t("hero_subtitle")}
      </p>
    </header>
  );
}
