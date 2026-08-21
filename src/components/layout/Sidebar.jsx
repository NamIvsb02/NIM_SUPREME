import { useNavigate, useLocation } from "react-router-dom";
import Button from "../common/Button";
import { PLAYERS } from "../../constants/game";
import { useAchievementsContext } from "../../context/AchievementsContext";
import { useLanguageContext } from "../../context/LanguageContext";

export default function Sidebar({ timer, difficulty, onRestart, canUndo, onUndo, isPvP = false, currentPlayer, history = [] }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { equippedTitle } = useAchievementsContext();
  const { t } = useLanguageContext();

  const resolvedDifficulty = difficulty ?? t("gameplay_grandmaster");

  const navItems = [
    { icon: "videogame_asset", label: t("nav_currentgame"), path: "/game" },
    { icon: "leaderboard", label: t("nav_history"), path: "/history" },
    { icon: "settings", label: t("nav_settings"), path: "/settings" },
    { icon: "help", label: t("nav_help"), path: "#" },
  ];

  const isGamePage = location.pathname === "/game";
  const recentMoves = history.slice(-3).reverse();

  const playerLabel = (p) => {
    if (p === PLAYERS.PLAYER_1) return t("player_label_p1");
    if (p === PLAYERS.PLAYER_2) return t("player_label_p2");
    if (p === PLAYERS.AI) return t("player_label_ai");
    return t("player_label_you");
  };

  // Badge danh hiệu chỉ hiện cho người chơi chính (Player solo vs AI, hoặc Player 1 trong PvP local)
  const showTitleBadge = !isPvP || currentPlayer === PLAYERS.PLAYER_1;

  return (
    <aside
      className="fixed left-4 top-24 bottom-6 w-72 p-4 rounded-2xl flex flex-col justify-between z-40"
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
          <h2 className="text-2xl font-semibold" style={{ color: "var(--color-on-surface)", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            {isPvP ? (currentPlayer === PLAYERS.PLAYER_1 ? t("sidebar_player1turn") : t("sidebar_player2turn")) : t("sidebar_playerturn")}
            {equippedTitle && showTitleBadge && (
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  padding: "3px 10px",
                  borderRadius: "999px",
                  background: "rgba(139,168,136,0.18)",
                  color: "var(--color-primary)",
                  whiteSpace: "nowrap",
                }}
              >
                {equippedTitle}
              </span>
            )}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--color-on-surface-variant)", opacity: 0.7 }}>
            {t("sidebar_tagline")}
          </p>
        </div>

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
                {t("sidebar_timeelapsed")}
              </p>
              <p className="text-xl font-semibold" style={{ color: "var(--color-primary)" }}>
                {timer}
              </p>
            </div>

            {!isPvP && (
              <div className="rounded-xl" style={{ background: "var(--color-surface-container)", padding: "5px", textAlign: "center" }}>
                <p className="font-semibold uppercase tracking-widest mb-1" style={{ color: "var(--color-on-surface-variant)", fontSize: 15 }}>
                  {t("sidebar_difficulty")}
                </p>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "rgba(204,147,124,0.2)", color: "var(--color-on-tertiary-container)" }}>
                  {resolvedDifficulty}
                </span>
              </div>
            )}

            {/* Recent Moves */}
            {recentMoves.length > 0 && (
              <div style={{ background: "var(--color-surface-container)", textAlign: "center", padding: 10, borderRadius: 30 }}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--color-on-surface-variant)" }}>
                  {t("sidebar_recentmoves")}
                </p>
                <div className="flex flex-col gap-1">
                  {recentMoves.map((move, i) => (
                    <div key={i} className="flex justify-between text-xs" style={{ color: "var(--color-on-surface-variant)", margin: "0 20px" }}>
                      <span>{playerLabel(move.player)}</span>
                      <span className="font-semibold" style={{ color: "var(--color-on-surface)" }}>
                        -{move.count ?? "?"} {t("sidebar_heap_abbr")}
                        {(move.heapIdx ?? 0) + 1}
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
                {t("sidebar_undo")}
              </Button>
            )}
            <Button variant="primary" onClick={onRestart}>
              {t("sidebar_restart")}
            </Button>
            <Button onClick={() => navigate("/")} className="w-full py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2" variant="danger">
              {t("sidebar_backhome")}
            </Button>
          </>
        ) : (
          <Button
            onClick={() => navigate("/")}
            className="w-full py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
            style={{ background: "var(--color-primary)", color: "white" }}
          >
            <span className="material-symbols-outlined text-lg">home</span>
            {t("sidebar_backhome")}
          </Button>
        )}
      </div>
    </aside>
  );
}
