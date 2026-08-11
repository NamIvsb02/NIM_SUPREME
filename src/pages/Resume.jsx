import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import { useTimer } from "../hooks/useTimer";
import { useSavedGamesContext } from "../context/SavedGamesContext";

function MoveHistory({ moves = [] }) {
  return (
    <div style={{ marginBottom: "16px", flex: 1 }}>
      {/* Recent moves */}
      {moves.length > 0 && (
        <>
          <p style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-on-surface-variant)", marginBottom: "6px" }}>Recent Moves</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            {moves
              .slice(-3)
              .reverse()
              .map((move, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "6px 10px",
                    borderRadius: "8px",
                    background: i === 0 ? "rgba(139,168,136,0.1)" : "transparent",
                    border: i === 0 ? "1px solid rgba(74,101,73,0.1)" : "1px solid transparent",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: i === 0 ? "var(--color-primary)" : "var(--color-outline)", opacity: i === 0 ? 1 : 0.4 }} />
                    <span style={{ fontSize: "12px", fontWeight: 600, color: i === 0 ? "var(--color-on-surface)" : "var(--color-on-surface-variant)" }}>{move.player}</span>
                  </div>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: i === 0 ? "var(--color-primary)" : "var(--color-on-surface-variant)" }}>
                    {move.heapIdx != null ? `-${move.count} from Heap ${move.heapIdx + 1}` : "—"}
                  </span>
                </div>
              ))}
          </div>
        </>
      )}

      {moves.length === 0 && <p style={{ fontSize: "12px", color: "var(--color-on-surface-variant)", fontStyle: "italic" }}>No moves yet.</p>}
    </div>
  );
}

function timeAgoLabel(savedAt) {
  if (!savedAt) return "";
  const diff = Date.now() - savedAt;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

export default function Resume() {
  const navigate = useNavigate();
  const timer = useTimer(false);
  const { saves, deleteSave } = useSavedGamesContext();

  const handleResume = (save) => {
    navigate("/game", {
      state: {
        heaps: save.heaps,
        mode: save.gameMode,
        variant: save.gameVariant,
        currentPlayer: save.currentPlayer,
        rawHistory: save.rawHistory,
        saveId: save.id,
      },
    });
  };

  return (
    <main className="min-h-screen" style={{ background: "var(--color-background)" }}>
      <BackgroundEffects />
      <Navbar />
      <Sidebar timer={timer.formatted} onRestart={() => {}} canUndo={false} onUndo={() => {}} />

      <section style={{ marginLeft: "288px", paddingTop: "100px", paddingBottom: "60px", paddingLeft: "40px", paddingRight: "40px" }}>
        <div style={{ maxWidth: "860px" }}>
          <header style={{ marginBottom: "32px" }}>
            <h1 className="text-3xl font-bold" style={{ color: "var(--color-on-surface)", marginBottom: "6px" }}>
              Resume Game
            </h1>
            <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
              Select a previously saved match to pick up exactly where you left off.
            </p>
          </header>

          {/* Empty state */}
          {saves.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 40px", borderRadius: "16px", background: "rgba(255,255,255,0.6)", border: "1px solid rgba(195,200,191,0.2)" }}>
              <span className="material-symbols-outlined" style={{ fontSize: "64px", color: "var(--color-outline)", display: "block", marginBottom: "16px" }}>
                save
              </span>
              <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-on-surface)", marginBottom: "8px" }}>No saved games</h2>
              <p style={{ fontSize: "14px", color: "var(--color-on-surface-variant)", marginBottom: "24px" }}>Exit a game in progress to save it here.</p>
              <button
                onClick={() => navigate("/game-setup")}
                style={{ padding: "12px 28px", borderRadius: "999px", fontWeight: 700, fontSize: "14px", background: "var(--color-primary)", color: "white", border: "none", cursor: "pointer" }}
              >
                Start New Game
              </button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
              {saves.map((save) => (
                <div
                  key={save.id}
                  style={{
                    background: "rgba(255,255,255,0.85)",
                    border: "1px solid rgba(195,200,191,0.2)",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                    borderRadius: "16px",
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 600,
                          padding: "3px 10px",
                          borderRadius: "999px",
                          background: "rgba(139,168,136,0.15)",
                          color: "var(--color-primary)",
                          display: "inline-block",
                        }}
                      >
                        {save.mode}
                      </span>
                      <h3 style={{ fontSize: "19px", fontWeight: 700, color: "var(--color-on-surface)", marginTop: "4px" }}>Match #{String(save.id).slice(-4)}</h3>
                    </div>
                    <span style={{ fontSize: "11px", color: "var(--color-on-surface-variant)" }}>{timeAgoLabel(save.savedAt)}</span>
                  </div>

                  <MoveHistory moves={save.moves} currentHeaps={save.heaps} />

                  <div style={{ height: "1px", background: "rgba(195,200,191,0.2)", marginBottom: "14px" }} />

                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <button
                      onClick={() => handleResume(save)}
                      style={{
                        flex: 1,
                        padding: "11px",
                        borderRadius: "999px",
                        fontWeight: 700,
                        fontSize: "14px",
                        background: "var(--color-primary)",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                        boxShadow: "0 4px 12px rgba(74,101,73,0.25)",
                        transition: "transform 0.2s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                    >
                      Resume
                    </button>
                    <button
                      onClick={() => deleteSave(save.id)}
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        border: "1px solid rgba(195,200,191,0.3)",
                        background: "transparent",
                        color: "var(--color-on-surface-variant)",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.2s ease",
                        flexShrink: 0,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(255,218,214,0.4)";
                        e.currentTarget.style.color = "var(--color-error)";
                        e.currentTarget.style.borderColor = "rgba(186,26,26,0.2)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.color = "var(--color-on-surface-variant)";
                        e.currentTarget.style.borderColor = "rgba(195,200,191,0.3)";
                      }}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: "17px" }}>
                        delete
                      </span>
                    </button>
                  </div>
                </div>
              ))}

              {/* New Game Card */}
              <button
                onClick={() => navigate("/game-setup")}
                style={{
                  borderRadius: "16px",
                  border: "2px dashed rgba(195,200,191,0.5)",
                  background: "transparent",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "32px 20px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  minHeight: "200px",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-surface-container-low)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "var(--color-surface-container-high)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "16px",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "28px", color: "var(--color-primary)" }}>
                    add
                  </span>
                </div>
                <span style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-on-surface)", marginBottom: "6px" }}>Start New Game</span>
                <span style={{ fontSize: "13px", color: "var(--color-on-surface-variant)", textAlign: "center" }}>Challenge the standard or play vs AI</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
