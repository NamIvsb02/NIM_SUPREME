import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import { useTimer } from "../hooks/useTimer";
import { useSettingsContext } from "../context/SettingsContext";
import { useState } from "react";
import { useAchievementsContext } from "../context/AchievementsContext";
import { useLanguageContext } from "../context/LanguageContext";

function SectionCard({ icon, title, children }) {
  return (
    <div style={{ background: "var(--color-panel-bg)", border: "1px solid var(--color-panel-border)", borderRadius: "20px", padding: "32px", marginBottom: "20px" }}>
      <h2 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-on-surface)", marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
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
        style={{ flex: 1, height: "4px", accentColor: "var(--color-primary)", cursor: "pointer" }}
      />
      <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-on-surface-variant)", minWidth: "36px", textAlign: "right" }}>{Math.round(value * 100)}%</span>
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

export default function Settings() {
  const navigate = useNavigate();
  const timer = useTimer(false);
  const { settings, updateSetting } = useSettingsContext();
  const [activeSection, setActiveSection] = useState("audio");
  const { totalWins, debugWinsOverride, devUnlockAll, setDebugWinsOverride, setDevUnlockAll, resetAchievements } = useAchievementsContext();
  const { language, setLanguage, t } = useLanguageContext();

  const update = (key, value) => updateSetting(key, value);

  const sideNav = [
    { icon: "volume_up", label: t("settings_audio"), id: "audio" },
    { icon: "videogame_asset", label: t("settings_gameplay"), id: "gameplay" },
    { icon: "palette", label: t("settings_appearance"), id: "appearance" },
  ];

  const visibleSideNav = import.meta.env.DEV ? [...sideNav, { icon: "bug_report", label: t("settings_developer"), id: "dev" }] : sideNav;

  return (
    <main className="min-h-screen" style={{ background: "var(--color-background)" }}>
      <BackgroundEffects />
      <Navbar />
      <Sidebar timer={timer.formatted} onRestart={() => {}} canUndo={false} onUndo={() => {}} />

      <section style={{ marginLeft: "288px", paddingTop: "100px", paddingBottom: "80px", paddingLeft: "40px", paddingRight: "40px" }}>
        <div style={{ maxWidth: "860px" }}>
          <header style={{ marginBottom: "32px" }}>
            <h1 className="text-3xl font-bold" style={{ color: "var(--color-on-surface)", marginBottom: "6px" }}>
              {t("settings_title")}
            </h1>
            <p style={{ fontSize: "14px", color: "var(--color-on-surface-variant)" }}>{t("settings_subtitle")}</p>
          </header>

          <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "24px", alignItems: "start" }}>
            <div style={{ background: "var(--color-panel-bg)", border: "1px solid var(--color-panel-border)", borderRadius: "16px", padding: "12px", position: "sticky", top: "100px" }}>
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
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>
                  arrow_back
                </span>
                {t("settings_done")}
              </button>
            </div>

            <div>
              {activeSection === "audio" && (
                <SectionCard icon="volume_up" title={t("audio_title")}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                      {[
                        { label: t("audio_master"), key: "masterVolume" },
                        { label: t("audio_music"), key: "musicVolume" },
                        { label: t("audio_sfx"), key: "sfxVolume" },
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
                      <ToggleRow label={t("audio_bgmusic")} description={t("audio_bgmusic_desc")} value={settings.bgMusic} onChange={(v) => update("bgMusic", v)} />
                      <ToggleRow label={t("audio_uisound")} description={t("audio_uisound_desc")} value={settings.uiSound} onChange={(v) => update("uiSound", v)} />
                      <ToggleRow label={t("audio_buttonsound")} description={t("audio_buttonsound_desc")} value={settings.buttonSound} onChange={(v) => update("buttonSound", v)} />
                    </div>
                  </div>
                </SectionCard>
              )}

              {activeSection === "gameplay" && (
                <SectionCard icon="videogame_asset" title={t("gameplay_title")}>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-on-surface)", marginBottom: "12px" }}>{t("gameplay_difficulty")}</p>
                    <div style={{ display: "flex", background: "var(--color-surface-container-low)", borderRadius: "999px", padding: "4px", width: "fit-content", marginBottom: "24px" }}>
                      {[
                        { label: t("gameplay_casual"), value: "casual" },
                        { label: t("gameplay_grandmaster"), value: "grandmaster" },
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
                            background: settings.difficulty === opt.value ? "var(--color-primary)" : "transparent",
                            color: settings.difficulty === opt.value ? "white" : "var(--color-on-surface-variant)",
                          }}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <ToggleRow label={t("gameplay_hints")} description={t("gameplay_hints_desc")} value={settings.moveHints ?? true} onChange={(v) => update("moveHints", v)} />
                  </div>
                </SectionCard>
              )}

              {activeSection === "appearance" && (
                <>
                  <SectionCard icon="palette" title={t("appearance_title")}>
                    <ToggleRow label={t("appearance_darkmode")} description={t("appearance_darkmode_desc")} value={settings.darkMode} onChange={(v) => update("darkMode", v)} />
                  </SectionCard>

                  {/* Language — gộp vào Appearance theo yêu cầu REQ09 */}
                  <SectionCard icon="translate" title={t("language_title")}>
                    <p style={{ fontSize: "13px", color: "var(--color-on-surface-variant)", marginBottom: "16px" }}>{t("language_desc")}</p>
                    <div style={{ display: "flex", background: "var(--color-surface-container-low)", borderRadius: "999px", padding: "4px", width: "fit-content" }}>
                      {[
                        { label: t("language_vi"), value: "vi" },
                        { label: t("language_en"), value: "en" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setLanguage(opt.value)}
                          style={{
                            padding: "8px 24px",
                            borderRadius: "999px",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: 600,
                            background: language === opt.value ? "var(--color-primary)" : "transparent",
                            color: language === opt.value ? "white" : "var(--color-on-surface-variant)",
                          }}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </SectionCard>
                </>
              )}

              {activeSection === "dev" && import.meta.env.DEV && (
                <SectionCard icon="bug_report" title={t("dev_title")}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div>
                      <p className="text-xs font-semibold" style={{ marginBottom: "6px", color: "var(--color-on-surface)" }}>
                        {t("dev_realwins")} {totalWins} — {t("dev_simulatewins")}
                      </p>
                      <input
                        type="number"
                        min="0"
                        value={debugWinsOverride ?? ""}
                        placeholder={t("dev_placeholder")}
                        onChange={(e) => setDebugWinsOverride(e.target.value === "" ? null : e.target.value)}
                        style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid var(--color-panel-border)", width: "200px" }}
                      />
                    </div>
                    <ToggleRow label={t("dev_unlockall")} description={t("dev_unlockall_desc")} value={devUnlockAll} onChange={setDevUnlockAll} />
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
                      {t("dev_reset")}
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
