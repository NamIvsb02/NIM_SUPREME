import Button from "../common/Button";
import { useLanguageContext } from "../../context/LanguageContext";

export default function ActionPanel({ selectedCount, onConfirm, disabled, onExit, hint }) {
  const { t } = useLanguageContext();

  const stoneWord = (n) => (n === 1 ? t("action_stone") : t("action_stones"));

  return (
    <div className="fixed bottom-8 left-72 right-0 flex items-center justify-between px-10">
      {/* Hint — bên trái */}
      <div style={{ minWidth: "180px", marginLeft: 20 }}>
        {hint ? (
          <div
            style={{
              background: "rgba(139,168,136,0.12)",
              border: "1px solid rgba(74,101,73,0.15)",
              borderRadius: "999px",
              padding: "10px 18px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backdropFilter: "blur(8px)",
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "16px", color: "var(--color-primary)", flexShrink: 0 }}>
              lightbulb
            </span>
            <p className="text-sm font-semibold" style={{ color: "var(--color-on-surface)", whiteSpace: "nowrap" }}>
              {t("action_hint_remove")}{" "}
              <span style={{ color: "var(--color-primary)" }}>
                {hint.removeCount} {stoneWord(hint.removeCount)}
              </span>{" "}
              {t("action_hint_from")}{" "}
              <span style={{ color: "var(--color-primary)" }}>
                {t("action_hint_heap")} {hint.heapIdx + 1}
              </span>
            </p>
          </div>
        ) : (
          <div /> // placeholder giữ layout
        )}
      </div>

      {/* Confirm — giữa */}
      <div
        style={{
          opacity: selectedCount > 0 ? 1 : 0,
          transform: selectedCount > 0 ? "translateY(0)" : "translateY(12px)",
          pointerEvents: selectedCount > 0 ? "auto" : "none",
          transition: "all 0.4s ease",
        }}
      >
        <Button
          variant="primary"
          style={{
            background: "var(--color-primary)",
            color: "white",
            boxShadow: "0 8px 24px rgba(74,101,73,0.3)",
            cursor: "pointer",
          }}
          className="flex items-center gap-3 px-10 py-5 text-base font-bold hover:-translate-y-1"
          onClick={onConfirm}
          disabled={selectedCount === 0 || disabled}
        >
          <span className="font-bold text-base" style={{ padding: "0 20px" }}>
            {t("action_remove")} {selectedCount} {stoneWord(selectedCount)}
          </span>
          <span className="material-symbols-outlined text-lg" style={{ margin: "0 10px 0 -25px" }}>
            delete
          </span>
        </Button>
      </div>

      {/* Exit — bên phải */}
      <Button
        variant="danger"
        className="flex items-center gap-2 px-6"
        onClick={onExit}
        style={{
          marginRight: 40,
          background: "rgba(255,218,214,0.4)",
          color: "var(--color-on-error-container)",
          cursor: "pointer",
          padding: "18px 20px",
        }}
      >
        <span className="material-symbols-outlined text-lg">logout</span>
        {t("action_exit")}
      </Button>
    </div>
  );
}
