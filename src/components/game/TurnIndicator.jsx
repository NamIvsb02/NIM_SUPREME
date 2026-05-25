import { GAME_PHASES, PLAYERS } from "../../constants/game";

export default function TurnIndicator({ currentPlayer, phase, winner }) {
  const getText = () => {
    if (phase === GAME_PHASES.GAMEOVER) {
      return winner === PLAYERS.PLAYER ? "🎉 You Win!" : "AI Wins";
    }
    if (phase === GAME_PHASES.THINKING) return "AI Thinking...";
    return "Your Turn";
  };

  const getDotColor = () => {
    if (phase === GAME_PHASES.GAMEOVER) return winner === PLAYERS.PLAYER ? "var(--color-primary)" : "var(--color-error)";
    if (phase === GAME_PHASES.THINKING) return "var(--color-tertiary)";
    return "var(--color-primary)";
  };

  return (
    <div className="flex justify-center" style={{ marginBottom: "50px" }}>
      <div
        className="flex items-center gap-3 px-8 py-4 rounded-full border"
        style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(16px)",
          borderColor: "rgba(255,255,255,0.7)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        }}
      >
        <div className={` w-3 h-3 rounded-full ${phase === GAME_PHASES.THINKING ? "animate-pulse-soft" : "animate-pulse"}`} style={{ background: getDotColor(), margin: "0 0 0 10px" }} />
        <span className={`text-xl font-semibold tracking-tight ${phase === GAME_PHASES.THINKING ? "animate-pulse-soft" : ""}`} style={{ padding: "5px 15px", color: "var(--color-on-surface)" }}>
          {getText()}
        </span>
      </div>
    </div>
  );
}
