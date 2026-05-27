import { useNavigate, useLocation } from "react-router-dom";
import Button from "../common/Button";
import { PLAYERS } from "../../constants/game";

const navItems = [
  { icon: "videogame_asset", label: "Current Game", path: "/game" },
  { icon: "leaderboard", label: "History", path: "/history" },
  { icon: "settings", label: "Settings", path: "#" },
  { icon: "help", label: "Help", path: "#" },
];

export default function Sidebar({ timer, difficulty = "Grandmaster", onRestart, canUndo, onUndo, isPvP = false, currentPlayer, history = [] }) {
  const location = useLocation();
  const navigate = useNavigate();

  const isGamePage = location.pathname === "/game";
  const recentMoves = history.slice(-3).reverse();

  const playerLabel = (p) => {
    if (p === PLAYERS.PLAYER_1) return "Player 1";
    if (p === PLAYERS.PLAYER_2) return "Player 2";
    if (p === PLAYERS.AI) return "AI";
    return "You";
  };

  return (
    <aside
      className="fixed left-4 top-24 bottom-6 w-70 p-4 rounded-2xl flex flex-col justify-between z-40"
      style={{
        background: "var(--color-surface-container-lowest)",
        border: "1px solid rgba(195,200,191,0.2)",
        boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
        overflow: "hidden",
      }}
    >
      {/* Top section */}
      <div className="flex flex-col overflow-hidden gap-3" style={{ padding: "10px 16px" }}>
        <div>
          <h2 className="text-2xl font-semibold" style={{ color: "var(--color-on-surface)" }}>
            {isPvP ? (currentPlayer === PLAYERS.PLAYER_1 ? "Player 1 Turn" : "Player 2 Turn") : "Player Turn"}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--color-on-surface-variant)", opacity: 0.7 }}>
            Your move, Strategist
          </p>
        </div>

        {/* PvP Score — chỉ hiện trong game PvP */}
        {isGamePage && isPvP && (
          <div className="flex flex-col gap-2 mt-2">
            {[PLAYERS.PLAYER_1, PLAYERS.PLAYER_2].map((p) => {
              const wins = history.filter((h) => h.player === p).length;
              const isActive = currentPlayer === p;
              return (
                <div
                  key={p}
                  className="p-3 rounded-xl flex justify-between items-center"
                  style={{
                    background: isActive ? "var(--color-secondary-container)" : "var(--color-surface-container)",
                    border: isActive ? "1px solid rgba(79,97,104,0.3)" : "1px solid transparent",
                  }}
                >
                  <span className="text-sm font-semibold" style={{ color: "var(--color-on-surface)" }}>
                    {playerLabel(p)}
                  </span>
                  <span className="text-xl font-bold" style={{ color: "var(--color-primary)" }}>
                    {String(wins).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* Nav */}
        <nav className="flex flex-col gap-1 mt-2">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Button
                key={item.label}
                to={item.path}
                variant="secondary"
                className="flex items-center gap-3 px-4 py-2.5 w-full justify-start text-sm"
                style={active ? { background: "var(--color-secondary-container)", color: "var(--color-on-secondary-container)" } : {}}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "20px", margin: "0 0 0 10px" }}>
                  {item.icon}
                </span>
                {item.label}
              </Button>
            );
          })}
        </nav>

        {/* Game info — chỉ hiện khi ở /game */}
        {isGamePage && (
          <div className="mt-2 flex flex-col gap-2 px-1">
            <div className="rounded-xl text-center" style={{ background: "var(--color-surface-container)" }}>
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-on-surface-variant)", padding: "4px 0" }}>
                Time Elapsed
              </p>
              <p className="text-xl font-semibold" style={{ color: "var(--color-primary)" }}>
                {timer}
              </p>
            </div>

            {!isPvP && (
              <div className="rounded-xl" style={{ background: "var(--color-surface-container)", padding: "5px", textAlign: "center" }}>
                <p className="font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--color-on-surface-variant)", fontSize: 15 }}>
                  Difficulty
                </p>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(204,147,124,0.2)", color: "var(--color-on-tertiary-container)" }}>
                  {difficulty}
                </span>
              </div>
            )}

            {/* Recent Moves */}
            {recentMoves.length > 0 && (
              <div style={{ background: "var(--color-surface-container)", textAlign: "center", padding: 10, borderRadius: 30 }}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--color-on-surface-variant)" }}>
                  Recent Moves
                </p>
                <div className="flex flex-col gap-1">
                  {recentMoves.map((move, i) => (
                    <div key={i} className="flex justify-between text-xs" style={{ color: "var(--color-on-surface-variant)", margin: "0 20px" }}>
                      <span>{playerLabel(move.player)}</span>
                      <span className="font-semibold" style={{ color: "var(--color-on-surface)" }}>
                        -{move.count ?? "?"} H{(move.heapIdx ?? 0) + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom actions — thay đổi theo route */}
      <div className="flex flex-col gap-2 pt-2 px-1">
        {isGamePage ? (
          <>
            {canUndo && (
              <Button
                onClick={onUndo}
                className="w-full py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
                style={{ background: "var(--color-surface-container)", color: "var(--color-on-surface-variant)" }}
              >
                <span className="material-symbols-outlined text-lg">undo</span>
                Undo Move
              </Button>
            )}
            <Button variant="primary" onClick={onRestart}>
              Restart Match
            </Button>
            <Button
              onClick={() => navigate("/game-setup")}
              className="w-full py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
              style={{ background: "rgba(255,218,214,0.4)", color: "var(--color-on-error-container)" }}
            >
              <span className="material-symbols-outlined text-lg">tune</span>
              Change Setup
            </Button>
          </>
        ) : (
          <Button
            onClick={() => navigate("/")}
            className="w-full py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
            style={{ background: "var(--color-primary)", color: "white" }}
          >
            <span className="material-symbols-outlined text-lg">home</span>
            Back to Home
          </Button>
        )}
      </div>
    </aside>
  );
}
