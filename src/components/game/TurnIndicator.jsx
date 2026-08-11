import { GAME_PHASES, PLAYERS, GAME_VARIANTS } from "../../constants/game";

export default function TurnIndicator({ currentPlayer, phase, winner, isPvP, variant }) {
  const getText = () => {
    if (phase === GAME_PHASES.GAMEOVER) {
      if (isPvP) {
        return winner === PLAYERS.PLAYER_1 ? "🎉 Player 1 Wins!" : "🎉 Player 2 Wins!";
      }
      return winner === PLAYERS.PLAYER ? "🎉 You Win!" : "AI Wins";
    }
    if (phase === GAME_PHASES.THINKING) return "AI Thinking...";
    if (isPvP) {
      return currentPlayer === PLAYERS.PLAYER_1 ? "Player 1 Turn" : "Player 2 Turn";
    }
    return "Your Turn";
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
          Misère — Last stone loses
        </span>
      )}

      <div
        className="flex items-center gap-3 px-8 py-4 rounded-full border"
        style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(16px)",
          borderColor: "rgba(255,255,255,0.7)",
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
