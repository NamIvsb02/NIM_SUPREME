import { ACHIEVEMENTS, STONE_SKINS } from "../../constants/achievements";
import { useAchievementsContext } from "../../context/AchievementsContext";
import { useLanguageContext } from "../../context/LanguageContext";

export default function AchievementsPanel() {
  const { totalWins, effectiveWins, nextAchievement, isTitleUnlocked, isSkinUnlocked, equippedTitleId, equippedSkinId, equipTitle, equipSkin } = useAchievementsContext();
  const { t } = useLanguageContext();

  const progressPct = nextAchievement ? Math.min(100, Math.round((effectiveWins / nextAchievement.winsRequired) * 100)) : 100;
  const remaining = nextAchievement ? Math.max(0, nextAchievement.winsRequired - effectiveWins) : 0;

  return (
    <section className="w-full max-w-3xl" style={{ margin: "40px auto 0", padding: "0 16px" }}>
      <div
        style={{
          background: "rgba(255,255,255,0.85)",
          border: "1px solid rgba(195,200,191,0.2)",
          borderRadius: "24px",
          padding: "28px 32px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
        }}
      >
        {/* Header + progress */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "10px", flexWrap: "wrap", gap: "8px" }}>
          <div>
            <h2 className="text-xl font-bold" style={{ color: "var(--color-on-surface)" }}>
              {t("ach_title")}
            </h2>
            <p className="text-xs" style={{ color: "var(--color-on-surface-variant)" }}>
              {t("ach_totalwins")} <b style={{ color: "var(--color-primary)" }}>{totalWins}</b>
            </p>
          </div>
          {nextAchievement && (
            <p className="text-xs" style={{ color: "var(--color-on-surface-variant)" }}>
              {remaining} {t("ach_remaining")} "{t(nextAchievement.titleKey)}"
            </p>
          )}
        </div>
        <div style={{ height: "8px", borderRadius: "999px", background: "var(--color-surface-container)", overflow: "hidden", marginBottom: "24px" }}>
          <div style={{ height: "100%", width: `${progressPct}%`, background: "var(--color-primary)", transition: "width 0.4s ease" }} />
        </div>

        {/* Titles */}
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-on-surface-variant)", marginBottom: "10px" }}>
          {t("ach_titles")}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3" style={{ marginBottom: "24px" }}>
          {ACHIEVEMENTS.map((a) => {
            const unlocked = isTitleUnlocked(a.id);
            const equipped = equippedTitleId === a.id;
            return (
              <button
                key={a.id}
                disabled={!unlocked}
                onClick={() => equipTitle(equipped ? null : a.id)}
                style={{
                  padding: "12px 10px",
                  borderRadius: "14px",
                  textAlign: "center",
                  cursor: unlocked ? "pointer" : "default",
                  border: equipped ? "2px solid var(--color-primary)" : "2px solid transparent",
                  background: unlocked ? "rgba(139,168,136,0.12)" : "var(--color-surface-container)",
                  opacity: unlocked ? 1 : 0.5,
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "22px", color: unlocked ? "var(--color-primary)" : "var(--color-outline)" }}>
                  {unlocked ? a.icon : "lock"}
                </span>
                <p className="text-xs font-semibold" style={{ marginTop: "4px", color: "var(--color-on-surface)" }}>
                  {t(a.titleKey)}
                </p>
                <p style={{ fontSize: "10px", color: "var(--color-on-surface-variant)" }}>
                  {a.winsRequired} {t("ach_wins")}
                </p>
              </button>
            );
          })}
        </div>

        {/* Skins */}
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-on-surface-variant)", marginBottom: "10px" }}>
          {t("ach_skins")}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {STONE_SKINS.map((s) => {
            const unlocked = isSkinUnlocked(s.id);
            const equipped = equippedSkinId === s.id;
            return (
              <button
                key={s.id}
                disabled={!unlocked}
                onClick={() => equipSkin(s.id)}
                style={{
                  padding: "12px 10px",
                  borderRadius: "14px",
                  textAlign: "center",
                  cursor: unlocked ? "pointer" : "default",
                  border: equipped ? "2px solid var(--color-primary)" : "2px solid transparent",
                  background: unlocked ? "rgba(139,168,136,0.12)" : "var(--color-surface-container)",
                  opacity: unlocked ? 1 : 0.5,
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "999px",
                    margin: "0 auto",
                    backgroundColor: "var(--color-primary-container)",
                    backgroundImage: s.image ? `url(${s.image})` : undefined,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    border: "2px solid rgba(74,101,73,0.2)",
                  }}
                />
                <p className="text-xs font-semibold" style={{ marginTop: "6px", color: "var(--color-on-surface)" }}>
                  {unlocked ? t(s.nameKey) : "?"}
                </p>
                <p style={{ fontSize: "10px", color: "var(--color-on-surface-variant)" }}>{unlocked ? (equipped ? t("ach_equipped") : t("ach_select")) : `${s.winsRequired} ${t("ach_wins")}`}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
