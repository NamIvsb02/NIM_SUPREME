import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import BackgroundEffects from "../components/layout/BackgroundEffects";
import { useTimer } from "../hooks/useTimer";
import { useMatchHistoryContext } from "../context/MatchHistoryContext";
import { useLanguageContext } from "../context/LanguageContext";

export default function History() {
  const navigate = useNavigate();
  const timer = useTimer(false);
  const { history, clearHistory } = useMatchHistoryContext();
  const { t } = useLanguageContext();

  const winRate = history.length === 0 ? 0 : Math.round((history.filter((m) => m.winnerIsPlayer).length / history.length) * 100);

  return (
    <main className="min-h-screen" style={{ background: "var(--color-background)" }}>
      <BackgroundEffects />
      <Navbar />
      <Sidebar timer={timer.formatted} onRestart={() => {}} canUndo={false} onUndo={() => {}} />

      <section style={{ marginLeft: "288px", paddingTop: "100px", paddingBottom: "60px", paddingLeft: "40px", paddingRight: "40px" }}>
        <div style={{ maxWidth: "860px" }}>
          {/* Header */}
          <header style={{ marginBottom: "32px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <h1 className="text-3xl font-bold" style={{ color: "var(--color-on-surface)", marginBottom: "6px" }}>
                {t("history_title")}
              </h1>
              <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
                {t("history_subtitle")}
              </p>
            </div>
            {history.length > 0 && (
              <button
                onClick={clearHistory}
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  padding: "8px 16px",
                  borderRadius: "999px",
                  border: "1px solid rgba(186,26,26,0.2)",
                  background: "rgba(255,218,214,0.3)",
                  color: "var(--color-error)",
                  cursor: "pointer",
                }}
              >
                {t("history_clearall")}
              </button>
            )}
          </header>

          {/* Empty state */}
          {history.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "80px 40px",
                borderRadius: "16px",
                background: "var(--color-panel-bg)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                border: "1px solid var(--color-panel-border)",
                marginBottom: "32px",
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "64px", color: "var(--color-outline)", display: "block", marginBottom: "16px" }}>
                hourglass_empty
              </span>
              <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-on-surface)", marginBottom: "8px" }}>{t("history_empty_title")}</h2>
              <p style={{ fontSize: "14px", color: "var(--color-on-surface-variant)", marginBottom: "24px" }}>{t("history_empty_desc")}</p>
              <button
                onClick={() => navigate("/game-setup")}
                style={{ padding: "12px 28px", borderRadius: "999px", fontWeight: 700, fontSize: "14px", background: "var(--color-primary)", color: "white", border: "none", cursor: "pointer" }}
              >
                {t("history_startfirst")}
              </button>
            </div>
          ) : (
            <>
              {/* Match Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "32px" }}>
                {history.map((match) => (
                  <div
                    key={match.id}
                    style={{
                      background: "var(--color-panel-bg)",
                      border: "1px solid var(--color-panel-border)",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                      borderRadius: "16px",
                      padding: "20px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transition: "transform 0.3s ease",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                  >
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            padding: "4px 10px",
                            borderRadius: "999px",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            background: match.winnerIsPlayer ? "var(--color-primary-fixed)" : "rgba(204,147,124,0.2)",
                            color: match.winnerIsPlayer ? "var(--color-on-primary-fixed-variant)" : "var(--color-on-tertiary-container)",
                          }}
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: "13px" }}>
                            {match.winnerIsPlayer ? "emoji_events" : "person"}
                          </span>
                          {t("history_winner")} {match.winner}
                        </span>
                        <span style={{ fontSize: "11px", color: "var(--color-on-surface-variant)" }}>{match.date}</span>
                      </div>
                      <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-on-surface)", marginBottom: "6px" }}>{match.opponent}</h3>
                      <span style={{ fontSize: "11px", fontWeight: 600, padding: "3px 8px", borderRadius: "6px", background: "rgba(210,230,237,0.4)", color: "var(--color-on-secondary-container)" }}>
                        {match.mode}
                      </span>
                    </div>
                    <div style={{ marginTop: "16px", borderTop: "1px solid var(--color-panel-border)", paddingTop: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
                      {[
                        { icon: "reorder", label: t("history_piles"), value: match.piles },
                        { icon: "rotate_right", label: t("history_totalturns"), value: `${match.turns} ${t("history_moves")}` },
                      ].map(({ icon, label, value }) => (
                        <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px", color: "var(--color-on-surface-variant)" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                            <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>
                              {icon}
                            </span>
                            {label}
                          </span>
                          <span style={{ fontWeight: 600, color: "var(--color-on-surface)" }}>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "16px", marginBottom: "32px" }}>
                <div style={{ borderRadius: "16px", padding: "32px", background: "rgba(139,168,136,0.15)", border: "1px solid rgba(74,101,73,0.1)" }}>
                  <span style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-primary)", display: "block", marginBottom: "8px" }}>
                    {t("history_lifetime")}
                  </span>
                  <h2 style={{ fontSize: "42px", fontWeight: 800, color: "var(--color-on-surface)", lineHeight: 1.1, marginBottom: "4px" }}>{winRate}%</h2>
                  <p style={{ fontSize: "15px", fontWeight: 600, color: "var(--color-on-surface)", marginBottom: "6px" }}>{t("history_winrate")}</p>
                  <p style={{ fontSize: "13px", color: "var(--color-on-surface-variant)" }}>
                    {history.length} {t("history_matchesplayed")}
                  </p>
                </div>
                {[
                  { icon: "emoji_events", label: t("history_totalwins"), value: `${history.filter((m) => m.winnerIsPlayer).length}`, color: "var(--color-primary)" },
                  { icon: "rotate_right", label: t("history_totalmatches"), value: `${history.length}`, color: "var(--color-secondary)" },
                ].map(({ icon, label, value, color }) => (
                  <div
                    key={label}
                    style={{ borderRadius: "16px", padding: "28px", background: "var(--color-panel-bg)", border: "1px solid var(--color-panel-border)", boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: "30px", color, display: "block", marginBottom: "12px" }}>
                      {icon}
                    </span>
                    <h3 style={{ fontSize: "24px", fontWeight: 700, color: "var(--color-on-surface)", marginBottom: "4px" }}>{value}</h3>
                    <p style={{ fontSize: "12px", color: "var(--color-on-surface-variant)" }}>{label}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Actions */}
          <div style={{ display: "flex", gap: "12px" }}>
            <button
              onClick={() => navigate("/game-setup")}
              style={{
                padding: "14px 32px",
                borderRadius: "999px",
                fontWeight: 700,
                fontSize: "14px",
                background: "var(--color-primary)",
                color: "white",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 8px 24px rgba(74,101,73,0.25)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              {t("history_startnew")}
            </button>
            <button
              onClick={() => navigate("/resume")}
              style={{
                padding: "14px 32px",
                borderRadius: "999px",
                fontWeight: 700,
                fontSize: "14px",
                background: "var(--color-panel-bg)",
                color: "var(--color-on-surface-variant)",
                border: "1px solid var(--color-panel-border)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              {t("history_resumesaved")}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
