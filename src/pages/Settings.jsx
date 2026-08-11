import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import { useTimer } from "../hooks/useTimer";
import { useSettingsContext } from "../context/SettingsContext";
import { useState } from "react";
import { useAchievementsContext } from "../context/AchievementsContext";

function SectionCard({ icon, title, children }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.85)",
        border: "1px solid rgba(195,200,191,0.2)",
        borderRadius: "20px",
        padding: "32px",
        marginBottom: "20px",
      }}
    >
      <h2
        style={{
          fontSize: "18px",
          fontWeight: 700,
          color: "var(--color-on-surface)",
          marginBottom: "24px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: "22px", color: "var(--color-primary)" }}>
          {icon}
        </span>
        {title}
      </h2>
      {children}
    </div>
  );
}

function Toggle({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      style={{
        width: "48px",
        height: "26px",
        borderRadius: "999px",
        border: "none",
        cursor: "pointer",
        background: value ? "var(--color-primary)" : "rgba(195,200,191,0.5)",
        position: "relative",
        transition: "background 0.3s ease",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "3px",
          left: value ? "25px" : "3px",
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          background: "white",
          transition: "left 0.3s ease",
          boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
        }}
      />
    </button>
  );
}

function VolumeSlider({ value, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
      <input
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{
          flex: 1,
          height: "4px",
          accentColor: "var(--color-primary)",
          cursor: "pointer",
        }}
      />
      <span
        style={{
          fontSize: "13px",
          fontWeight: 600,
          color: "var(--color-on-surface-variant)",
          minWidth: "36px",
          textAlign: "right",
        }}
      >
        {Math.round(value * 100)}%
      </span>
    </div>
  );
}

function ToggleRow({ label, description, value, onChange }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 16px",
        borderRadius: "12px",
        background: "var(--color-surface-container-low)",
        marginBottom: "10px",
      }}
    >
      <div>
        <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-on-surface)", marginBottom: "2px" }}>{label}</p>
        {description && <p style={{ fontSize: "12px", color: "var(--color-on-surface-variant)" }}>{description}</p>}
      </div>
      <Toggle value={value} onChange={onChange} />
    </div>
  );
}

const sideNav = [
  { icon: "volume_up", label: "Audio", id: "audio" },
  { icon: "videogame_asset", label: "Gameplay", id: "gameplay" },
  { icon: "palette", label: "Appearance", id: "appearance" },
];

