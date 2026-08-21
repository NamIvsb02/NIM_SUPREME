import { GAME_PHASES, PLAYERS, GAME_VARIANTS } from "../../constants/game";
import { useLanguageContext } from "../../context/LanguageContext";

export default function TurnIndicator({ currentPlayer, phase, winner, isPvP, variant }) {
  const { t } = useLanguageContext();

  const getText = () => {
    if (phase === GAME_PHASES.GAMEOVER) {
      if (isPvP) {
        return winner === PLAYERS.PLAYER_1 ? t("turn_p1wins") : t("turn_p2wins");
      }
      return winner === PLAYERS.PLAYER ? t("turn_youwin") : t("turn_aiwins");
    }
    if (phase === GAME_PHASES.THINKING) return t("turn_aithinking");
    if (isPvP) {
      return currentPlayer === PLAYERS.PLAYER_1 ? t("sidebar_player1turn") : t("sidebar_player2turn");
    }
    return t("turn_yourturn");
  };

  const getDotColor = () => {
    if (phase === GAME_PHASES.GAMEOVER) return winner === PLAYERS.PLAYER || winner === PLAYERS.PLAYER_1 ? "var(--color-primary)" : "var(--color-error)";
    if (phase === GAME_PHASES.THINKING) return "var(--color-tertiary)";
    if (isPvP && currentPlayer === PLAYERS.PLAYER_2) return "var(--color-secondary)";
    return "var(--color-primary)";
  };

  return (
    <div className="flex flex-col items-center gap-2" style={{ marginBottom: "0px" }}>
      {/* Variant badge */}
      {variant === GAME_VARIANTS.MISERE && (
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{
            background: "rgba(204,147,124,0.2)",
            color: "var(--color-on-tertiary-container)",
            padding: 5,
          }}
        >
          {t("turn_misere_badge")}
        </span>
      )}

      <div
        className="flex items-center gap-3 px-8 py-4 rounded-full border"
        style={{
          background: "var(--color-panel-bg)",
          backdropFilter: "blur(16px)",
          borderColor: "var(--color-panel-border)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        }}
      >
        <div className={`w-3 h-3 rounded-full ${phase === GAME_PHASES.THINKING ? "animate-pulse-soft" : "animate-pulse"}`} style={{ background: getDotColor(), margin: "0 0 0 10px" }} />
        <span className={`text-xl font-semibold tracking-tight ${phase === GAME_PHASES.THINKING ? "animate-pulse-soft" : ""}`} style={{ padding: "5px 10px 5px 0", color: "var(--color-on-surface)" }}>
          {getText()}
        </span>
      </div>
    </div>
  );
}
