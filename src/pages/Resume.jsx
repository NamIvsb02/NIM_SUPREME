import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import { useTimer } from "../hooks/useTimer";
import { GAME_MODES } from "../constants/game";

const mockSaves = [
  {
    id: 842,
    mode: "Standard Mode",
    gameMode: GAME_MODES.AI,
    timeAgo: "2h ago",
    heaps: [3, 2, 1, 0],
  },
  {
    id: 839,
    mode: "Versus AI",
    gameMode: GAME_MODES.AI,
    timeAgo: "Yesterday",
    heaps: [5, 3],
  },
];

function HeapPreview({ heaps }) {
  return (
    <div className="flex items-end gap-3 h-20 px-2 mb-5">
      {heaps.map((count, i) => (
        <div key={i} className="flex flex-col-reverse gap-1 items-center">
          {count === 0 ? (
            <div className="w-5 h-5 rounded-full" style={{ background: "rgba(195,200,191,0.2)", border: "1px dashed rgba(195,200,191,0.5)" }} />
          ) : (
            Array.from({ length: count }, (_, j) => (
              <div
                key={j}
                className="w-5 h-5 rounded-full"
                style={{
                  background: "var(--color-primary)",
                  opacity: 0.4 + (j / count) * 0.5,
                }}
              />
            ))
          )}
        </div>
      ))}
    </div>
  );
}

export default function Resume() {
  const navigate = useNavigate();
  const timer = useTimer(false);
  const [saves, setSaves] = useState(mockSaves);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleDelete = (id) => {
    setSaves((prev) => prev.filter((s) => s.id !== id));
    setDeleteTarget(null);
  };

  const handleResume = (save) => {
    navigate("/game", {
      state: {
        heaps: save.heaps.filter((h) => h > 0),
        mode: save.gameMode,
      },
    });
  };

  return (
    <main className="min-h-screen" style={{ background: "var(--color-background)" }}>
      <BackgroundEffects />
      <Navbar />
      <Sidebar timer={timer.formatted} onRestart={() => {}} canUndo={false} onUndo={() => {}} />

      <section className="ml-72 pt-32 px-12 pb-12 min-h-screen">
        <header className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "var(--color-on-surface)" }}>
            Resume Game
          </h1>
          <p className="text-sm max-w-xl" style={{ color: "var(--color-on-surface-variant)" }}>
            Select a previously saved match to pick up exactly where you left off. Every strategy matters.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {saves.map((save) => (
            <div
              key={save.id}
              className="rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(195,200,191,0.15)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.04)",
              }}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col gap-1">
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full inline-block"
                    style={{
                      background: "rgba(139,168,136,0.15)",
                      color: "var(--color-primary)",
                    }}
                  >
                    {save.mode}
                  </span>
                  <h3 className="text-xl font-bold mt-1" style={{ color: "var(--color-on-surface)" }}>
                    Match #{save.id}
                  </h3>
                </div>
                <span className="text-xs" style={{ color: "var(--color-on-surface-variant)" }}>
                  {save.timeAgo}
                </span>
              </div>

              <HeapPreview heaps={save.heaps} />

              <div className="flex items-center gap-3 mt-auto">
                <button
                  onClick={() => handleResume(save)}
                  className="flex-1 py-3 rounded-full text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                  style={{
                    background: "var(--color-primary)",
                    color: "white",
                    boxShadow: "0 4px 12px rgba(74,101,73,0.25)",
                  }}
                >
                  Resume
                </button>
                <button
                  onClick={() => setDeleteTarget(save.id)}
                  className="w-12 h-12 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-105"
                  style={{
                    border: "1px solid rgba(195,200,191,0.3)",
                    color: "var(--color-on-surface-variant)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,218,214,0.4)";
                    e.currentTarget.style.color = "var(--color-error)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--color-on-surface-variant)";
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>
                    delete
                  </span>
                </button>
              </div>
            </div>
          ))}

          {/* New Game Card */}
          <button
            onClick={() => navigate("/game-setup")}
            className="flex flex-col items-center justify-center rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] active:scale-95 group"
            style={{
              border: "2px dashed rgba(195,200,191,0.5)",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--color-surface-container-low)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
              style={{ background: "var(--color-surface-container-high)" }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "32px", color: "var(--color-primary)" }}>
                add
              </span>
            </div>
            <span className="text-xl font-bold mb-1" style={{ color: "var(--color-on-surface)" }}>
              Start New Game
            </span>
            <span className="text-sm text-center" style={{ color: "var(--color-on-surface-variant)" }}>
              Challenge the standard or play vs AI
            </span>
          </button>
        </div>
      </section>

      {/* Delete Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(27,28,25,0.1)", backdropFilter: "blur(4px)" }} onClick={() => setDeleteTarget(null)}>
          <div
            className="relative w-full max-w-md p-8 rounded-2xl"
            style={{
              background: "rgba(255,255,255,0.95)",
              border: "1px solid rgba(195,200,191,0.2)",
              boxShadow: "0 32px 64px rgba(0,0,0,0.08)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5" style={{ background: "rgba(255,218,214,0.3)" }}>
              <span className="material-symbols-outlined" style={{ fontSize: "32px", color: "var(--color-error)" }}>
                warning
              </span>
            </div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--color-on-surface)" }}>
              Discard Save?
            </h2>
            <p className="text-sm mb-7" style={{ color: "var(--color-on-surface-variant)" }}>
              This action cannot be undone. All progress for Match #{deleteTarget} will be permanently removed.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 px-6 py-3 rounded-full text-sm font-semibold transition-all"
                style={{
                  border: "1px solid rgba(195,200,191,0.4)",
                  color: "var(--color-on-surface)",
                }}
              >
                Keep Game
              </button>
              <button
                onClick={() => handleDelete(deleteTarget)}
                className="flex-1 px-6 py-3 rounded-full text-sm font-semibold transition-all active:scale-95"
                style={{
                  background: "var(--color-error)",
                  color: "white",
                  boxShadow: "0 4px 12px rgba(186,26,26,0.2)",
                }}
              >
                Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
