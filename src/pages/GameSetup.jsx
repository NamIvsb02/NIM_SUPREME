import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Button from "../components/common/Button";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import { PILE_CONFIGS, GAME_MODES, GAME_VARIANTS } from "../constants/game";
import { useSettingsContext } from "../context/SettingsContext";

const pileOptions = [
  { key: "basic", label: "Basic", count: 3, icon: "filter_3" },
  { key: "standard", label: "Standard", count: 4, icon: "filter_4" },
  { key: "master", label: "Master", count: 5, icon: "filter_5" },
];

export default function GameSetup() {
  const navigate = useNavigate();
  const { settings } = useSettingsContext();

  const [mode, setMode] = useState(GAME_MODES.AI);
  const [pileKey, setPileKey] = useState("basic");
  const [variant, setVariant] = useState(GAME_VARIANTS.NORMAL);

  const heaps = PILE_CONFIGS[pileKey];

  const handleStart = () => {
    navigate("/game", { state: { heaps, mode, variant } });
  };

  return (
    <main className="min-h-screen" style={{ background: "var(--color-background)" }}>
      <BackgroundEffects />
      <Navbar />
      <section className="min-h-screen flex items-center justify-center" style={{ marginTop: 40 }}>
        <div
          className="w-full max-w-2xl rounded-2xl p-10 flex flex-col gap-8"
          style={{
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.5)",
            boxShadow: "0 12px 48px rgba(0,0,0,0.06)",
          }}
        >
          {/* Header */}
          <header className="text-center flex flex-col gap-2" style={{ marginTop: 15 }}>
            <h1 className="text-3xl font-bold" style={{ color: "var(--color-on-surface)" }}>
              Game Configuration
            </h1>
            <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
              Define your strategy. Choose your opponent and determine the complexity of the board.
            </p>
          </header>

          {/* Game Mode */}
          <section className="flex flex-col gap-3 " style={{ margin: "0 30px" }}>
            <label className="text-xs font-semibold uppercase tracking-widest px-1" style={{ color: "var(--color-on-surface)" }}>
              Game Mode
            </label>
            <div className="flex p-1 rounded-full gap-1" style={{ background: "var(--color-surface-container-low)", height: "33px" }}>
              {[
                { value: GAME_MODES.AI, label: "AI vs Player" },
                { value: GAME_MODES.PVP, label: "Local PvP" },
              ].map((opt) => (
                <Button
                  key={opt.value}
                  onClick={() => setMode(opt.value)}
                  className="flex-1 rounded-full text-sm font-semibold transition-all duration-300"
                  style={mode === opt.value ? { background: "var(--color-primary)", color: "white" } : { color: "var(--color-on-surface-variant)" }}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </section>

          {/* Game Variant */}
          <section className="flex flex-col gap-3" style={{ margin: "0 30px" }}>
            <label className="text-xs font-semibold uppercase tracking-widest px-1" style={{ color: "var(--color-on-surface)" }}>
              Game Variant
            </label>
            <div className="flex gap-3">
              {[
                {
                  value: GAME_VARIANTS.NORMAL,
                  label: "Normal",
                  desc: "Last stone wins",
                  icon: "emoji_events",
                },
                {
                  value: GAME_VARIANTS.MISERE,
                  label: "Misère",
                  desc: "Last stone loses",
                  icon: "skull",
                },
              ].map((opt) => {
                const active = variant === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => setVariant(opt.value)}
                    className="flex-1 flex flex-col items-center gap-1 p-4 rounded-xl transition-all duration-300"
                    style={{
                      border: active ? "2px solid var(--color-primary)" : "2px solid transparent",
                      background: active ? "rgba(74,101,73,0.06)" : "var(--color-surface-container)",
                    }}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{
                        fontSize: "24px",
                        color: active ? "var(--color-primary)" : "var(--color-on-surface-variant)",
                      }}
                    >
                      {opt.icon}
                    </span>
                    <span className="text-sm font-bold" style={{ color: active ? "var(--color-primary)" : "var(--color-on-surface)" }}>
                      {opt.label}
                    </span>
                    <span className="text-xs" style={{ color: "var(--color-on-surface-variant)" }}>
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Difficulty — từ settings, chỉ hiện khi AI mode */}
          {mode === GAME_MODES.AI && (
            <section className="flex flex-col gap-2" style={{ margin: "0 30px" }}>
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-on-surface)" }}>
                  AI Difficulty
                </label>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{
                    background: settings.difficulty === "grandmaster" ? "rgba(204,147,124,0.2)" : "rgba(139,168,136,0.15)",
                    color: settings.difficulty === "grandmaster" ? "var(--color-on-tertiary-container)" : "var(--color-primary)",
                    padding: "5px 10px",
                  }}
                >
                  {settings.difficulty === "grandmaster" ? "Grandmaster" : "Casual"}
                </span>
              </div>
              <p className="text-xs px-1" style={{ color: "var(--color-on-surface-variant)" }}>
                Change difficulty in{" "}
                <button
                  onClick={() => navigate("/settings")}
                  style={{
                    color: "var(--color-primary)",
                    fontWeight: 600,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    fontSize: "inherit",
                  }}
                >
                  Settings → Gameplay
                </button>
              </p>
            </section>
          )}

          {/* Pile Config */}
          <section className="flex flex-col gap-3" style={{ margin: "0 25px" }}>
            <label className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--color-on-surface)" }}>
              Pile Configuration
            </label>
            <div className="flex gap-4 justify-between">
              {pileOptions.map((opt) => {
                const active = pileKey === opt.key;
                return (
                  <button
                    key={opt.key}
                    onClick={() => setPileKey(opt.key)}
                    className="flex-1 flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-300"
                    style={{
                      border: active ? "2px solid var(--color-primary)" : "2px solid transparent",
                      background: active ? "rgba(74,101,73,0.06)" : "var(--color-surface-container)",
                    }}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{
                        fontSize: "28px",
                        color: active ? "var(--color-primary)" : "var(--color-on-surface-variant)",
                      }}
                    >
                      {opt.icon}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: active ? "var(--color-primary)" : "var(--color-on-surface-variant)" }}>
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Board Preview */}
          {/* <section className="flex flex-col gap-2" style={{ margin: "0 25px" }}>
            <label className="text-xs font-semibold uppercase tracking-widest px-1" style={{ color: "var(--color-on-surface)" }}>
              Board Preview
            </label>
            <div
              className="rounded-xl flex items-end justify-center gap-8 px-6 pb-6 pt-4"
              style={{
                height: "120px",
                background: "var(--color-surface-container-lowest)",
                border: "1px solid rgba(195,200,191,0.15)",
              }}
            >
              {heaps.map((count, i) => (
                <div key={i} className="flex flex-col-reverse gap-1.5 items-center">
                  {Array.from({ length: count }, (_, j) => (
                    <div
                      key={j}
                      className="w-6 h-6 rounded-full"
                      style={{
                        background: "var(--color-primary)",
                        opacity: 0.35 + (j / count) * 0.55,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </section> */}

          {/* Start */}
          <Button
            onClick={handleStart}
            style={{
              margin: "auto",
              width: "300px",
              height: "50px",
              background: "var(--color-primary)",
              color: "white",
              marginBottom: "10px",
            }}
          >
            Start Match
          </Button>
        </div>
      </section>
    </main>
  );
}