export default function Settings() {
  const navigate = useNavigate();
  const timer = useTimer(false);
  const { settings, updateSetting } = useSettingsContext();
  const [activeSection, setActiveSection] = useState("audio");
  const { totalWins, debugWinsOverride, devUnlockAll, setDebugWinsOverride, setDevUnlockAll, resetAchievements } = useAchievementsContext();

  // Dùng thẳng updateSetting — apply ngay + lưu localStorage luôn
  const update = (key, value) => updateSetting(key, value);

  // Tab "Developer" chỉ hiện khi chạy npm run dev — tự động biến mất khi build production
  const visibleSideNav = import.meta.env.DEV ? [...sideNav, { icon: "bug_report", label: "Developer", id: "dev" }] : sideNav;

  return (
    <main className="min-h-screen" style={{ background: "var(--color-background)" }}>
      <BackgroundEffects />
      <Navbar />
      <Sidebar timer={timer.formatted} onRestart={() => {}} canUndo={false} onUndo={() => {}} />

      <section style={{ marginLeft: "288px", paddingTop: "100px", paddingBottom: "80px", paddingLeft: "40px", paddingRight: "40px" }}>
        <div style={{ maxWidth: "860px" }}>
          {/* Header */}
          <header style={{ marginBottom: "32px" }}>
            <h1 className="text-3xl font-bold" style={{ color: "var(--color-on-surface)", marginBottom: "6px" }}>
              Preferences
            </h1>
            <p style={{ fontSize: "14px", color: "var(--color-on-surface-variant)" }}>Changes apply instantly and are saved automatically.</p>
          </header>

          <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "24px", alignItems: "start" }}>
            {/* Side nav */}
            <div
              style={{
                background: "rgba(255,255,255,0.85)",
                border: "1px solid rgba(195,200,191,0.2)",
                borderRadius: "16px",
                padding: "12px",
                position: "sticky",
                top: "100px",
              }}
            >
              {visibleSideNav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    border: "none",
                    cursor: "pointer",
                    marginBottom: "4px",
                    background: activeSection === item.id ? "var(--color-secondary-container)" : "transparent",
                    color: activeSection === item.id ? "var(--color-on-secondary-container)" : "var(--color-on-surface-variant)",
                    fontWeight: activeSection === item.id ? 700 : 500,
                    fontSize: "14px",
                    transition: "all 0.2s ease",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              ))}

              {/* Back button thay vì Save */}
              <button
                onClick={() => navigate(-1)}
                style={{
                  width: "100%",
                  marginTop: "16px",
                  padding: "12px",
                  borderRadius: "999px",
                  border: "none",
                  cursor: "pointer",
                  background: "var(--color-primary)",
                  color: "white",
                  fontWeight: 700,
                  fontSize: "14px",
                  boxShadow: "0 4px 12px rgba(74,101,73,0.25)",
                  transition: "transform 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>
                  arrow_back
                </span>
                Done
              </button>
            </div>

            {/* Content */}
            <div>
              {/* Audio */}
              {activeSection === "audio" && (
                <SectionCard icon="volume_up" title="Audio Settings">
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                      {[
                        { label: "Master Volume", key: "masterVolume" },
                        { label: "Music Volume", key: "musicVolume" },
                        { label: "SFX Volume", key: "sfxVolume" },
                      ].map(({ label, key }) => (
                        <div key={key}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                            <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-on-surface)" }}>{label}</span>
                          </div>
                          <VolumeSlider value={settings[key]} onChange={(v) => update(key, v)} />
                        </div>
                      ))}
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      <ToggleRow label="Background Music" description="Enable atmospheric score" value={settings.bgMusic} onChange={(v) => update("bgMusic", v)} />
                      <ToggleRow label="UI Hover Sound" description="Soft tactile feedback" value={settings.uiSound} onChange={(v) => update("uiSound", v)} />
                      <ToggleRow label="Button Click Sound" description="Acoustic interaction feedback" value={settings.buttonSound} onChange={(v) => update("buttonSound", v)} />
                    </div>
                  </div>
                </SectionCard>
              )}

              {/* Gameplay */}
              {activeSection === "gameplay" && (
                <SectionCard icon="videogame_asset" title="Gameplay Settings">
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-on-surface)", marginBottom: "12px" }}>AI Difficulty</p>
                    <div
                      style={{
                        display: "flex",
                        background: "var(--color-surface-container-low)",
                        borderRadius: "999px",
                        padding: "4px",
                        width: "fit-content",
                        marginBottom: "24px",
                      }}
                    >
                      {[
                        { label: "Casual", value: "casual" },
                        { label: "Grandmaster", value: "grandmaster" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => update("difficulty", opt.value)}
                          style={{
                            padding: "8px 24px",
                            borderRadius: "999px",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: 600,
                            transition: "all 0.2s ease",
                            background: settings.difficulty === opt.value ? "var(--color-primary)" : "transparent",
                            color: settings.difficulty === opt.value ? "white" : "var(--color-on-surface-variant)",
                          }}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <ToggleRow label="Move Hints" description="Show suggested moves" value={settings.moveHints ?? true} onChange={(v) => update("moveHints", v)} />
                  </div>
                </SectionCard>
              )}

              {/* Appearance */}
              {activeSection === "appearance" && (
                <SectionCard icon="palette" title="Appearance">
                  <ToggleRow label="Dark Mode" description="Switch to dark theme" value={settings.darkMode} onChange={(v) => update("darkMode", v)} />
                </SectionCard>
              )}

              {/* Developer — only visible when running npm run dev */}
              {activeSection === "dev" && import.meta.env.DEV && (
                <SectionCard icon="bug_report" title="Developer — Test Achievements">
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div>
                      <p className="text-xs font-semibold" style={{ marginBottom: "6px", color: "var(--color-on-surface)" }}>
                        Real wins: {totalWins} — Simulate win count:
                      </p>
                      <input
                        type="number"
                        min="0"
                        value={debugWinsOverride ?? ""}
                        placeholder="leave empty = use real count"
                        onChange={(e) => setDebugWinsOverride(e.target.value === "" ? null : e.target.value)}
                        style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid rgba(195,200,191,0.4)", width: "200px" }}
                      />
                    </div>
                    <ToggleRow label="Unlock all (test UI)" description="Bypass all win requirements" value={devUnlockAll} onChange={setDevUnlockAll} />
                    <button
                      onClick={resetAchievements}
                      style={{
                        padding: "10px 16px",
                        borderRadius: "999px",
                        border: "1px solid rgba(186,26,26,0.2)",
                        background: "rgba(255,218,214,0.3)",
                        color: "var(--color-error)",
                        cursor: "pointer",
                        width: "fit-content",
                      }}
                    >
                      Reset
                    </button>
                  </div>
                </SectionCard>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
